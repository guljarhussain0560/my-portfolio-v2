const limits = { from_name: 120, from_email: 254, subject: 200, message: 10000 };

export async function POST(request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return new Response(null, { status: 415 });
  }
  const input = await request.json().catch(() => null);
  const params = {};
  for (const [field, limit] of Object.entries(limits)) {
    const value = input?.[field];
    if (typeof value !== "string" || !value.trim() || value.length > limit ||
        (field !== "message" && /[\r\n]/.test(value))) {
      return new Response(null, { status: 400 });
    }
    params[field] = value.trim();
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(params.from_email)) {
    return new Response(null, { status: 400 });
  }

  const { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_KEY, EMAILJS_PRIVATE_KEY } = process.env;
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_KEY) {
    console.error("Missing EmailJS server configuration");
    return new Response(null, { status: 503 });
  }

  try {
    const result = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id: EMAILJS_KEY,
        accessToken: EMAILJS_PRIVATE_KEY || undefined,
        template_params: params,
      }),
    });
    if (result.ok) return new Response(null, { status: 204 });
    console.error("EmailJS rejected contact request", result.status,
      result.status === 412 ? "Check the connected email account" : "Check EmailJS settings");
  } catch (error) {
    console.error("EmailJS connection failed", error.name);
  }
  return new Response(null, { status: 502 });
}
