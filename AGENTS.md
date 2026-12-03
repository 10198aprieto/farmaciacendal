<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules (Farmacia Cendal)
- Editable content (contact, hours, services, articles, photos, notices) lives in Lovable Cloud tables and is read via src/lib/content.functions.ts (publishable server client); the admin panel at /admin writes through the browser client under RLS. Why: the pharmacy edits content without code.
- Admin roles are granted by grant_pharmacy_admin only for verified allowlisted emails; roles live in user_roles, and passwords stay exclusively in Auth, never mirrored into project secrets. Why: prevent role escalation and avoid retaining plaintext credentials.
- Administrator email secrets are deployment reference values, not login credentials or the database trigger's configuration. Why: domain or hosting changes must not silently alter authorization.
- site-photos bucket is private (workspace blocks public buckets); photos store a 10-year signed URL. Why: public buckets are not allowed.
- Google reviews come from Places API (New) server-side with secret GOOGLE_API_KEY (src/lib/google.server.ts). Why: key stays server-only.
- Instagram posts are hand-picked embed URLs in src/lib/site.ts. Why: no Instagram API access.
- Analytics: Firebase/Google Analytics loads only after cookie consent (src/components/site/CookieConsent.tsx). Why: GDPR in Spain.
- External hosting (Vercel) builds from the same code: nitro auto-detects the host, so vite.config.ts must not force a preset, and DEPLOY-VERCEL.md keeps the exact settings and environment variables. Why: a forced cloudflare preset breaks non-Lovable hosts.
- Google sign-in goes through Lovable's OAuth broker, which needs an absolute URL when the app is served outside Lovable domains (src/lib/google-auth.ts); Supabase's own Google endpoint cannot be used because the provider holds no OAuth secret of its own. Why: the button must keep working on Vercel and on the pharmacy's own domain.
- Public motion uses CSS entrances and the shared IntersectionObserver Reveal, with visible SSR content and reduced-motion overrides; any auto-scrolling strip must pause on hover/focus and stop under reduced-motion. Why: keep animations lightweight, accessible, and independent of content administration.
- Time-limited festive greetings use a browser clock check with an explicit mainland-Spain cutoff and periodic rechecks; their date rule is tested separately. Why: expiry also works on cached pages and external hosting without hydration mismatches.
