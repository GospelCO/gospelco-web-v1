const EMAIL_TO = "hello@gospelco.com.ng";

function json(res, status, value) {
  res.status(status).json(value);
}

function clean(value, max = 2000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { error: "Method not allowed." });
  }

  const body = req.body || {};
  if (clean(body.website, 200)) {
    return json(res, 400, { error: "Submission rejected." });
  }
  if (typeof body.elapsedMs === "number" && body.elapsedMs < 2500) {
    return json(res, 400, { error: "Please review the form and submit again." });
  }

  const fullName = clean(body.fullName, 120);
  const businessName = clean(body.businessName, 160);
  const email = clean(body.email, 160);
  const whatsapp = clean(body.whatsapp, 40);
  const retainerType = clean(body.retainerType, 120);
  const categories = Array.isArray(body.categories)
    ? body.categories.map((item) => clean(item, 80)).filter(Boolean).slice(0, 10)
    : [];
  const requirements = clean(body.requirements, 3000);
  const deliverables = clean(body.deliverables, 3000);
  const budget = clean(body.budget, 120);
  const links = clean(body.links, 1000);
  const additional = clean(body.additional, 3000);

  if (!fullName || !businessName || !email || !whatsapp || !retainerType ||
      !requirements || !deliverables || !budget) {
    return json(res, 400, { error: "Please complete all required fields." });
  }
  if (fullName.length < 2 || businessName.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !/^\\+?[0-9][0-9 ()-]{7,20}$/.test(whatsapp)) {
    return json(res, 400, { error: "Please check the name, email and WhatsApp number." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RETAINER_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error("Retainer email delivery is not configured.");
    return json(res, 503, { error: "Email delivery is temporarily unavailable. Please try again later." });
  }

  const rows = [
    ["Full name", fullName],
    ["Business name", businessName],
    ["Email address", email],
    ["WhatsApp number", whatsapp],
    ["Retainer type", retainerType],
    ["Service categories", categories.join(", ") || "Not specified"],
    ["Business requirements", requirements],
    ["Expected monthly deliverables", deliverables],
    ["Monthly budget range", budget],
    ["Website/social media links", links || "Not provided"],
    ["Additional information", additional || "Not provided"]
  ];
  const html = rows.map(([label, value]) =>
    `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;vertical-align:top;"><strong>${escapeHtml(label)}</strong></td><td style="padding:8px 12px;border-bottom:1px solid #eee;white-space:pre-wrap;">${escapeHtml(value)}</td></tr>`
  ).join("");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from,
      to: [EMAIL_TO],
      reply_to: email,
      subject: `Custom retainer enquiry — ${businessName}`,
      html: `<div style="font-family:Arial,sans-serif;max-width:720px;color:#171717"><h2 style="margin-bottom:18px">New GospelCO retainer enquiry</h2><table style="width:100%;border-collapse:collapse">${html}</table></div>`
    })
  });

  if (!response.ok) {
    const detail = await response.text();
    console.error("Resend delivery failed", response.status, detail);
    return json(res, 502, { error: "The enquiry could not be delivered. Please try again." });
  }

  return json(res, 200, { ok: true });
}
