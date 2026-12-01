import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SectionTitle } from "@/components/Art";
import { Panel } from "@/components/Panel";
import { site } from "@/config/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What Stiffn't accesses on your Mac, what it keeps, and the choices you have. Camera images are processed on your Mac and never saved or sent anywhere.",
};

const EFFECTIVE_DATE = "1 December 2026";

const SECTIONS = [
  { id: "information", title: "Information the app uses" },
  { id: "camera", title: "Camera" },
  { id: "screen-recording", title: "Screen Recording permission" },
  { id: "how-we-use", title: "How we use information" },
  { id: "storage", title: "Storage, retention and security" },
  { id: "sharing", title: "Sharing and third parties" },
  { id: "your-choices", title: "Your choices and rights" },
  { id: "children-changes-contact", title: "Children, changes and contact" },
] as const;

const INFORMATION = [
  {
    name: "Schedule settings",
    what: "Work hours, active days, language, open-at-login choice",
    why: "To send reminders when you asked for them",
  },
  {
    name: "Progress data",
    what: "Completed stretches, daily and weekly streaks, stats shown in the dashboard",
    why: "To show your history and streak",
  },
  {
    name: "In-app rewards",
    what: "Coin balance, shop purchases, chosen accessories, mystery cans and boxes",
    why: "To keep what you earned and unlocked",
  },
  {
    name: "Camera input",
    what: "Live video from your Mac's camera during a stretch",
    why: "To detect hands, neck and standing poses",
  },
  {
    name: "Screen content",
    what: "Your screen, captured only while certain shop interactions play",
    why: "To let Steven react to what is on your screen",
  },
  {
    name: "Diagnostics",
    what: "Crash logs or feedback you send us, if any",
    why: "To find and fix problems",
  },
];

