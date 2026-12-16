# My workspace

Built with ML AI Code.

## Website dashboard (CMS)

Staff edit the site at `/admin`. The first visit offers a one-time administrator
setup; after that sign in with that account.

Content and uploads are stored as files, not in a database:

- `ANANDAM_DATA_DIR` — folder for content JSON, uploaded photos/PDFs, the staff
  accounts, the donation register and the signing key. When it is unset the CMS uses
  `<home>/anandam-data`, which Hostinger keeps across redeploys; a developer's
  existing `.data/` folder is used locally. Set it explicitly to any writable folder
  **outside** the application folder (for example
  `/home/<user>/anandam-data`) so a redeploy never overwrites content.
- `ANANDAM_CMS_SECRET` is not needed; the dashboard creates its own signing key
  in `<ANANDAM_DATA_DIR>/secret.key` on first use.

Everything that must survive a redeploy lives in `ANANDAM_DATA_DIR`:

| Path | What it holds |
| --- | --- |
| `users.json` | administrator and staff accounts (passwords hashed with scrypt) |
| `donations/records.json` | every donation, its status and the gateway's answer |
| `content/*.json` | one file per section: draft, published copy, who changed it, when |
| `media/` | uploaded photos, PDFs and the logo |
| `secret.key` | session signing key |
| `setup-token.txt` | the one-time token for the first administrator (deleted after use) |
| `password-resets.log` | reset links, only when no mail service is configured |

### First administrator

Creating the first account needs the private setup token as well as the form —
there is no public registration.

- Set `ANANDAM_SETUP_TOKEN` to a long random value in the hosting panel and type
  it into the setup form, **or**
- leave it unset: the CMS writes a random token to
  `<ANANDAM_DATA_DIR>/setup-token.txt` on the first visit to `/admin/login`, and
  the form shows that path. Read it over SSH or the host's file manager.

The token is accepted once and the file is deleted as soon as the account exists.

### Password recovery by email

Set one of these and the "Forgot password" page emails a 30-minute reset link:

- SMTP: `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` (`true` for port 465),
  `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`
- or a webhook: `ANANDAM_MAIL_ENDPOINT` (receives `{to, subject, text}`)
- or Resend: `RESEND_API_KEY` + `ANANDAM_MAIL_FROM`

Set `NEXT_PUBLIC_SITE_URL` as well: the reset link is built from it, and in
production it is what marks the session cookie `Secure`. Without a mail service
the link is written to `<ANANDAM_DATA_DIR>/password-resets.log`.

Editing flow: every change is saved as a draft, `Preview` opens the real page
with the draft visible, `Publish` makes it live, `Discard draft` reverts.

Both roles can edit content; only administrators can manage staff accounts and
restore a backup. `Backup` downloads one JSON file with all content, all media, the
donation register and the administrator/staff accounts; `Restore` adds anything
missing without overwriting newer content or payments.

### Payments

The site ships in demo mode. `SITE_MODE` unset or `demo` keeps the give desk
visible but takes no payment and keeps the site out of search engines. Live
payments need **all** of these in the hosting panel:

- `SITE_MODE=live`
- `CCAVENUE_ENV=live` (production gateway `https://secure.ccavenue.com`)
- `CCAVENUE_MERCHANT_ID`, `CCAVENUE_ACCESS_CODE`, `CCAVENUE_WORKING_KEY`
- `NEXT_PUBLIC_SITE_URL=https://your-domain`

A success callback is only accepted when its order id, amount and currency match
the donation recorded before the donor left for the bank; a mismatch stays `pending`
in the dashboard for the office to reconcile instead of showing a receipt. The
donor's result page reads that register through a signed link, so a hand-typed
order number or `?status=success` shows nothing.
