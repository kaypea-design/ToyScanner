-- ============================================================
-- GREENLIGHT — Seed Data: All 33 Recalled Toys 2025-2026
-- Run AFTER greenlight_supabase_setup.sql
--
-- NOTE: This file also adds the injuries_incidents column
-- to the recalls table if it doesn't exist yet.
-- ============================================================
-- Add injuries_incidents column if not already present
alter table public.recalls
  add column if not exists injuries_incidents text;
-- Clear existing data
delete from public.recalls;
delete from public.products;
-- ── PRODUCTS ─────────────────────────────────────────────────
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('47ed4e91-1639-46c4-9991-61f6bc88d7f7', 'Cool Fidget Toy Stress Ball', 'Shenzhenshi Tengxing Dianzikejimaoyi', 'China', 'All ages');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('46236abf-2e7b-4c0b-91ff-e90e6b1d42dd', 'Tubby Tots Fizzy Flask Bath Magic Bath Foam Set', 'Surreal Brands LLC (Wonderfun)', 'Unknown', '3+');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('16fbc55c-622c-4d04-9118-8a79226f6f41', 'KiddoSpace Children''s Flashcard Talking Toys', 'SN Commerce LLC (TheKiddoSpaceStore)', 'China', 'Under 12');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('a9403671-29ad-41d4-b07d-00c0d922d556', 'KiddoSpace Montessori Puzzle Egg Toys', 'SN Commerce LLC (TheKiddoSpaceStore)', 'China', 'Under 3');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('1768901a-b4f8-4d9f-97a4-c821954bf10a', 'KiddoSpace Children''s Finger Painting Kit', 'SN Commerce LLC (TheKiddoSpaceStore)', 'China', 'Under 12');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('caf91805-3209-48cf-8045-12de035de29c', 'KiddoSpace Peg Doll Children''s Toys', 'SN Commerce LLC (TheKiddoSpaceStore)', 'China', 'Under 3');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('5bfe3df0-e519-49f8-a948-45b69ae807ab', 'KiddoSpace LED Soccer Hover Balls', 'SN Commerce LLC (TheKiddoSpaceStore)', 'China', 'All ages');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('939371fa-8976-4a5c-9cb3-8099759ce658', 'KiddoSpace Children''s Christmas Tree Play Sets', 'SN Commerce LLC (TheKiddoSpaceStore)', 'China', 'Under 12');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('85d961c1-9eac-4cf4-a9cc-038e2dac9ec0', 'KiddoSpace Children''s Sensory Swing', 'SN Commerce LLC (TheKiddoSpaceStore)', 'China', 'Children');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('6b8cc9e7-6114-49b0-a219-e305a5b1c68e', 'Meaicezli Play Purse Sets', 'Meaicezli (Angeer-US on Amazon)', 'China', 'Children');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('970dc950-caf5-4680-9dad-4305a54e2fcb', 'KTEBO-Branded Writing Tablet Toys', 'KTEBO (Amazon seller)', 'China', 'Children');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('f81d8a33-2a35-45e0-9223-c224ba61d9eb', 'Anzmtosn Magnet Fidget Spinner Sets', 'Anzmtosn', 'China', 'All ages');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('b2351287-5298-47fc-b485-63eb7b85b93f', 'MÖBI Zippee Silicone Activity Toy', 'Mobi Games, Inc.', 'China', '18 months+');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('5ab382b2-e11b-4c2a-9fbf-b4adb5eacb6c', 'Bettina Doll Sets with Magic Light Unicorn', 'Shantou Chenghai Xingzigu Toy Industry', 'China', 'Children');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('6ec41d2f-0b19-4259-9b1e-f636b08528a4', 'Inkari Plush Alpaca Toys', 'Inkari (Amazon)', 'Unknown', 'Under 3');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('ffffdac8-dc20-4b40-aa52-047479571fc1', 'Zelbuck Children''s Chess Games', 'n b plus (Amazon seller)', 'China', 'All ages');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('f74825d6-1b50-4e33-98d8-5b476e2cacc2', 'Stoney Games Kluster Magnet Chess Games', 'Stoney Games', 'Unknown', 'All ages');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('6cc6c469-fe37-4d3f-9acd-9f085c1875d1', 'Generic Magnetic Ball Sets (Ritons)', 'Ritons (Amazon seller)', 'China', 'All ages');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('1f5b3e61-2592-4620-8ea4-14ddedd071d7', 'Huaker Magnetic Balls and Rods Sets', 'Shenzhen Huakechuang Technology Co. (Huaker)', 'China', 'Children');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('801d2d87-8855-4665-b8f6-eca95afc302e', 'TOP MAGNETS Magnetic Stick Figure Toy Sets', NULL, 'Unknown', 'Children');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('bc6f5dfb-c56c-4c2b-8fa0-2d751f725769', 'Cubimana Island Storm 3-in-1 Building Sets', 'RBS Toys (Amazon seller)', 'China', 'Children');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('770e4633-62ee-423c-8289-87f601265130', 'Cubimana Treehouse Building Toy Sets', 'Vatos Toys (Shein seller)', 'China', 'Children');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('8cb54569-5a99-435d-a1d7-458e7f9fe6e8', 'Joyreal Busy Board Children''s Toys', 'Indream Store (Amazon seller)', 'China', 'Children');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('d5040331-127d-44df-92e5-49d881d0126e', 'Generic Magnetic Chess Games (blue box)', NULL, 'China', 'All ages');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('6ba92096-960f-4210-b919-df4bd1ba726c', 'Party Favors Lite-Up Torches and Laser Pointers', NULL, 'Unknown', 'Children');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('9bec571b-e1fc-46e5-b413-63d7c1400249', 'Montessori Busy Board 20-in-1 Toy', 'Yiwushi Qiqu Wangluo Keji Youxian Gongsi', 'China', 'Under 3');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('8b3ffcd3-b802-453c-a9e9-9d8d1722dc96', 'Fisher-Price 3-in-1 SnugaPuppy Activity Center', 'Imperial Manufactory / Master Hero Holdings', 'China', 'Infants');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('90d07879-d3ad-455c-822a-d8bba7df3944', 'Fisher-Price Brunch and Go Stroller Toy', 'Master Hero Manufacturing Co.', 'Vietnam', 'Infants');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('532c9bb2-a975-47fe-962f-8c2abdbbc0be', 'Souvenir du Canada Plush Toys (Brown Bear, White Bear, Moose, Black Bear)', 'A & D Fiesta Inc.', 'Unknown', 'Under 3');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('51c18046-1ac0-452e-b3e9-f31124af3c4d', 'Gagaku Children''s Ice Cream Toy Playsets', 'Brandworl.USA (Amazon seller)', 'China', 'Children');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('afe1a767-4ff4-4e33-a446-95fb2a15b4be', 'Yetonamr Pull String Teething Toys', 'Longyanguiheng (Amazon seller)', 'China', 'Infants');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('f642761a-bcbf-4f5d-a943-fc947838829d', 'Hobby Lobby Giraffe and Llama Plush Toys with Clips', 'Hobby Lobby', 'Unknown', 'Under 3');
insert into public.products (id, name, brand, country_of_origin, age_range)
  values ('01ebf44d-cf41-4a24-8e35-530cda97493b', 'CreateOn Pip-Cubes', 'CreateOn', 'Unknown', 'Children');
