// ============================================================
// Greenlight — CPSC Daily Recall Sync
//
// Fetches the latest toy recalls from SaferProducts.gov (CPSC)
// and inserts any new ones into Supabase.
//
// Data source (public, no API key needed):
//   https://www.saferproducts.gov/rest/recall?format=json&productType=Toys
//
// Schedule: daily at 6:00 AM UTC (configured in supabase/config.toml)
// ============================================================

import { createClient } from "jsr:@supabase/supabase-js@2";

const CPSC_API =
  "https://www.saferproducts.gov/rest/recall?format=json&productType=Toys&pageIndex=0&pageSize=100";

// ── Danger level classifier ───────────────────────────────────────────────────
// Maps hazard description text to a 1–5 danger scale matching the existing seed
// data convention (5 = most severe / life-threatening).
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
  return 3; // default
}

// ── CPSC API response types ───────────────────────────────────────────────────
interface CpscProduct {
  Name: string;
  Description?: string;
}

interface CpscHazard {
  Name: string;
  HazardType?: string;
}

interface CpscRecall {
  RecallNumber: string;
  RecallDate: string;
  Description: string;
  URL: string;
  Units?: number;
  Products?: CpscProduct[];
  Hazards?: CpscHazard[];
  Injuries?: { Total?: number };
  Manufacturers?: Array<{ Name?: string; Country?: string }>;
  Importers?: Array<{ Name?: string }>;
  Retailers?: Array<{ Name?: string }>;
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
    // 1. Fetch from CPSC
    const res = await fetch(CPSC_API);
    if (!res.ok) throw new Error(`CPSC API returned ${res.status}`);
    const recalls: CpscRecall[] = await res.json();

    // 2. Get all existing external_ids to avoid per-row round trips
    const { data: existing } = await supabase
      .from("recalls")
      .select("external_id")
      .not("external_id", "is", null);

    const existingIds = new Set((existing ?? []).map((r: { external_id: string }) => r.external_id));

    // 3. Process each recall
    for (const recall of recalls) {
      const externalId = `cpsc-${recall.RecallNumber}`;

      if (existingIds.has(externalId)) continue;

      const product = recall.Products?.[0];
      const hazard = recall.Hazards?.[0];
      const manufacturer = recall.Manufacturers?.[0];
      const importer = recall.Importers?.[0];

      const productName = product?.Name ?? "Unknown Toy";
      const brand =
        manufacturer?.Name ?? importer?.Name ?? recall.Retailers?.[0]?.Name ?? null;
      const countryOfOrigin = manufacturer?.Country ?? null;

      const hazardText = hazard?.Name ?? recall.Description ?? "";
      const dangerLevel = classifyDanger(hazardText);
      const injuryCount = recall.Injuries?.Total ?? 0;

      // Insert product
      const { data: newProduct, error: productErr } = await supabase
        .from("products")
        .insert({
          name: productName,
          brand,
          country_of_origin: countryOfOrigin,
          age_range: null, // not available in CPSC API
        })
        .select("id")
        .single();

      if (productErr) {
        errors.push(`Product insert failed for ${recall.RecallNumber}: ${productErr.message}`);
        continue;
      }

      // Insert recall
      const { error: recallErr } = await supabase.from("recalls").insert({
        product_id: newProduct.id,
        recall_date: recall.RecallDate
          ? new Date(recall.RecallDate).toISOString().split("T")[0]
          : null,
        reason: recall.Description ?? null,
        hazard_type: hazard?.Name ?? null,
        danger_level: dangerLevel,
        units_sold_canada: null,
        units_sold_usa: recall.Units ?? null,
        countries_affected: "USA",
        recall_authority: "CPSC",
        recall_number: recall.RecallNumber,
        status: "active",
        source_url: recall.URL ?? "cpsc.gov",
        related_recall_ids: null,
        injuries_incidents: `${injuryCount} ${injuryCount === 1 ? "injury" : "injuries"} reported`,
        external_id: externalId,
      });

      if (recallErr) {
        errors.push(`Recall insert failed for ${recall.RecallNumber}: ${recallErr.message}`);
        // Clean up the orphaned product row
        await supabase.from("products").delete().eq("id", newProduct.id);
        continue;
      }

      newRecalls++;
      inserted.push(recall.RecallNumber);
      existingIds.add(externalId); // prevent double-insert within same run
    }
  } catch (err) {
    errors.push(err instanceof Error ? err.message : String(err));
  }

  // 4. Write sync log
  const supabase2 = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );
  await supabase2.from("sync_log").insert({
    source: "cpsc",
    new_recalls: newRecalls,
    errors: errors.length ? errors.join("\n") : null,
    raw_summary: { inserted, total_fetched: inserted.length + (errors.length > 0 ? 1 : 0) },
  });

  return Response.json({
    source: "cpsc",
    new_recalls: newRecalls,
    errors: errors.length ? errors : null,
    inserted,
  });
});
