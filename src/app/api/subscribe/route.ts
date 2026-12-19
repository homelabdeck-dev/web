import { confirmMail, getJson, INTERESTS, newToken, notifyOwner, redis, sendMail, subKey, tokKey, waitKey, waitlistMail, type Interest, type Subscriber } from "@/lib/newsletter";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const db = redis();
  if (!db || !process.env.RESEND_API_KEY) {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  let body: { email?: unknown; website?: unknown; locale?: unknown; interest?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: real users leave this hidden field empty; bots fill it.
  if (typeof body.website === "string" && body.website.length > 0) {
    console.log("subscribe: honeypot filled, ignored");
    return Response.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  const locale = body.locale === "bg" ? "bg" : "en";
  const interest = INTERESTS.find((i) => i === body.interest) as Interest | undefined;

  // Rate limit per IP: 5 requests per hour.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const rlKey = `rl:${ip}`;
  const count = await db.incr(rlKey);
  if (count === 1) await db.expire(rlKey, 3600);
  if (count > 5) return Response.json({ error: "unavailable" }, { status: 429 });

  // Same response whether or not the address is already known (no enumeration).
  const existing = await getJson<Subscriber>(db, subKey(email));
  if (existing?.status === "confirmed") {
    // sadd returns 1 only the first time, so a repeat submit does not mail again
    const added = interest ? await db.sadd(waitKey(interest), email) : 0;
    if (added) await sendMail({ to: email, ...waitlistMail(existing.token) }).catch(() => {});
    if (added) await notifyOwner(db, `existing subscriber joined the ${interest} waitlist`);
    console.log(`subscribe: already confirmed (interest ${interest ?? "-"}, waitlist mail ${added ? "sent" : "not sent"})`);
    return Response.json({ ok: true });
  }
  if (interest) await db.sadd(`${waitKey(interest)}:requested`, email);

  const token = existing?.token ?? newToken();
  const sub: Subscriber = {
    email,
    locale,
    status: "pending",
    token,
    createdAt: existing?.createdAt ?? new Date().toISOString(),
    ...((interest ?? existing?.interest) && { interest: interest ?? existing?.interest }),
  };
  await db.set(subKey(email), JSON.stringify(sub));
  await db.set(tokKey(token), email);

  try {
    await sendMail({ to: email, ...confirmMail(locale, token) });
  } catch (e) {
    console.error(`subscribe: confirmation mail failed: ${e instanceof Error ? e.message : e}`);
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
  console.log(`subscribe: confirmation mail accepted by Resend (${existing ? "repeat" : "new"}, interest ${interest ?? "-"})`);
  return Response.json({ ok: true });
}
