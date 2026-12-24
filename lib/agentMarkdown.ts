import fs from "fs";
import path from "path";
import {
  faq as homeFaq,
  process as homeProcess,
  site,
  systems,
  work,
} from "@/data/site";
import { home } from "@/data/home";
import { medbase } from "@/data/medbase";
import { foodbase } from "@/data/foodbase";
import { custom } from "@/data/custom";
import { customPage, staticPage, storePage } from "@/data/websites";
import { brandPage } from "@/data/brand";
import { growth } from "@/data/growth";
import {
  aboutPage,
  brand,
  clinic,
  contactPage,
  customSystems,
  customWeb,
  ecommerce,
  legalMeta,
  pricingPage,
  restaurant,
  staticSites,
  workPage,
  type SystemPage,
} from "@/data/pages";

function contactBlock(baseUrl: string): string[] {
  return [
    "## Contact BrandBase",
    "",
    `- **Book a 15-minute call or send a message**: ${baseUrl}/contact`,
    `- **Email**: ${site.email}`,
    `- **Phone**: ${site.phone}`,
    `- **WhatsApp**: ${site.whatsapp}`,
    `- **Location**: ${site.city}, Maharashtra, India`,
  ];
}

function appendFitStepsFaq(lines: string[], page: SystemPage, baseUrl: string) {
  lines.push(`## ${page.fit.title}`, "");
  lines.push(`### ${page.fit.yesTitle}`);
  for (const y of page.fit.yes) lines.push(`- ${y}`);
  lines.push("", `### ${page.fit.noTitle}`);
  for (const n of page.fit.no) lines.push(`- ${n}`);
  lines.push("");

  lines.push(`## ${page.steps.title}`, "");
  for (const fact of page.steps.facts) {
    lines.push(`- **${fact.k}**: ${fact.v}`);
  }
  lines.push("");
  page.steps.items.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.name}**: ${step.line}`);
  });
  lines.push("");

  lines.push(`## ${page.faq.title}`, "");
  for (const q of page.faq.items) {
    lines.push(`### ${q.q}`, "", q.a, "");
  }

  lines.push(...contactBlock(baseUrl));
}

function renderHomeMarkdown(): string {
  const baseUrl = site.url.replace(/\/+$/, "");
  const heroLine = home.hero.parts
    .map((p) => (typeof p === "string" ? p : p.word))
    .join("");

  const lines: string[] = [
    `# ${site.title}`,
    "",
    `> Canonical URL: ${baseUrl}/`,
    `> Summary: ${site.description}`,
    "",
    `## ${heroLine}`,
    "",
    home.hero.note,
    "",
    "## Key Facts",
    "",
    "- **Studio location**: Mumbai, Maharashtra, India (serving India and worldwide)",
    "- **Core products**: MedBase (clinics), Foodbase (restaurants and cafés), Custom systems (any business workflow)",
    "- **Websites & Growth**: Premium static websites, Custom Next.js web design, eCommerce stores, Social media management, Brand management",
    "- **Pricing model**: Flat hosting with zero per-seat login fees; custom systems start at ₹15,000",
    "- **Ownership**: On custom builds, clients own the code, domain and database records from day one",
    "",
    "## Systems",
    "",
    `### ${home.clinics.name} — ${home.clinics.title}`,
    "",
    home.clinics.line,
    `- **Page**: ${baseUrl}/medbase`,
    `- **Live demo**: ${home.clinics.demo.href}`,
    `- **Setup range**: ${medbase.start.price}`,
    "",
    `### ${home.restaurants.name} — ${home.restaurants.title}`,
    "",
    home.restaurants.line,
    `- **Page**: ${baseUrl}/foodbase`,
    `- **Live demo**: ${home.restaurants.demo.href}`,
    `- **Setup range**: ${foodbase.start.price}`,
    "",
    `### ${home.office.name} — ${home.office.title}`,
    "",
    home.office.line,
    `- **Page**: ${baseUrl}/custom-systems`,
    `- **Starting price**: ${custom.start.price}`,
    "",
    "Example businesses custom systems are built for:",
    "",
    ...home.office.kinds.map(
      (k) => `- **${k.name}**: ${k.holds.map(([what]) => what).join("; ")}`
    ),
    "",
    `## ${home.logins.title}`,
    "",
    home.logins.line,
    "",
    ...home.logins.facts.map((f) => `- **${f.name}**: ${f.line}`),
    "",
    `## ${home.websites.title}`,
    "",
    home.websites.line,
    "",
    ...home.websites.kinds.map(
      (k) => `- **[${k.name}](${baseUrl}${k.href})**: ${k.line}`
    ),
    "",
    `### ${home.websites.shopsTitle}`,
    "",
    ...work.map(
      (w) =>
        `- **${w.name}** (${w.sector}${w.city ? `, ${w.city}` : ""}): ${w.built.join(", ")} — ${w.url}`
    ),
    "",
    `## ${home.growth.title}`,
    "",
    home.growth.line,
    "",
    ...home.growth.ways.map(
      (way) => `- **[${way.name}](${baseUrl}${way.href})**: ${way.line}`
    ),
    "",
    `## ${homeProcess.title}`,
    "",
    ...homeProcess.steps.map(
      (step, idx) => `${idx + 1}. **${step.name}**: ${step.line}`
    ),
    "",
    `## ${homeFaq.title}`,
    "",
    ...homeFaq.items.flatMap((item) => [`### ${item.q}`, "", item.a, ""]),
    ...contactBlock(baseUrl),
  ];

  return lines.join("\n");
}