-- ── RECALLS ──────────────────────────────────────────────────
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('47ed4e91-1639-46c4-9991-61f6bc88d7f7', '2026-03-12', 'Contains small powerful magnets that can be swallowed, causing intestinal twisting, blockages or tearing', 'Magnet Ingestion', 5,
   387, NULL, 'Canada',
   'Health Canada', NULL, 'active', 'recalls-rappels.canada.ca',
   NULL, '0 injuries reported in Canada');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('46236abf-2e7b-4c0b-91ff-e90e6b1d42dd', '2026-02-26', 'Moisture trapped inside container causes pressure buildup; pieces can be forcefully ejected when opened', 'Impact Hazard', 3,
   600, 9400, 'Canada & USA',
   'Joint', '26-286', 'active', 'cpsc.gov / consumeraffairs.com',
   NULL, '3 reports of pieces ejecting; 2 bruise/swelling injuries, 1 chipped tooth');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('16fbc55c-622c-4d04-9118-8a79226f6f41', '2026-02-26', 'Lead levels exceed federal ban; phthalates exceed federal ban; short-circuit protection failure in battery toys', 'Lead/Phthalate Toxicity + Electrical', 4,
   NULL, NULL, 'USA (also sold on Amazon.ca)',
   'CPSC', NULL, 'active', 'cpsc.gov / fox8.com',
   'KiddoSpace Montessori Egg Puzzle, Finger Painting Kit, Peg Dolls, Christmas Tree Set, LED Soccer Hover Balls, Sensory Swing (same brand, multiple recalls)', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('a9403671-29ad-41d4-b07d-00c0d922d556', '2026-02-26', 'Plastic eggs can obstruct a child''s airway, posing choking and death hazard', 'Choking / Airway Obstruction', 5,
   NULL, 200, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   'KiddoSpace Flashcard Toys, Peg Dolls, Christmas Tree Set, Finger Painting Kit (same brand)', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('1768901a-b4f8-4d9f-97a4-c821954bf10a', '2026-02-26', 'Contains methanol, ethylene glycol, and regulated phthalate; intended for under-12 children', 'Chemical Toxicity', 4,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   'Multiple KiddoSpace recalls (same brand)', '18 reports worldwide of skin irritation, strong odour, swollen lymph nodes');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('caf91805-3209-48cf-8045-12de035de29c', '2026-01-01', 'Peg dolls can block a child''s airway; violate small parts ban', 'Choking / Airway Obstruction', 5,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   'Multiple KiddoSpace recalls (same brand)', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('5bfe3df0-e519-49f8-a948-45b69ae807ab', '2026-01-01', 'Battery surface temperature exceeds allowable limit; burn risk', 'Burn Hazard', 3,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   'Multiple KiddoSpace recalls (same brand)', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('939371fa-8976-4a5c-9cb3-8099759ce658', '2026-01-01', 'Lead in zipper pull exceeds federal ban; electrical/mechanical failures in battery toy component', 'Lead Exposure + Electrical', 4,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   'Multiple KiddoSpace recalls (same brand)', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('85d961c1-9eac-4cf4-a9cc-038e2dac9ec0', '2026-01-01', 'Flexible fabric can form loops that entangle a child''s head or neck, posing strangulation risk', 'Strangulation', 5,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   'Multiple KiddoSpace recalls (same brand)', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('6b8cc9e7-6114-49b0-a219-e305a5b1c68e', '2025-12-18', 'Toy cellphone and tablet contain easily accessible button cell/lithium coin batteries; ingestion risk', 'Battery Ingestion', 5,
   NULL, 3090, 'USA',
   'CPSC', '26-164', 'active', 'cpsc.gov / newsweek.com',
   NULL, '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('970dc950-caf5-4680-9dad-4305a54e2fcb', '2025-12-04', 'Screw securing battery compartment does not remain attached; button cell battery accessible to children', 'Battery Ingestion', 5,
   NULL, NULL, 'USA',
   'CPSC', '26-131', 'active', 'cpsc.gov / newsweek.com',
   NULL, '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('f81d8a33-2a35-45e0-9223-c224ba61d9eb', '2025-11-20', 'Loose high-powered magnets that can be swallowed; intestinal injury or death', 'Magnet Ingestion', 5,
   NULL, 490, 'USA',
   'CPSC', '26-104', 'active', 'newsweek.com',
   NULL, '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('b2351287-5298-47fc-b485-63eb7b85b93f', '2025-11-13', 'Spherical ends can reach back of throat; serious choking hazard', 'Choking', 5,
   13583, 117500, 'Canada & USA',
   'Joint', NULL, 'active', 'cpsc.gov / recalls-rappels.canada.ca',
   NULL, '1 report (child vomited after gagging); 0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('5ab382b2-e11b-4c2a-9fbf-b4adb5eacb6c', '2025-11-13', 'Unsecured battery compartment allows easy access to button cell batteries; ingestion risk', 'Battery Ingestion', 5,
   NULL, 380, 'USA',
   'CPSC', '26-085', 'active', 'cpsc.gov / newsweek.com',
   NULL, '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('6ec41d2f-0b19-4259-9b1e-f636b08528a4', '2025-11-06', 'Eyes can detach and become a choking hazard; violate small parts safety requirements', 'Choking', 4,
   NULL, 64000, 'USA',
   'CPSC', '26-075', 'active', 'cpsc.gov / newsweek.com',
   '5 sets recalled: naturals, baristas, rainbow, monsterfluffs, limited edition', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('ffffdac8-dc20-4b40-aa52-047479571fc1', '2025-11-01', 'Loose high-powered magnetic balls; ingestion risk causing intestinal perforation, blood poisoning, death', 'Magnet Ingestion', 5,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   'Stoney Games Kluster Magnet Chess (similar product)', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('f74825d6-1b50-4e33-98d8-5b476e2cacc2', '2025-11-01', 'Loose high-powered magnets fit within CPSC small parts cylinder; ingestion risk', 'Magnet Ingestion', 5,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   'Zelbuck Chess Games (similar product)', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('6cc6c469-fe37-4d3f-9acd-9f085c1875d1', '2025-11-01', '3mm magnetic balls can be swallowed; high-powered magnets pose ingestion hazard', 'Magnet Ingestion', 5,
   NULL, 5800, 'USA',
   'CPSC', '26-012', 'active', 'cpsc.gov / safekids.org',
   'Multiple magnetic ball recalls', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('1f5b3e61-2592-4620-8ea4-14ddedd071d7', '2025-11-01', 'Magnetic balls violate small ball ban; choking hazard', 'Choking / Magnet Ingestion', 5,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   'Multiple magnetic toy recalls', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('801d2d87-8855-4665-b8f6-eca95afc302e', '2025-11-01', 'Arms and legs with magnets can detach; stronger than permitted magnets fit within small parts cylinder', 'Magnet Ingestion', 5,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   NULL, '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('bc6f5dfb-c56c-4c2b-8fa0-2d751f725769', '2025-11-01', 'LED light piece contains accessible button cell batteries; ingestion risk', 'Battery Ingestion', 5,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   'Cubimana Treehouse Building Sets (same brand), Cubimana Shein variant', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('770e4633-62ee-423c-8289-87f601265130', '2025-11-01', 'LED light piece battery compartment contains accessible button cell batteries', 'Battery Ingestion', 5,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   'Cubimana Island Storm (same brand), Cubimana RBS variant', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('8cb54569-5a99-435d-a1d7-458e7f9fe6e8', '2025-11-01', 'Small mirror can detach (choking + sharp edge laceration hazard); violates small parts ban', 'Choking + Laceration', 4,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   NULL, '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('d5040331-127d-44df-92e5-49d881d0126e', '2025-10-09', 'Loose high-powered magnets in small parts cylinder; intestinal perforation, blood poisoning, death risk', 'Magnet Ingestion', 5,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov / playsafe.org',
   'Zelbuck Chess, Stoney Games Kluster, Ritons Magnetic Balls', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('6ba92096-960f-4210-b919-df4bd1ba726c', '2025-10-01', 'Button cell batteries in toys can be easily accessed by children; ingestion risk', 'Battery Ingestion', 5,
   NULL, 10100, 'USA',
   'CPSC', NULL, 'active', 'safekids.org',
   NULL, '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('9bec571b-e1fc-46e5-b413-63d7c1400249', '2025-05-01', 'Small parts can detach; choking hazard', 'Choking', 4,
   NULL, NULL, 'Canada',
   'Health Canada', NULL, 'active', 'recalls-rappels.canada.ca',
   NULL, '4 reports of small parts exposure; 0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('8b3ffcd3-b802-453c-a9e9-9d8d1722dc96', '2025-04-10', 'Detachable tissue box toy can expose small support brackets; choking hazard', 'Choking', 4,
   2000, 15300, 'Canada & USA',
   'Joint', NULL, 'active', 'cpsc.gov / recalls-rappels.canada.ca',
   'Fisher-Price Brunch and Go Stroller Toy (same recall cycle)', '1 report of tissue box coming apart; 0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('90d07879-d3ad-455c-822a-d8bba7df3944', '2025-04-10', 'Egg yolk component can crack and create small parts; choking hazard for young children', 'Choking', 4,
   4572, 253000, 'Canada & USA',
   'Joint', NULL, 'active', 'cpsc.gov / recalls-rappels.canada.ca',
   'Fisher-Price SnugaPuppy Activity Center (same recall cycle)', '5 reports of egg cracking; 0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('532c9bb2-a975-47fe-962f-8c2abdbbc0be', '2025-04-01', 'Hard plastic eyes can detach; choking risk for young children', 'Choking', 4,
   NULL, NULL, 'Canada',
   'Health Canada', NULL, 'active', 'recalls-rappels.canada.ca',
   '4 variants recalled: Brown Bear, White Bear, Moose, Black Bear', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('51c18046-1ac0-452e-b3e9-f31124af3c4d', '2025-03-01', 'High-powered magnets can loosen and detach; intestinal perforation and death risk', 'Magnet Ingestion', 5,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   'Multiple magnetic toy recalls', '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('afe1a767-4ff4-4e33-a446-95fb2a15b4be', '2025-03-01', 'Silicone strings smaller than permitted; choking hazard', 'Choking', 4,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   NULL, '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('f642761a-bcbf-4f5d-a943-fc947838829d', '2025-03-01', 'Legs can detach releasing small beads; choking hazard to young children', 'Choking', 4,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   NULL, '0 injuries');
insert into public.recalls
  (product_id, recall_date, reason, hazard_type, danger_level,
   units_sold_canada, units_sold_usa, countries_affected,
   recall_authority, recall_number, status, source_url,
   related_recall_ids, injuries_incidents)
values
  ('01ebf44d-cf41-4a24-8e35-530cda97493b', '2025-02-01', 'Magnets can become loose if seams separate; ingestion hazard', 'Magnet Ingestion', 5,
   NULL, NULL, 'USA',
   'CPSC', NULL, 'active', 'cpsc.gov',
   NULL, '0 injuries');
-- ── VERIFY ───────────────────────────────────────────────────
select count(*) as total_products from public.products;
select count(*) as total_recalls  from public.recalls;
select product_name, recall_date, danger_level, hazard_type
  from public.active_recalls_view
  order by danger_level desc, recall_date desc;
