// A certificate's original holder_name, issue date, code and credits are
// immutable. The holder may opt into a Latin-script rendering of the SAME
// certificate. Old records remain null; an older API simply ignores it.
exports.shorthands = undefined;
exports.up = (pgm) => {
  pgm.sql('alter table certificates add column if not exists holder_name_en text');
};
// Keep the alternate names across rollbacks of the application.
exports.down = () => {};
