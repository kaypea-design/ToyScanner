// ============================================================
// Greenlight — Health Canada Daily Recall Sync
//
// Downloads the Health Canada open data CSV and inserts any
// new toy/game recalls from the last 90 days into Supabase.
//
// Data source (public, no API key needed):
//   https://recalls-rappels.canada.ca/sites/default/files/opendata-donneesouvertes/HCRSAMOpenData.csv
//
// Schedule: daily at 6:00 AM UTC (configured in supabase/config.toml)
// ============================================================

import { createClient } from "jsr:@supabase/supabase-js@2";

const HC_CSV_URL =
  "https://recalls-rappels.canada.ca/sites/default/files/opendata-donneesouvertes/HCRSAMOpenData.csv";

// Only sync recalls published within this window (keeps daily runs fast)
const LOOKBACK_DAYS = 90;

// ── CSV parser ────────────────────────────────────────────────────────────────
// Handles quoted fields with commas and embedded newlines (RFC 4180 subset).
function parseCsv(raw: string): Record<string, string>[] {
  const rows: string[][] = [];
  let current: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    const next = raw[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        current.push(field.trim());
        field = "";
      } else if (ch === "\r" && next === "\n") {
        current.push(field.trim());
        rows.push(current);
        current = [];
        field = "";
        i++;
      } else if (ch === "\n") {
        current.push(field.trim());
        rows.push(current);
        current = [];
        field = "";
      } else {
        field += ch;
      }
    }
  }
  if (field || current.length) {
    current.push(field.trim());
    rows.push(current);
  }

  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((row) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, i) => {
      obj[h] = (row[i] ?? "").trim();
    });
    return obj;
  });
}

// ── Danger level classifier ───────────────────────────────────────────────────
function classifyDanger(hazardText: string): number {
  const h = hazardText.toLowerCase();
  if (
    h.includes("magnet") ||
    h.includes("strangulat") ||
    h.includes("suffoc") ||
    h.includes("chok") ||
    h.includes("airway") ||
    (h.includes("battery") && h.includes("ingest")) ||
    h.includes("button cell") ||
    h.includes("coin cell")
  ) {
    return 5;
  }
  if (h.includes("lead") || h.includes("chemical") || h.includes("toxic") || h.includes("phthalate")) {
    return 4;
  }
  if (h.includes("burn") || h.includes("fire") || h.includes("electric") || h.includes("lacerat")) {
    return 3;
  }
  return 3;
}

// ── Main handler ──────────────────────────────────────────────────────────────
Deno.serve(async () => {
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );

  const errors: string[] = [];
  let newRecalls = 0;
  const inserted: string[] = [];

  try {
    // 1. Download CSV
    const res = await fetch(HC_CSV_URL);
    if (!res.ok) throw new Error(`Health Canada CSV returned ${res.status}`);
    const csvText = await res.text();

    // 2. Parse CSV
    const rows = parseCsv(csvText);

    // 3. Filter: toys/games only, within lookback window
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - LOOKBACK_DAYS);

    const toyRows = rows.filter((row) => {
      const category = (
        row["Category_Categorie"] ??
        row["Category"] ??
        row["Categorie"] ??
        ""
      ).toLowerCase();
      const isToy = category.includes("toy") || category.includes("game") || category.includes("jeu");

      // Date field may be "Date_Published" or "Date_de_publication"
      const dateStr =
        row["Date_Published"] ??
        row["Date_de_publication"] ??
        row["RecallDate"] ??
        "";
      const recallDate = dateStr ? new Date(dateStr) : null;
      const isRecent = recallDate ? recallDate >= cutoff : false;

      return isToy && isRecent;
    });

    // 4. Get existing external_ids
    const { data: existing } = await supabase
      .from("recalls")
      .select("external_id")
      .not("external_id", "is", null);

    const existingIds = new Set((existing ?? []).map((r: { external_id: string }) => r.external_id));

    // 5. Process each row
    for (const row of toyRows) {
      // Health Canada recall numbers look like "RA-2025-123" or plain numbers
      const recallNum =
        row["Recall_Number"] ??
        row["Numero_de_rappel"] ??
        row["RecallNumber"] ??
        "";

      const externalId = recallNum ? `hc-${recallNum}` : null;

      if (externalId && existingIds.has(externalId)) continue;

      // Extract fields — Health Canada CSV columns vary slightly by export version
      const titleEn =
        row["Title_English"] ?? row["Titre_anglais"] ?? row["Title"] ?? "Unknown Toy";
      const brandName =
        row["Brand_Name"] ?? row["Marque"] ?? row["Manufacturer"] ?? null;
      const hazardEn =
        row["Hazard_English"] ?? row["Risque_anglais"] ?? row["Hazard"] ?? "";
      const dateStr =
        row["Date_Published"] ?? row["Date_de_publication"] ?? row["RecallDate"] ?? "";
      const unitsStr =
        row["Units_Affected"] ?? row["Unites_touchees"] ?? row["Units"] ?? "";
      const urlVal =
        row["URL"] ??
        row["url"] ??
        (recallNum ? `recalls-rappels.canada.ca/en/consumer-product-recalls/${recallNum}` : "recalls-rappels.canada.ca");

      const recallDate = dateStr ? new Date(dateStr).toISOString().split("T")[0] : null;
      const units = unitsStr ? parseInt(unitsStr.replace(/[^0-9]/g, ""), 10) || null : null;
      const dangerLevel = classifyDanger(hazardEn);

      // Insert product
      const { data: newProduct, error: productErr } = await supabase
        .from("products")
        .insert({
          name: titleEn,
          brand: brandName,
          country_of_origin: null, // not in HC CSV
          age_range: null,
        })
        .select("id")
        .single();

      if (productErr) {
        errors.push(`Product insert failed for ${recallNum}: ${productErr.message}`);
        continue;
      }

      // Insert recall
      const { error: recallErr } = await supabase.from("recalls").insert({
        product_id: newProduct.id,
        recall_date: recallDate,
        reason: hazardEn || null,
        hazard_type: hazardEn ? hazardEn.split(";")[0].trim() : null,
        danger_level: dangerLevel,
        units_sold_canada: units,
        units_sold_usa: null,
        countries_affected: "Canada",
        recall_authority: "Health Canada",
        recall_number: recallNum || null,
        status: "active",
        source_url: urlVal,
        related_recall_ids: null,
        injuries_incidents: null,
        external_id: externalId,
      });

      if (recallErr) {
        errors.push(`Recall insert failed for ${recallNum}: ${recallErr.message}`);
        await supabase.from("products").delete().eq("id", newProduct.id);
        continue;
      }

      newRecalls++;
      inserted.push(recallNum || titleEn);
      if (externalId) existingIds.add(externalId);
    }
  } catch (err) {
    errors.push(err instanceof Error ? err.message : String(err));
  }

  // 6. Write sync log
  await supabase.from("sync_log").insert({
    source: "health_canada",
    new_recalls: newRecalls,
    errors: errors.length ? errors.join("\n") : null,
    raw_summary: { inserted },
  });

  return Response.json({
    source: "health_canada",
    new_recalls: newRecalls,
    errors: errors.length ? errors : null,
    inserted,
  });
});
