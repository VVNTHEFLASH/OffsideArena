import type { MallMapUnit } from "~/data/moaDeck";

type SendBrochureEmailArgs = {
  email: string;
  unit: MallMapUnit;
  deckUrl: string;
};

type SendBrochureEmailResult = {
  mode: "sent" | "demo";
};

function formatArea(area: number) {
  return `${area.toLocaleString()} sq ft`;
}

function buildEmailHtml({ unit, deckUrl }: SendBrochureEmailArgs) {
  return `
    <div style="font-family:Inter,Arial,sans-serif;background:#090d09;color:#f7f3ea;padding:32px">
      <div style="max-width:680px;margin:0 auto;border:1px solid rgba(235,213,171,.25);padding:28px;background:#1b211a">
        <p style="color:#ebd5ab;text-transform:uppercase;font-size:12px;font-weight:800;letter-spacing:.08em">Mall of America leasing brochure</p>
        <h1 style="font-size:32px;line-height:1.05;margin:0 0 16px">Your requested block: ${unit.brandName}</h1>
        <p style="color:#cfc6b6;line-height:1.6">Thanks for your interest. Here is the initial brochure snapshot for the selected opportunity from the interactive sales deck.</p>
        <table style="width:100%;border-collapse:collapse;margin:24px 0;color:#f7f3ea">
          <tbody>
            <tr><td style="padding:10px;border-bottom:1px solid rgba(235,213,171,.18);color:#8f9886">Suite</td><td style="padding:10px;border-bottom:1px solid rgba(235,213,171,.18)">${unit.suite}</td></tr>
            <tr><td style="padding:10px;border-bottom:1px solid rgba(235,213,171,.18);color:#8f9886">Level</td><td style="padding:10px;border-bottom:1px solid rgba(235,213,171,.18)">Level ${unit.level}</td></tr>
            <tr><td style="padding:10px;border-bottom:1px solid rgba(235,213,171,.18);color:#8f9886">Wing</td><td style="padding:10px;border-bottom:1px solid rgba(235,213,171,.18)">${unit.wing}</td></tr>
            <tr><td style="padding:10px;border-bottom:1px solid rgba(235,213,171,.18);color:#8f9886">Approx. space</td><td style="padding:10px;border-bottom:1px solid rgba(235,213,171,.18)">${formatArea(unit.spaceSqFt)}</td></tr>
            <tr><td style="padding:10px;border-bottom:1px solid rgba(235,213,171,.18);color:#8f9886">Category fit</td><td style="padding:10px;border-bottom:1px solid rgba(235,213,171,.18)">${unit.category}</td></tr>
          </tbody>
        </table>
        <p style="color:#cfc6b6;line-height:1.6">${unit.description}</p>
        <div style="margin:28px 0">
          <a href="${deckUrl}#map" style="display:inline-block;background:#ebd5ab;color:#090d09;text-decoration:none;padding:14px 18px;border-radius:999px;font-weight:800">Open interactive map</a>
        </div>
        <p style="color:#cfc6b6;line-height:1.6">Additional public brochures and reference pages:</p>
        <ul style="color:#cfc6b6;line-height:1.8">
          <li><a style="color:#ebd5ab" href="https://mallofamerica.com/leasing">Mall of America leasing</a></li>
          <li><a style="color:#ebd5ab" href="https://www.mallofamerica.com/partnership-opportunities">Partnership opportunities</a></li>
          <li><a style="color:#ebd5ab" href="https://mallofamerica.com/presskit">Press kit</a></li>
        </ul>
        <p style="color:#8f9886;font-size:12px;line-height:1.5">This prototype email contains illustrative suite planning values. Official availability and terms should be confirmed by the leasing team.</p>
      </div>
    </div>
  `;
}

function buildEmailText({ unit, deckUrl }: SendBrochureEmailArgs) {
  return [
    `Mall of America leasing brochure`,
    ``,
    `Requested block: ${unit.brandName}`,
    `Suite: ${unit.suite}`,
    `Level: ${unit.level}`,
    `Wing: ${unit.wing}`,
    `Approx. space: ${formatArea(unit.spaceSqFt)}`,
    `Category fit: ${unit.category}`,
    ``,
    unit.description,
    ``,
    `Interactive map: ${deckUrl}#map`,
    `Leasing: https://mallofamerica.com/leasing`,
    `Partnerships: https://www.mallofamerica.com/partnership-opportunities`,
    `Press kit: https://mallofamerica.com/presskit`,
    ``,
    `Prototype note: suite planning values are illustrative.`,
  ].join("\n");
}

export async function sendBrochureEmail(args: SendBrochureEmailArgs): Promise<SendBrochureEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.BROCHURE_FROM_EMAIL;
  const notifyTo = process.env.BROCHURE_NOTIFY_TO;

  if (!apiKey || !fromEmail) {
    return { mode: "demo" };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [args.email],
      bcc: notifyTo ? [notifyTo] : undefined,
      subject: `Mall of America brochure: ${args.unit.brandName}`,
      html: buildEmailHtml(args),
      text: buildEmailText(args),
      reply_to: notifyTo,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Email provider failed: ${response.status} ${errorText}`);
  }

  return { mode: "sent" };
}
