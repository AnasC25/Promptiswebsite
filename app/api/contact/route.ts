import { budgetOptions, site } from "@/lib/data/site";
import { getService } from "@/lib/data/services";
import { contactSchema } from "@/lib/contact";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: "The request could not be read." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, message: "Check the form and try again." }, { status: 400 });
  }

  if (parsed.data.companyWebsite) {
    return Response.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL ?? site.email;

  if (!apiKey || !from) {
    return Response.json(
      {
        ok: false,
        code: "not_configured",
        message: "Email delivery is not configured.",
      },
      { status: 503 },
    );
  }

  const service = getService(parsed.data.service);
  const budget = budgetOptions.find((option) => option.id === parsed.data.budget);
  const safe = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

  const text = [
    `Name: ${parsed.data.fullName}`,
    `Email: ${parsed.data.email}`,
    `Company: ${parsed.data.company}`,
    `Phone: ${parsed.data.phone}`,
    `Service: ${service?.title ?? parsed.data.service}`,
    `Budget: ${budget?.label ?? parsed.data.budget}`,
    "",
    parsed.data.message,
  ].join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: safe(parsed.data.email),
      subject: `Project inquiry — ${safe(parsed.data.company)}`,
      text,
    }),
  });

  if (!response.ok) {
    return Response.json(
      { ok: false, message: "The message could not be delivered. Please email us directly." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
