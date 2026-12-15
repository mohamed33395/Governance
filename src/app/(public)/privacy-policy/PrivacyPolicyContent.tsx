"use client";

import { useEffect } from "react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { Container, PageHero } from "@/components/public/Section";

interface SectionDef {
  id: string;
  title: string;
  paras?: string[];
  list?: string[];
  tail?: string[];
}

const SECTIONS: SectionDef[] = [
  { id: "introduction", title: "privacyS1Title", paras: ["privacyS1P1", "privacyS1P2"] },
  {
    id: "information-we-collect",
    title: "privacyS2Title",
    paras: ["privacyS2P1"],
    list: [
      "privacyS2Li1",
      "privacyS2Li2",
      "privacyS2Li3",
      "privacyS2Li4",
      "privacyS2Li5",
      "privacyS2Li6",
      "privacyS2Li7",
    ],
  },
  {
    id: "how-we-use",
    title: "privacyS3Title",
    paras: ["privacyS3P1"],
    list: [
      "privacyS3Li1",
      "privacyS3Li2",
      "privacyS3Li3",
      "privacyS3Li4",
      "privacyS3Li5",
      "privacyS3Li6",
      "privacyS3Li7",
    ],
    tail: ["privacyS3P2"],
  },
  {
    id: "sharing",
    title: "privacyS4Title",
    paras: ["privacyS4P1"],
    list: ["privacyS4Li1", "privacyS4Li2", "privacyS4Li3", "privacyS4Li4"],
    tail: ["privacyS4P2"],
  },
  { id: "storage-security", title: "privacyS5Title", paras: ["privacyS5P1"] },
  { id: "cookies", title: "privacyS6Title", paras: ["privacyS6P1"] },
  { id: "third-party", title: "privacyS7Title", paras: ["privacyS7P1"] },
  { id: "retention", title: "privacyS8Title", paras: ["privacyS8P1"] },
  {
    id: "your-rights",
    title: "privacyS9Title",
    paras: ["privacyS9P1"],
    list: ["privacyS9Li1", "privacyS9Li2", "privacyS9Li3", "privacyS9Li4"],
    tail: ["privacyS9P2"],
  },
  { id: "children", title: "privacyS10Title", paras: ["privacyS10P1"] },
  { id: "changes", title: "privacyS11Title", paras: ["privacyS11P1"] },
  {
    id: "contact",
    title: "privacyS12Title",
    paras: ["privacyS12P1"],
    list: ["privacyS12Li1", "privacyS12Li2"],
  },
];

export function PrivacyPolicyContent() {
  const { t } = useI18n();

  useEffect(() => {
    document.title = `${t("privacyPolicy")} — ${t("brandName")}`;
  }, [t]);

  return (
    <main>
      <PageHero eyebrow={t("privacyEyebrow")} title={t("privacyPolicy")} lead={t("privacyUpdated")} />

      <section className="py-14 md:py-20">
        <Container>
          <div className="gap-10 lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
            <aside className="mb-8 lg:mb-0">
              <nav
                aria-label={t("privacyToc")}
                className="rounded-2xl border border-border bg-surface p-5 lg:sticky lg:top-24"
              >
                <h2 className="mb-3 text-sm font-semibold text-text">{t("privacyToc")}</h2>
                <ol className="space-y-2">
                  {SECTIONS.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="inline-flex items-baseline gap-2 text-sm text-muted transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:hover:text-accent-soft"
                      >
                        <span className="font-semibold text-primary/70 dark:text-accent-soft/70">
                          {i + 1}.
                        </span>
                        {t(s.title)}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <article className="min-w-0">
              {SECTIONS.map((s, i) => (
                <section
                  key={s.id}
                  id={s.id}
                  className="mb-10 scroll-mt-28 border-b border-border pb-10 last:mb-0 last:border-b-0 last:pb-0"
                >
                  <h2 className="text-xl font-bold text-text md:text-2xl">
                    <span className="text-primary dark:text-accent-soft">{i + 1}.</span> {t(s.title)}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {s.paras?.map((k) => (
                      <p key={k} className="leading-8 text-muted text-pretty">
                        {t(k)}
                      </p>
                    ))}
                    {s.list && (
                      <ul className="list-disc space-y-2.5 ps-6 marker:text-primary dark:marker:text-accent-soft">
                        {s.list.map((k) => (
                          <li key={k} className="ps-1 leading-8 text-muted">
                            {t(k)}
                          </li>
                        ))}
                      </ul>
                    )}
                    {s.tail?.map((k) => (
                      <p key={k} className="leading-8 text-muted text-pretty">
                        {t(k)}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </article>
          </div>
        </Container>
      </section>
    </main>
  );
}
