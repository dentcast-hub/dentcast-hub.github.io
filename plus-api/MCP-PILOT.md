# DentCast MCP — private rollout (no announcement)
 
Existing authenticated Premium users may authorize read-only retrieval in a compatible Claude custom connector. This introduces no user-data, payment, cabinet PDF, support or admin tool. Search uses the existing refreshed title/topic/hashtag index; fetch returns the indexed published HTML article text and canonical source URL. No external journal full-text or private material. No full-text search across the entire corpus in this version.

## Deployment
- Build the normal Plus API Docker image. Migrations add independent OAuth tables only.
- Set `MCP_ENABLED=true` to enable; unset or set false to disable every MCP route. Default off.
- Existing sessions remain unchanged. The authorization screen runs on api.dentcast.ir (the existing login cookie belongs there); resource and token endpoints use api.dentcast.org.
- Verify discovery at https://api.dentcast.org/.well-known/oauth-protected-resource/mcp; an unauthenticated /mcp request must be denied with 401.
- Claude custom connector URL: https://api.dentcast.org/mcp
- OAuth client ID: `dentcast-mcp-claude`; no secret (public client with S256 PKCE).
- Fixed allowed callback: https://claude.ai/api/mcp/auth_callback. No dynamic registration or arbitrary redirect URLs.
- Sign in to the existing DentCast Plus site in the browser, then return to the consent tab and approve. A non-Premium/expired member cannot proceed. Recheck that expired entitlement loses access on the next request.
- Access tokens expire after 15 min, refresh rotates (30-day expiry); reused refresh revokes its family. Revoke at /mcp/revoke.
- Real remote Claude connection and both domain routes must be smoke-tested after deployment. This is not an OpenAI App Store submission.