function renderMedbaseMarkdown(): string {
  const baseUrl = site.url.replace(/\/+$/, "");
  const lines: string[] = [
    `# ${clinic.meta.title}`,
    "",
    `> Canonical URL: ${baseUrl}${clinic.path}`,
    `> Summary: ${clinic.meta.description}`,
    "",
    medbase.hero.intro,
    "",
    "## Key Facts",
    "",
    `- **Setup fee**: ${medbase.start.price}`,
    `- **Ongoing fees**: Flat monthly hosting and WhatsApp messages; no per-doctor or per-login fee`,
    `- **Build time**: 14 to 28 days`,
    `- **Specialities**: General, skin, hair and dental clinics`,
    `- **Patient portal languages**: English, Hindi, Marathi (no password required)`,
    `- **Live demo**: [${clinic.demo!.host}](${clinic.demo!.href})`,
    "",
    `## ${medbase.booking.title}`,
    "",
    medbase.booking.intro,
    "",
    `## ${medbase.desk.title}`,
    "",
    medbase.desk.intro,
    "",
    `### ${medbase.desk.stock.title}`,
    "",
    medbase.desk.stock.text,
    "",
    `## ${medbase.home.title}`,
    "",
    medbase.home.intro,
    "",
    `## ${medbase.kinds.title}`,
    "",
    ...medbase.kinds.items.map((k) => `- **${k.name}**: ${k.line}`),
    "",
    `## ${medbase.rest.title}`,
    "",
    ...medbase.rest.items.map((r) => `- **${r.name}**: ${r.line}`),
    "",
    `## ${clinic.modules.title}`,
    "",
    clinic.modules.intro,
    "",
    ...clinic.modules.items.map(
      (m) => `- **${m.name}**: ${m.line} [${m.inside.join(" · ")}]`
    ),
    "",
  ];

  appendFitStepsFaq(lines, clinic, baseUrl);
  return lines.join("\n");
}