function Section({ id, children }: { id: (typeof SECTIONS)[number]["id"]; children: ReactNode }) {
  const title = SECTIONS.find((s) => s.id === id)!.title;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={styles.section}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

export default function PrivacyPage() {
  const email = site.contactEmail;
  const mail = <a href={`mailto:${email}`}>{email}</a>;

  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <SectionTitle as="h1" className={styles.title}>
          Privacy Policy
        </SectionTitle>
        <p className={styles.intro}>
          Stiffn&apos;t is a Mac app that reminds you to stretch and uses your camera to follow along while you do. This
          policy explains what the app accesses, what it keeps on your Mac, and the choices you have.
        </p>
        <dl className={styles.meta}>
          <dt>Effective date</dt>
          <dd>
            <time dateTime="2026-12-01">{EFFECTIVE_DATE}</time>
          </dd>
          <dt>Developer</dt>
          <dd>{site.studio}, Indonesia</dd>
          <dt>Contact</dt>
          <dd>{mail}</dd>
        </dl>
      </header>

      <Panel as="aside" fill="white" radius={20} outline={2} shade={5} className={styles.summary} aria-label="In short">
        <h2>In short</h2>
        <p>
          Your camera is used only during stretch breaks to recognize your movements, and camera images are processed on
          your Mac and are not saved or sent anywhere. Your settings and progress stay on your Mac. We do not sell your
          data.
        </p>
      </Panel>

      <nav aria-label="On this page" className={styles.toc}>
        <h2>On this page</h2>
        <ol>
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.title}</a>
            </li>
          ))}
        </ol>
      </nav>

      <p>
        In this policy, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean the developer of Stiffn&apos;t, and &ldquo;the
        app&rdquo; means Stiffn&apos;t for macOS, including the Steven the cat character, the dashboard, the shop and
        accessories.
      </p>

      <Section id="information">
        <p>Stiffn&apos;t works with a small amount of information, most of it created by you as you use the app.</p>
        <div className={styles.tableWrap} role="region" aria-label="Information the app uses" tabIndex={0}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Information</th>
                <th scope="col">What it is</th>
                <th scope="col">Why the app needs it</th>
              </tr>
            </thead>
            <tbody>
              {INFORMATION.map((row) => (
                <tr key={row.name}>
                  <th scope="row">{row.name}</th>
                  <td>{row.what}</td>
                  <td>{row.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The app does not ask you to create an account, and does not ask for your name, email address, location or
          contacts.
        </p>
      </Section>

      <Section id="camera">
        <p>
          The camera is used only while a stretch is in progress, so the app can see whether your hands, neck and body
          are in the right position. You grant access during onboarding and can withdraw it at any time.
        </p>
        <ul>
          <li>The camera is switched on when a stretch starts and off when it ends.</li>
          <li>
            Video frames are analyzed on your Mac in real time. They are not recorded, saved to disk, uploaded or
            shared.
          </li>
          <li>The app keeps the result of the analysis (for example, &ldquo;step completed&rdquo;), not the image.</li>
          <li>The app does not use camera input to identify you, and does not store face or body data.</li>
        </ul>
        <p>If you turn camera access off, you can still use reminders, but stretch detection will not work.</p>
      </Section>

      <Section id="screen-recording">
        <p>
          Some shop interactions, such as eat pixel, melting and glitter, need macOS Screen Recording permission so
          Steven can react to what is on your screen. This permission is optional and only needed for those
          interactions.
        </p>
        <ul>
          <li>Screen content is read only while one of these interactions is playing.</li>
          <li>Screen content is used on your Mac to draw the effect. It is not saved, uploaded or shared.</li>
          <li>
            Other apps&apos; windows may be visible on your screen while an interaction plays. You may want to close
            anything sensitive before you press Play Now.
          </li>
        </ul>
        <p>Denying this permission does not affect reminders, stretches, coins or streaks.</p>
      </Section>

      <Section id="how-we-use">
        <p>We use the information above only to run the app:</p>
        <ul>
          <li>Send stretch reminders during your chosen work hours and active days.</li>
          <li>Follow your movements and mark each stretch step as done.</li>
          <li>Track streaks and stats, award coins, and unlock shop items, accessories and mystery boxes.</li>
          <li>Remember your language and startup preferences.</li>
          <li>Fix bugs and improve the app, using feedback and crash reports you choose to send.</li>
        </ul>
        <p>
          We do not use your information for advertising, we do not build a profile about you, and we do not make
          health or medical assessments. Stiffn&apos;t is a wellness reminder and is not medical advice.
        </p>
      </Section>

      <Section id="storage">
        <p>
          Your settings, streaks, stats, coins and accessories are stored locally on your Mac. We do not keep a copy on
          our servers, so we cannot see or restore them.
        </p>
        <p>
          This data stays until you delete it. Removing the app and its data folder deletes it permanently. Because
          nothing is stored elsewhere, there is no backup on our side.
        </p>
        <p>
          We rely on macOS permission controls and on keeping camera and screen content in memory only, so that images
          are discarded as soon as each frame is processed. No system is perfectly secure, but collecting very little
          data keeps the risk low.
        </p>
      </Section>

      <Section id="sharing">
        <p>
          We do not sell, rent or share your personal information. The app contains no advertising, analytics or
          third-party tracking tools.
        </p>
        <p>
          We may disclose information only if the law requires it. Because we hold almost no data about you, there is
          very little we could disclose.
        </p>
        <p>
          If you send us feedback by email, a form or a screenshot, we receive what you choose to include. Please leave
          out anything you would not want us to see, such as other people&apos;s information visible on your screen.
          We use it only to respond to you and improve the app.
        </p>
        <p>
          If a future version adds accounts, advertising, analytics or paid purchases, we will update this policy
          before that version is released and explain what changes.
        </p>
      </Section>

      <Section id="your-choices">
        <p>You stay in control of what the app can access.</p>
        <ul>
          <li>
            <strong>Camera and Screen Recording:</strong> turn either off in System Settings → Privacy &amp; Security.
            The app will stop using it immediately.
          </li>
          <li>
            <strong>Reminders:</strong> change work hours and active days in the app&apos;s settings, or turn off open
            at login.
          </li>
          <li>
            <strong>Delete your data:</strong> quit the app, then remove it and its data folder from your Mac.
          </li>
          <li>
            <strong>Ask us:</strong> email {mail} to ask what we hold about you, or to request correction or deletion.
            Since we store nothing on our side, we will most likely confirm that we hold no personal data about you.
          </li>
        </ul>
        <p>
          Depending on where you live, you may have additional rights, such as access, correction, deletion, objection
          and data portability. These come from laws such as Indonesia&apos;s Personal Data Protection Law (Law No. 27
          of 2022), the EU and UK GDPR, and the California Consumer Privacy Act. We will respect them as they apply to
          you.
        </p>
      </Section>

      <Section id="children-changes-contact">
        <p>
          <strong>Children.</strong> Stiffn&apos;t is designed for adults at a desk and is not directed at children
          under 13. We do not knowingly collect personal information from children.
        </p>
        <p>
          <strong>Changes.</strong> If we change this policy, we will update the effective date at the top. Features
          such as accounts, advertising or analytics are not part of the app today. If we add one, we will update this
          policy before it ships, tell you in the app what is new, and ask for your consent where the law requires it.
          Changes never apply to data collected before the update without your agreement. If a change affects how your
          camera or screen content is used, we will tell you in the app before it takes effect.
        </p>
        <p>
          <strong>Contact.</strong> Questions about this policy or your data:
        </p>
        <address className={styles.address}>
          {site.studio}
          <br />
          {mail}
          <br />
          Indonesia
        </address>
      </Section>
    </article>
  );
}
