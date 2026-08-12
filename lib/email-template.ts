import type { ContactFormData } from "@/lib/validations/contact";

// All values below come from an unauthenticated public form — every one of
// them must be escaped before landing in this HTML email.
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function row(label: string, value: string | undefined) {
  if (!value) return "";
  return `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #EAEAEA;width:140px;vertical-align:top;">
        <span style="font-family:Helvetica Neue,Helvetica,Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#6B7D3C;">
          ${escapeHtml(label)}
        </span>
      </td>
      <td style="padding:10px 0 10px 24px;border-bottom:1px solid #EAEAEA;vertical-align:top;">
        <span style="font-family:Helvetica Neue,Helvetica,Arial,sans-serif;font-size:14px;color:#111111;line-height:1.6;">
          ${escapeHtml(value)}
        </span>
      </td>
    </tr>`;
}

export function buildContactEmail(data: ContactFormData, submittedAt: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>New Website Inquiry — ${escapeHtml(data.fullName)}</title>
</head>
<body style="margin:0;padding:0;background:#F5F5F5;font-family:Helvetica Neue,Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F5F5F5;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#FFFFFF;border:1px solid #EAEAEA;">

          <!-- Header -->
          <tr>
            <td style="background:#6B7D3C;padding:28px 36px;">
              <p style="margin:0;font-family:Helvetica Neue,Helvetica,Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:rgba(255,255,255,0.7);">
                RAPTOR TECHNOLOGIES
              </p>
              <h1 style="margin:8px 0 0;font-family:Helvetica Neue,Helvetica,Arial,sans-serif;font-size:22px;font-weight:700;color:#FFFFFF;letter-spacing:0.04em;">
                New Website Inquiry
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:36px 36px 24px;">
              <p style="margin:0 0 24px;font-size:14px;color:#6B6B6B;line-height:1.6;">
                A new inquiry was submitted via the Raptor Technologies website.
                Please review the details below and follow up within 24 hours.
              </p>

              <table width="100%" cellpadding="0" cellspacing="0">
                ${row("Full Name", data.fullName)}
                ${row("Work Email", data.email)}
                ${row("Phone", data.phone || undefined)}
                ${row("Company", data.company)}
                ${row("Industry", data.industry)}
                ${row("Budget", data.budget)}
                ${row("Submitted", submittedAt)}
              </table>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td style="padding:0 36px 36px;">
              <p style="margin:0 0 10px;font-family:Helvetica Neue,Helvetica,Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#6B7D3C;">
                Message
              </p>
              <div style="background:#F5F5F5;border-left:3px solid #6B7D3C;padding:16px 20px;">
                <p style="margin:0;font-size:14px;color:#111111;line-height:1.7;white-space:pre-wrap;">
                  ${escapeHtml(data.message)}
                </p>
              </div>
            </td>
          </tr>

          <!-- Reply CTA -->
          <tr>
            <td style="padding:0 36px 36px;">
              <a
                href="mailto:${escapeHtml(data.email)}"
                style="display:inline-block;background:#6B7D3C;color:#FFFFFF;font-family:Helvetica Neue,Helvetica,Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;text-decoration:none;padding:14px 24px;"
              >
                REPLY TO ${escapeHtml(data.fullName.toUpperCase())} →
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#F5F5F5;border-top:1px solid #EAEAEA;padding:20px 36px;">
              <p style="margin:0;font-size:11px;color:#9B9B9B;line-height:1.6;">
                This email was generated automatically by the Raptor Technologies website contact system.
                Do not reply to this automated message — use the button above to reach the prospect directly.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