function renderFoodbaseMarkdown(): string {
  const baseUrl = site.url.replace(/\/+$/, "");
  const lines: string[] = [
    `# ${restaurant.meta.title}`,
    "",
    `> Canonical URL: ${baseUrl}${restaurant.path}`,
    `> Summary: ${restaurant.meta.description}`,
    "",
    foodbase.hero.intro,
    "",
    "## Key Facts",
    "",
    `- **Setup fee**: ${foodbase.start.price}`,
    `- **Online order commission**: None (0%)`,
    `- **Build time**: 14 to 28 days`,
    `- **Hardware needed**: Any tablet, laptop or phone`,
    `- **Owner alerts**: Real-time Telegram notifications for every booking and order`,
    `- **Live demo**: [${restaurant.demo!.host}](${restaurant.demo!.href})`,
    "",
    `## ${foodbase.room.title}`,
    "",
    foodbase.room.intro,
    "",
    `## ${foodbase.order.title}`,
    "",
    foodbase.order.intro,
    "",
    `## ${foodbase.soldOut.title}`,
    "",
    foodbase.soldOut.intro,
    "",
    `## ${foodbase.delivery.title}`,
    "",
    foodbase.delivery.intro,
    "",
    ...foodbase.delivery.facts.map((f) => `- **${f.name}**: ${f.line}`),
    "",
    `## ${foodbase.owner.title}`,
    "",
    foodbase.owner.intro,
    "",
    ...foodbase.owner.rest.map((r) => `- **${r.name}**: ${r.line}`),
    "",
    "## Who Uses Foodbase",
    "",
    ...foodbase.kinds.lines.map((k) => `- **${k.lead}**: ${k.rest}`),
    "",
    `## ${restaurant.modules.title}`,
    "",
    restaurant.modules.intro,
    "",
    ...restaurant.modules.items.map(
      (m) => `- **${m.name}**: ${m.line} [${m.inside.join(" · ")}]`
    ),
    "",
  ];

  appendFitStepsFaq(lines, restaurant, baseUrl);
  return lines.join("\n");
}

function renderCustomMarkdown(): string {
  const baseUrl = site.url.replace(/\/+$/, "");
  const lines: string[] = [
    `# ${customSystems.meta.title}`,
    "",
    `> Canonical URL: ${baseUrl}${customSystems.path}`,
    `> Summary: ${customSystems.meta.description}`,
    "",
    custom.hero.intro,
    "",
    "## Key Facts",
    "",
    `- **Starting price**: ${custom.start.price} (fixed price agreed before work starts)`,
    `- **Per-user fees**: None (hosting and support are a separate monthly fee)`,
    `- **Ownership**: Code and data belong to the client from day one`,
    `- **Revisions**: Two rounds of changes included after handover`,
    "",
    `## ${custom.build.title}`,
    "",
    ...custom.build.kinds.map(
      (k) => `- **${k.name}** (replaces ${k.was}): ${k.line}`
    ),
    "",
    `## ${custom.parts.title}`,
    "",
    ...custom.parts.items.map((p) => `- **${p.name}**: ${p.line}`),
    "",
    `## ${custom.examples.title}`,
    "",
    custom.examples.intro,
    "",
    ...custom.examples.items.map((x) => `- **${x.name}**: ${x.line}`),
    "",
    `## ${customSystems.modules.title}`,
    "",
    customSystems.modules.intro,
    "",
    ...customSystems.modules.items.map(
      (m) => `- **${m.name}**: ${m.line} [${m.inside.join(" · ")}]`
    ),
    "",
  ];

  appendFitStepsFaq(lines, customSystems, baseUrl);
  return lines.join("\n");
}

