import type * as React from "react";
import { useTranslations } from "next-intl";
import { CONTACT_EMAIL, LEGAL_ENTITY } from "@/lib/site";

type SubSection = {
  heading: string;
  body?: string[];
  bullets?: string[];
};

type Table = { head: string[]; rows: string[][] };

type Section = {
  /** Doğrudan bağlantı için (ör. /privacy#misafir) */
  id?: string;
  heading: string;
  table?: Table;
  /** İşletenin kimlik ve iletişim bilgisi */
  contact?: boolean;
  body?: string[];
  bullets?: string[];
  /** Paragraphs rendered after the bullet list (e.g. a closing clause). */
  note?: string[];
  /** Nested, un-numbered sub-headings (e.g. cookie types). */
  subsections?: SubSection[];
};

function Paragraph({ text }: { text: string }) {
  return (
    <p className="mt-3 text-[15px] leading-relaxed text-text-body">{text}</p>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((b, i) => (
        <li
          key={i}
          className="relative pl-5 text-[15px] leading-relaxed text-text-body before:absolute before:left-0 before:top-2.5 before:size-1.5 before:rounded-full before:bg-brand"
        >
          {b}
        </li>
      ))}
    </ul>
  );
}

/** Geniş ekranda tablo; telefonda her satır, başlıkları yanında bir blok. */
function LegalTable({ head, rows }: Table) {
  return (
    <div role="table" className="mt-5 border-t border-border-strong text-[14px] leading-relaxed">
      <div role="row" className="hidden gap-4 border-b border-border-strong py-2.5 font-semibold text-text-strong sm:grid" style={{ gridTemplateColumns: `repeat(${head.length}, minmax(0, 1fr))` }}>
        {head.map((h) => <div role="columnheader" key={h}>{h}</div>)}
      </div>
      {rows.map((row) => (
        <div role="row" key={row[0]} className="grid gap-x-4 gap-y-1 border-b border-border-subtle py-3 sm:[grid-template-columns:var(--cols)]" style={{ "--cols": `repeat(${head.length}, minmax(0, 1fr))` } as React.CSSProperties}>
          {row.map((cell, i) => (
            <div role="cell" key={i} className={i === 0 ? "font-medium break-words text-text-strong" : "break-words text-text-body"}>
              {i > 0 ? <span className="text-text-dim sm:hidden">{head[i]}: </span> : null}
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function ContactBlock() {
  const t = useTranslations("legal.identity");
  const rows = [
    ["operator", LEGAL_ENTITY.operator],
    ["address", LEGAL_ENTITY.address],
    ["phone", LEGAL_ENTITY.phone],
    ["email", CONTACT_EMAIL],
    ["kep", LEGAL_ENTITY.kep],
    ["tax", LEGAL_ENTITY.tax],
    ["web", "stayline.net"],
  ].filter(([, value]) => value);
  return (
    <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[15px] leading-relaxed">
      {rows.map(([key, value]) => (
        <div key={key} className="contents">
          <dt className="text-text-dim">{t(key)}</dt>
          <dd className="text-text-body">
            {key === "email" ? <a href={`mailto:${value}`} className="text-brand underline underline-offset-2">{value}</a> : value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Renders a legal document from a translation namespace exposing:
 *   { title, lastUpdated, intro: string[], sections: Section[] }
 * Each Section renders, in order: body paragraphs, a bullet list, a trailing
 * note, and nested sub-headings.
 */
export function LegalContent({ namespace }: { namespace: string }) {
  const t = useTranslations(namespace);
  const intro = t.raw("intro") as string[];
  const sections = t.raw("sections") as Section[];

  return (
    <article className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight text-text-strong sm:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-3 text-sm text-text-dim">{t("lastUpdated")}</p>

      {intro.length > 0 && (
        <div className="mt-8 space-y-4">
          {intro.map((p, i) => (
            <p key={i} className="text-[15px] leading-relaxed text-text-body">
              {p}
            </p>
          ))}
        </div>
      )}

      <div className="mt-10 space-y-10">
        {sections.map((section, i) => (
          <section key={i} id={section.id} className="scroll-mt-24">
            <h2 className="text-xl font-semibold text-text-strong">
              {section.heading}
            </h2>

            {section.body?.map((p, j) => <Paragraph key={j} text={p} />)}

            {section.bullets && <BulletList items={section.bullets} />}

            {section.table && <LegalTable {...section.table} />}
            {section.contact && <ContactBlock />}

            {section.note?.map((p, j) => <Paragraph key={j} text={p} />)}

            {section.subsections?.map((sub, j) => (
              <div key={j} className="mt-6">
                <h3 className="text-base font-semibold text-text-strong">
                  {sub.heading}
                </h3>
                {sub.body?.map((p, k) => <Paragraph key={k} text={p} />)}
                {sub.bullets && <BulletList items={sub.bullets} />}
              </div>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
