import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { alternatesFor, localeUrl } from "@/lib/seo";
import type { Metadata } from "next";

const TITLE = "Privacy policy";
const DESC =
  "What HomelabDeck collects (only your email, if you subscribe), why, where it is stored and how to get it deleted. Cookieless visit statistics only, no ads, no tracking cookies.";
const UPDATED = "2026-12-06";
const CONTACT = "news@homelabdeck.dev";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: TITLE,
    description: DESC,
    alternates: alternatesFor(locale, "/privacy"),
    openGraph: { title: TITLE, description: DESC, url: localeUrl(locale, "/privacy") },
  };
}

const h2 = "text-xl font-medium text-black dark:text-zinc-50";
const p = "text-zinc-600 dark:text-zinc-300";
const ul = "flex list-disc flex-col gap-2 pl-6 text-zinc-600 dark:text-zinc-300";
const a = "text-accent underline underline-offset-2";

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-[#1a1a1a] font-sans">
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-16 sm:px-16">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl tracking-tight text-black dark:text-zinc-50">{TITLE}</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Last updated {UPDATED}</p>
          <p className={`text-lg ${p}`}>
            HomelabDeck is a small, independent directory of self-hosted apps. You can read every
            page without an account. We collect personal data only if you give us your email
            address, and we never sell or share it for marketing.
          </p>
        </div>

        <section className="flex flex-col gap-3">
          <h2 className={h2}>What we collect</h2>
          <ul className={ul}>
            <li>
              <strong>Your email address</strong>, if you subscribe to the newsletter or join the{" "}
              <Link href="/ai-pack" className={a}>AI Pack waitlist</Link>. Together with it we store
              the site language, the time you signed up, whether you confirmed, a random token for
              the confirm and unsubscribe links, and which waitlist you joined.
            </li>
            <li>
              <strong>Your IP address, briefly</strong>, when you submit the form: a counter limits
              sign-ups to 5 per hour per address to stop spam. It is deleted automatically after
              one hour.
            </li>
            <li>
              <strong>Server logs</strong> kept by our hosting and network providers (Vercel and
              Cloudflare), such as IP address, browser type and the page requested. We use them only
              to keep the site running and safe.
            </li>
          </ul>
          <p className={p}>
            <strong>Visit statistics:</strong> we use Cloudflare Web Analytics to count visits,
            pages, referrers and countries in aggregate. It sets no cookies, does not track you
            across sites and does not store your IP address.
          </p>
          <p className={p}>
            We do not use advertising scripts, and we set no tracking cookies. The
            light or dark theme you pick is saved in your own browser (local storage) and never sent
            to us.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={h2}>Why we use it</h2>
          <ul className={ul}>
            <li>To send the confirmation email and, after you confirm, the newsletter.</li>
            <li>To tell AI Pack waitlist members if and when the pack becomes available.</li>
            <li>To protect the sign-up form from abuse.</li>
          </ul>
          <p className={p}>
            The legal basis is your consent (GDPR Art. 6(1)(a)), given with the double opt-in: you
            are only on the list after you click the link in the confirmation email. For server logs
            it is our legitimate interest in running a secure site (Art. 6(1)(f)).
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={h2}>Where it is stored and who processes it</h2>
          <ul className={ul}>
            <li><strong>Vercel</strong> hosts the site and runs the sign-up code.</li>
            <li><strong>A Redis database</strong> connected to our Vercel project stores the subscriber records.</li>
            <li><strong>Resend</strong> delivers the emails from {CONTACT}.</li>
            <li><strong>Cloudflare</strong> provides DNS and network protection for the domain.</li>
          </ul>
          <p className={p}>
            These providers may process data outside the EU under their own data processing terms
            and standard contractual clauses.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={h2}>How long we keep it</h2>
          <p className={p}>
            Until you unsubscribe or ask us to delete it. Every email has an unsubscribe link, which
            removes your record from the newsletter list. To be removed from the AI Pack waitlist as
            well, or to delete an unconfirmed sign-up, write to us and we will do it.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={h2}>Your rights</h2>
          <p className={p}>
            You can ask to see, correct, export or delete your data, and you can withdraw your
            consent at any time. Email{" "}
            <a href={`mailto:${CONTACT}`} className={a}>{CONTACT}</a>. You also have the right to
            complain to your local data protection authority.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={h2}>Third-party sites and the installer</h2>
          <p className={p}>
            Pages link to app projects, GitHub and other sites with their own policies. The{" "}
            <Link href="/installer" className={a}>HLDeck installer</Link> runs on your own server
            and sends nothing back to us.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={h2}>Changes</h2>
          <p className={p}>
            If this policy changes, we update this page and the date at the top.
          </p>
        </section>
      </main>
    </div>
  );
}