function renderStaticWebMarkdown(): string {
  const baseUrl = site.url.replace(/\/+$/, "");
  const lines: string[] = [
    `# ${staticSites.meta.title}`,
    "",
    `> Canonical URL: ${baseUrl}${staticSites.path}`,
    `> Summary: ${staticSites.meta.description}`,
    "",
    staticPage.hero.intro,
    "",
    "## Key Facts",
    "",
    ...staticPage.hero.facts.map((f) => `- **${f.big}**: ${f.line}`),
    "",
    `## ${staticPage.changes.title}`,
    "",
    staticPage.changes.intro,
    "",
    "## Plans",
    "",
    ...(staticSites.modules.planOptions ?? []).map(
      (opt) =>
        `- **${opt.label}** (${opt.billing}): ${opt.summary} (${opt.details.join("; ")})`
    ),
    "",
    `## ${staticPage.inside.title}`,
    "",
    ...staticSites.modules.items.map(
      (m) => `- **${m.name}**: ${m.line} [${m.inside.join(" · ")}]`
    ),
    "",
    `## Live Example`,
    "",
    `- **${staticPage.real.name}**: ${staticPage.real.line}`,
    "",
  ];

  appendFitStepsFaq(lines, staticSites, baseUrl);
  return lines.join("\n");
}

function renderCustomWebMarkdown(): string {
  const baseUrl = site.url.replace(/\/+$/, "");
  const lines: string[] = [
    `# ${customWeb.meta.title}`,
    "",
    `> Canonical URL: ${baseUrl}${customWeb.path}`,
    `> Summary: ${customWeb.meta.description}`,
    "",
    customPage.hero.intro,
    "",
    "## Key Facts",
    "",
    ...customWeb.steps.facts.map((f) => `- **${f.k}**: ${f.v}`),
    "",
    `## ${customPage.people.title}`,
    "",
    `- **${customPage.people.guest.name}**: ${customPage.people.guest.line}`,
    `- **${customPage.people.staff.name}**: ${customPage.people.staff.line}`,
    `- **${customPage.people.back.name}**: ${customPage.people.back.line}`,
    "",
    `## ${customPage.keys.title}`,
    "",
    customPage.keys.intro,
    "",
    `## Live Examples`,
    "",
    ...customPage.real.items.map((r) => `- **${r.work}**: ${r.line}`),
    "",
    `## ${customPage.inside.title}`,
    "",
    ...customWeb.modules.items.map(
      (m) => `- **${m.name}**: ${m.line} [${m.inside.join(" · ")}]`
    ),
    "",
  ];

  appendFitStepsFaq(lines, customWeb, baseUrl);
  return lines.join("\n");
}

function renderEcommerceMarkdown(): string {
  const baseUrl = site.url.replace(/\/+$/, "");
  const lines: string[] = [
    `# ${ecommerce.meta.title}`,
    "",
    `> Canonical URL: ${baseUrl}${ecommerce.path}`,
    `> Summary: ${ecommerce.meta.description}`,
    "",
    storePage.hero.intro,
    "",
    "## Key Facts",
    "",
    ...ecommerce.steps.facts.map((f) => `- **${f.k}**: ${f.v}`),
    "",
    `## ${storePage.checkout.title}`,
    "",
    ...storePage.checkout.pairs.map((p) => `- Instead of "${p.bad}": ${p.good}`),
    "",
    `## ${storePage.stock.title}`,
    "",
    storePage.stock.intro,
    "",
    "## Platforms",
    "",
    ...(ecommerce.modules.platforms ?? []).map(
      (plat) =>
        `- **${plat.label}** (${plat.fit}): ${plat.note} (${plat.highlights.join("; ")})`
    ),
    "",
    `## ${storePage.inside.title}`,
    "",
    ...ecommerce.modules.items.map(
      (m) => `- **${m.name}**: ${m.line} [${m.inside.join(" · ")}]`
    ),
    "",
    "## Live Example",
    "",
    `- **${storePage.real.work}**: ${storePage.real.line}`,
    "",
  ];

  appendFitStepsFaq(lines, ecommerce, baseUrl);
  return lines.join("\n");
}

