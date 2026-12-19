// /admin «برگه‌های پایین صفحه»: the bottom-sheet cards (spot.js «dc-sheet»).
// One row holding the whole ordered list, like spot_campaign_controls: the
// order IS the priority, so a list saved from the panel replaces the
// published `sheets` of spot/spot-config.json as a whole. Until the founder
// saves one (or after «برگشتن به فهرست خود سایت»), the published list is the
// only source. Additive.
exports.shorthands = undefined;
exports.up = (pgm) => {
  pgm.sql(`
    create table if not exists spot_sheet_controls (
      id boolean primary key default true check (id = true),
      sheets jsonb not null default '[]'::jsonb
        check (jsonb_typeof(sheets) = 'array' and jsonb_array_length(sheets) <= 20),
      use_default boolean not null default false,
      updated_at timestamptz not null default now()
    );
  `);
};
// Keep the saved list on rollback; an older API simply ignores the table.
exports.down = () => {};
