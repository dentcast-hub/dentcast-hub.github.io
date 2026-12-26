exports.up = (pgm) => {
  pgm.sql(`
    create table mcp_oauth_requests (
      hash text primary key, kind text not null check (kind in ('consent','code')),
      user_id uuid not null references profiles(id) on delete cascade,
      challenge text not null, state text not null, expires_at timestamptz not null
    );
    create table mcp_oauth_tokens (
      hash text primary key, kind text not null check (kind in ('access','refresh','spent')),
      user_id uuid not null references profiles(id) on delete cascade,
      family uuid not null, expires_at timestamptz not null
    );
    create index mcp_oauth_tokens_family on mcp_oauth_tokens(family);
    create index mcp_oauth_tokens_expiry on mcp_oauth_tokens(expires_at);
    create index mcp_oauth_requests_expiry on mcp_oauth_requests(expires_at);
  `);
};
// Keep OAuth rows on an application rollback; feature flag disables all routes.
exports.down = () => {};