function renderBrandMarkdown(): string {
  const baseUrl = site.url.replace(/\/+$/, "");
  const lines: string[] = [
    `# ${brand.meta.title}`,
    "",
    `> Canonical URL: ${baseUrl}${brand.path}`,
    `> Summary: ${brand.meta.description}`,
    "",
    brand.hero.intro,
    "",
    "## Key Facts",
    "",
    ...(brand.hero.ledger ?? []).map((item) => `- **${item.k}**: ${item.v}`),
    "",
    `## ${brandPage.reel.title}`,
    "",
    brandPage.reel.line,
    "",
    `## ${brandPage.gets.title}`,
    "",
    ...brandPage.gets.items.map(([name, line]) => `- **${name}**: ${line}`),
    "",
    "## Monthly Rhythm",
    "",
    ...brandPage.months.flatMap((m) => [
      `### ${m.name}`,
      "",
      ...m.steps.map(([name, line], i) => `${i + 1}. **${name}**: ${line}`),
      "",
    ]),
  ];

  appendFitStepsFaq(lines, brand, baseUrl);
  return lines.join("\n");
}

function renderGrowthMarkdown(): string {
  const baseUrl = site.url.replace(/\/+$/, "");
  const { hero: top, channels, design, tests, split, faq } = growth;
  const lines: string[] = [
    `# ${top.title.join(" ")}`,
    "",
    `> Canonical URL: ${baseUrl}${growth.path}`,
    `> Summary: ${growth.meta.description}`,
    "",
    top.intro,
    "",
    `## ${channels.title}`,
    "",
    channels.intro,
    "",
  ];
  for (const c of channels.items) {
    lines.push(
      `### ${c.name}`,
      "",
      c.job,
      "",
      `- **${channels.makeLabel}**: ${c.make}`,
      `- **${channels.watchLabel}**: ${c.watch}`,
      ""
    );
  }
  lines.push(`### ${channels.startTitle}`, "", channels.startIntro, "");
  for (const s of channels.start) {
    lines.push(`- **${s.who}**: ${s.where.join(", then ")}. ${s.why}`);
  }
  lines.push("", `## ${design.title}`, "");
  design.steps
    .slice(1)
    .forEach((s, i) => lines.push(`${i + 1}. **${s.name}**: ${s.line}`));
  lines.push("", design.close, "", `## ${tests.title}`, "", tests.intro, "");
  for (const r of tests.rules) lines.push(`- **${r.name}**: ${r.line}`);
  lines.push("", `## ${split.title}`, "", `### ${split.usTitle}`);
  for (const u of split.us) lines.push(`- ${u}`);
  lines.push("", `### ${split.youTitle}`);
  for (const y of split.you) lines.push(`- **${y.name}**: ${y.line}`);
  lines.push("", `## ${faq.title}`, "");
  for (const q of faq.items) lines.push(`### ${q.q}`, "", q.a, "");
  lines.push(...contactBlock(baseUrl));
  return lines.join("\n");
}

function renderWorkMarkdown(): string {
  const baseUrl = site.url.replace(/\/+$/, "");
  const lines: string[] = [
    `# ${workPage.hero.title}`,
    "",
    `> Canonical URL: ${baseUrl}/our-work`,
    `> Summary: ${workPage.meta.description}`,
    "",
    workPage.hero.intro,
    "",
    "## Live Client Shopfronts",
    "",
    ...work.map(
      (w) =>
        `- **${w.name}** (${w.kind} · ${w.sector}${w.city ? `, ${w.city}` : ""}): ${w.built.join(", ")} — ${w.url}`
    ),
    "",
    `## ${workPage.backOffices.title}`,
    "",
    workPage.backOffices.intro,
    "",
    ...systems.items.map(
      (s) =>
        `- **${s.name}**: ${s.what} ([View](${baseUrl}${s.href})${s.demo ? ` · [Live demo](${s.demo})` : ""})`
    ),
    "",
    `## ${workPage.custom.title}`,
    "",
    workPage.custom.intro,
    "",
    ...contactBlock(baseUrl),
  ];
  return lines.join("\n");
}

