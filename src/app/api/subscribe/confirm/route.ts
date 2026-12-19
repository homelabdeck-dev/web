import { getJson, notifyOwner, pageRedirect, redis, subKey, tokKey, waitKey, type Subscriber } from "@/lib/newsletter";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("t") ?? "";
  const db = redis();
  const email = db && token ? await db.get(tokKey(token)) : null;
  const sub = db && email ? await getJson<Subscriber>(db, subKey(email)) : null;
  if (!db || !sub) return pageRedirect("en", "invalid");

  const isNew = sub.status !== "confirmed";
  if (isNew) {
    await db.set(subKey(sub.email), JSON.stringify({ ...sub, status: "confirmed" }));
  }
  await db.sadd("subscribers", sub.email);
  if (sub.interest) await db.sadd(waitKey(sub.interest), sub.email);
  if (isNew) await notifyOwner(db, sub.interest ? `new confirmed subscriber (via ${sub.interest} waitlist)` : "new confirmed subscriber");
  return pageRedirect(sub.locale, "confirmed");
}