function renderAboutMarkdown(): string {
  const baseUrl = site.url.replace(/\/+$/, "");
  const lines: string[] = [
    `# ${aboutPage.hero.title}`,
    "",
    `> Canonical URL: ${baseUrl}/about`,
    `> Summary: ${aboutPage.meta.description}`,
    "",
    aboutPage.hero.intro,
    "",
    `## ${aboutPage.story.title}`,
    "",
    `**${aboutPage.story.lead}**`,
    "",
    ...aboutPage.story.body.map((p) => `${p}\n`),
    `## ${aboutPage.rules.title}`,
    "",
    ...aboutPage.rules.items.map((r, i) => `${i + 1}. **${r.rule}** — ${r.why}`),
    "",
    `## ${aboutPage.stack.title}`,
    "",
    aboutPage.stack.intro,
    "",
    ...aboutPage.stack.rows.map((r) => `- **${r.k}**: ${r.v}`),
    "",
    ...contactBlock(baseUrl),
  ];
  return lines.join("\n");
}

function renderContactMarkdown(): string {
  const baseUrl = site.url.replace(/\/+$/, "");
  const lines: string[] = [
    `# ${contactPage.hero.title}`,
    "",
    `> Canonical URL: ${baseUrl}/contact`,
    `> Summary: ${contactPage.meta.description}`,
    "",
    contactPage.hero.intro,
    "",
    `## ${contactPage.direct.title}`,
    "",
    ...contactPage.direct.items.map((d) => `- **${d.k}**: ${d.v}`),
    `- **WhatsApp**: ${site.whatsapp}`,
    `- **Contact form**: ${baseUrl}/contact`,
    "",
    "## What You Can Enquire About",
    "",
    ...contactPage.form.kinds.map((k) => `- ${k.value}`),
  ];
  return lines.join("\n");
}

export type MarkdownResolution = {
  markdown: string;
  found: boolean;
  noIndex: boolean;
};

/**
 * Returns true only when the Accept header explicitly prefers text/markdown
 * over text/html, so broad crawler Accept headers always receive canonical HTML.
 */
export function prefersMarkdown(acceptHeader: string): boolean {
  if (!acceptHeader) return false;
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes("text/markdown")) return false;

  let mdQuality = 0;
  let htmlQuality = 0;

  for (const part of lower.split(",")) {
    const segments = part.split(";").map((s) => s.trim());
    const mediaType = segments[0];
    let q = 1;
    for (const param of segments.slice(1)) {
      if (param.startsWith("q=")) {
        const parsed = Number.parseFloat(param.slice(2));
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    if (mediaType === "text/markdown" && q > mdQuality) mdQuality = q;
    if (
      (mediaType === "text/html" || mediaType === "application/xhtml+xml") &&
      q > htmlQuality
    ) {
      htmlQuality = q;
    }
  }

  return mdQuality > 0 && mdQuality > htmlQuality;
}

export function resolveRouteMarkdown(rawPath: string): MarkdownResolution {
  const targetPath = rawPath.toLowerCase().replace(/\/+$/, "") || "/";

  switch (targetPath) {
    case "/":
      return { markdown: renderHomeMarkdown(), found: true, noIndex: false };
    case clinic.path:
      return { markdown: renderMedbaseMarkdown(), found: true, noIndex: false };
    case restaurant.path:
      return { markdown: renderFoodbaseMarkdown(), found: true, noIndex: false };
    case customSystems.path:
      return { markdown: renderCustomMarkdown(), found: true, noIndex: false };
    case staticSites.path:
      return { markdown: renderStaticWebMarkdown(), found: true, noIndex: false };
    case customWeb.path:
      return { markdown: renderCustomWebMarkdown(), found: true, noIndex: false };
    case ecommerce.path:
      return { markdown: renderEcommerceMarkdown(), found: true, noIndex: false };
    case brand.path:
      return { markdown: renderBrandMarkdown(), found: true, noIndex: false };
    case growth.path:
      return { markdown: renderGrowthMarkdown(), found: true, noIndex: false };
    case "/our-work":
      return { markdown: renderWorkMarkdown(), found: true, noIndex: false };
    case "/about":
      return { markdown: renderAboutMarkdown(), found: true, noIndex: false };
    case "/contact":
      return { markdown: renderContactMarkdown(), found: true, noIndex: false };
    case "/legal-notice":
      return {
        markdown: `# ${legalMeta.legalNotice.hero.title}\n\n> Canonical URL: ${site.url}/legal-notice\n\n${legalMeta.legalNotice.hero.intro}\n\n- Trade Name: BrandBase (Sole Proprietorship, India)\n- GSTIN: 10DHEPB0541R1ZN\n- Location: Mumbai, Maharashtra, India\n- Email: ${site.email}\n- Phone: ${site.phone}`,
        found: true,
        noIndex: false,
      };
    case "/privacy-policy":
      return {
        markdown: `# ${legalMeta.privacyPolicy.hero.title}\n\n> Canonical URL: ${site.url}/privacy-policy\n\n${legalMeta.privacyPolicy.hero.intro}\n\n- Standards: GDPR, CCPA, and India DPDP Act\n- Last updated: 6 December 2026\n- Contact: ${site.email}`,
        found: true,
        noIndex: false,
      };
    case "/terms":
      return {
        markdown: `# ${legalMeta.terms.hero.title}\n\n> Canonical URL: ${site.url}/terms\n\n${legalMeta.terms.hero.intro}\n\n- Custom builds: Client owns code, assets and domain from day one\n- Pay monthly plans: BrandBase runs code and hosting; client owns brand assets\n- Last updated: 23 December 2026\n- Jurisdiction: Mumbai, Maharashtra, India\n- Contact: ${site.email}`,
        found: true,
        noIndex: false,
      };
    case "/pricing": {
      const pricingPath = path.join(process.cwd(), "public", "pricing.md");
      if (fs.existsSync(pricingPath)) {
        return {
          markdown: fs.readFileSync(pricingPath, "utf8"),
          found: true,
          noIndex: true,
        };
      }
      return {
        markdown: `# ${pricingPage.hero.title}\n\n${pricingPage.hero.intro}`,
        found: true,
        noIndex: true,
      };
    }
    case "/calc":
      return {
        markdown: `# MedBase Quote Calculator\n\nInteractive pricing calculator (${site.url}/calc).`,
        found: true,
        noIndex: true,
      };
    default: {
      const llmsPath = path.join(process.cwd(), "public", "llms.txt");
      const fallback = fs.existsSync(llmsPath)
        ? fs.readFileSync(llmsPath, "utf8")
        : `# BrandBase\n\nWebsite: ${site.url}\nContact: ${site.email}`;
      return {
        markdown: `# Page Not Found (${targetPath})\n\nThe requested route does not exist on ${site.url}. Below is the canonical BrandBase index.\n\n---\n\n${fallback}`,
        found: false,
        noIndex: true,
      };
    }
  }
}

export function buildFullLlmsCompendium(): string {
  const sections = [
    renderHomeMarkdown(),
    renderMedbaseMarkdown(),
    renderFoodbaseMarkdown(),
    renderCustomMarkdown(),
    renderStaticWebMarkdown(),
    renderCustomWebMarkdown(),
    renderEcommerceMarkdown(),
    renderGrowthMarkdown(),
    renderBrandMarkdown(),
    renderWorkMarkdown(),
    renderAboutMarkdown(),
    renderContactMarkdown(),
  ];

  return [
    "# BrandBase: Full Canonical AI Context",
    "",
    `> Complete machine-readable reference for ${site.url}, generated from the same data as the live site. Last updated: 2026-12-24.`,
    `> Concise index: ${site.url}/llms.txt`,
    "",
    "---",
    "",
    sections.join("\n\n---\n\n"),
    "",
  ].join("\n");
}
