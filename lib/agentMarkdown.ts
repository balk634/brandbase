import fs from "fs";
import path from "path";
import {
  compare,
  faq as homeFaq,
  process as homeProcess,
  site,
  systems,
  work,
} from "@/data/site";
import { home } from "@/data/home";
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

function renderSystemPageMarkdown(page: SystemPage): string {
  const baseUrl = site.url.replace(/\/+$/, "");
  const lines: string[] = [
    `# ${page.hero.title}`,
    "",
    `> Canonical URL: ${baseUrl}${page.path}`,
    `> Summary: ${page.meta.description}`,
    "",
    page.hero.intro,
    "",
  ];

  if (page.hero.ledger?.length) {
    lines.push("## Key Facts", "");
    for (const item of page.hero.ledger) {
      lines.push(`- **${item.k}**: ${item.v}`);
    }
    lines.push("");
  }

  if (page.demo) {
    lines.push(`- **Live Demo**: [${page.demo.host}](${page.demo.href})`, "");
  }

  lines.push(`## ${page.day.title}`, "", page.day.intro, "");
  for (const moment of page.day.moments) {
    lines.push(
      `### ${moment.time}: ${moment.title}`,
      `- **Customer / Front of house (${moment.heard.by})**: "${moment.heard.text}"`,
      `- **System Record (${moment.record.kind})**: ${moment.record.row.join(" | ")}`,
      ""
    );
  }

  lines.push(`## ${page.modules.title}`, "", page.modules.intro, "");
  if (page.modules.planOptions?.length) {
    lines.push("### Plans", "");
    for (const opt of page.modules.planOptions) {
      lines.push(
        `- **${opt.label}** (${opt.billing}): ${opt.summary} (${opt.details.join("; ")})`
      );
    }
    lines.push("");
  }
  if (page.modules.platforms?.length) {
    lines.push("### Platforms", "");
    for (const plat of page.modules.platforms) {
      lines.push(
        `- **${plat.label}** (${plat.fit}): ${plat.note} (${plat.highlights.join("; ")})`
      );
    }
    lines.push("");
  }
  if (page.modules.cadence) {
    lines.push(`### ${page.modules.cadence.title}`, "");
    for (const row of page.modules.cadence.rows) {
      lines.push(`- **${row.k}**: ${row.v}`);
    }
    lines.push("");
  }

  lines.push("### Capabilities", "");
  for (const mod of page.modules.items) {
    lines.push(`- **${mod.name}**: ${mod.line} [${mod.inside.join(" · ")}]`);
  }
  lines.push("");

  lines.push(`### ${page.modules.fitted.title}`, "");
  for (const fit of page.modules.fitted.items) {
    lines.push(`- **${fit.name}**: ${fit.line}`);
  }
  lines.push("");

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

  lines.push(
    "## Contact BrandBase",
    "",
    `- Book a call: ${baseUrl}/contact`,
    `- Email: ${site.email}`,
    `- Phone: ${site.phone}`,
    `- Location: ${site.city}, India`
  );

  return lines.join("\n");
}

function renderHomeMarkdown(): string {
  const baseUrl = site.url.replace(/\/+$/, "");
  const lines: string[] = [
    `# ${site.title}`,
    "",
    `> Canonical URL: ${baseUrl}/`,
    `> Summary: ${site.description}`,
    "",
    `## ${home.hero.parts.map((p) => (typeof p === "string" ? p : p.word)).join("")}`,
    "",
    home.hero.note,
    "",
    `## ${systems.title}`,
    "",
    systems.intro,
    "",
  ];

  for (const sys of systems.items) {
    lines.push(
      `### ${sys.name}`,
      "",
      `- **For**: ${sys.forWho}`,
      `- **What it is**: ${sys.what}`,
      `- **What it fixes**: ${sys.solves}`,
      `- **Modules**: ${sys.modules.join(", ")}`,
      `- **Page**: ${baseUrl}${sys.href}`,
      ...(sys.demo ? [`- **Live Demo**: ${sys.demo}`] : []),
      ""
    );
  }

  lines.push(`## ${home.logins.title}`, "", home.logins.line, "");
  for (const fact of home.logins.facts) {
    lines.push(`- **${fact.name}**: ${fact.line}`);
  }
  lines.push("");

  lines.push(`## ${home.websites.title}`, "", home.websites.line, "");
  for (const kind of home.websites.kinds) {
    lines.push(`- **[${kind.name}](${baseUrl}${kind.href})**: ${kind.line}`);
  }
  lines.push("");

  lines.push(`## ${home.growth.title}`, "", home.growth.line, "");
  for (const way of home.growth.ways) {
    lines.push(`- **[${way.name}](${baseUrl}${way.href})**: ${way.line}`);
  }
  lines.push("");

  lines.push(`## ${home.websites.shopsTitle}`, "");
  for (const w of work) {
    lines.push(
      `- **${w.name}** (${w.sector}${w.city ? `, ${w.city}` : ""}): ${w.built.join(", ")} — ${w.url}`
    );
  }
  lines.push("");

  lines.push(
    `## ${compare.title}`,
    "",
    `| Topic | ${compare.them} | ${compare.us} |`,
    "|---|---|---|",
    ...compare.rows.map((r) => `| ${r.topic} | ${r.them} | ${r.us} |`),
    ""
  );

  lines.push(`## ${homeProcess.title}`, "");
  homeProcess.steps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.name}**: ${step.line}`);
  });
  lines.push("");

  lines.push(`## ${homeFaq.title}`, "");
  for (const item of homeFaq.items) {
    lines.push(`### ${item.q}`, "", item.a, "");
  }

  lines.push(
    "## Contact",
    "",
    `- Book a call: ${baseUrl}/contact`,
    `- Email: ${site.email}`,
    `- Phone: ${site.phone}`,
    `- WhatsApp: ${site.whatsapp}`
  );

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
  for (const s of channels.start) lines.push(`- **${s.who}**: ${s.where.join(", then ")}. ${s.why}`);
  lines.push("", `## ${design.title}`, "");
  design.steps.slice(1).forEach((s, i) => lines.push(`${i + 1}. **${s.name}**: ${s.line}`));
  lines.push("", design.close, "", `## ${tests.title}`, "", tests.intro, "");
  for (const r of tests.rules) lines.push(`- **${r.name}**: ${r.line}`);
  lines.push("", `## ${split.title}`, "", `### ${split.usTitle}`);
  for (const u of split.us) lines.push(`- ${u}`);
  lines.push("", `### ${split.youTitle}`);
  for (const y of split.you) lines.push(`- **${y.name}**: ${y.line}`);
  lines.push("", `## ${faq.title}`, "");
  for (const q of faq.items) lines.push(`### ${q.q}`, "", q.a, "");
  lines.push(
    "## Contact BrandBase",
    "",
    `- Book a call: ${baseUrl}/contact`,
    `- Email: ${site.email}`,
    `- Phone: ${site.phone}`,
    `- Location: ${site.city}, India`
  );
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
    ...workPage.backOffices.screens.map(
      (s) => `- **${s.name}**: ${s.alt} ([View](${baseUrl}${s.href}))`
    ),
    "",
    `## ${workPage.custom.title}`,
    "",
    workPage.custom.intro,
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
    `- **Online Booking**: https://booking.brandbase.in`,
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
    if ((mediaType === "text/html" || mediaType === "application/xhtml+xml") && q > htmlQuality) {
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
      return { markdown: renderSystemPageMarkdown(clinic), found: true, noIndex: false };
    case restaurant.path:
      return { markdown: renderSystemPageMarkdown(restaurant), found: true, noIndex: false };
    case customSystems.path:
      return { markdown: renderSystemPageMarkdown(customSystems), found: true, noIndex: false };
    case staticSites.path:
      return { markdown: renderSystemPageMarkdown(staticSites), found: true, noIndex: false };
    case customWeb.path:
      return { markdown: renderSystemPageMarkdown(customWeb), found: true, noIndex: false };
    case ecommerce.path:
      return { markdown: renderSystemPageMarkdown(ecommerce), found: true, noIndex: false };
    case brand.path:
      return { markdown: renderSystemPageMarkdown(brand), found: true, noIndex: false };
    case growth.path:
      return { markdown: renderGrowthMarkdown(), found: true, noIndex: false };
    case "/our-work":
      return { markdown: renderWorkMarkdown(), found: true, noIndex: false };
    case "/about":
      return { markdown: renderAboutMarkdown(), found: true, noIndex: false };
    case "/contact":
      return { markdown: renderContactMarkdown(), found: true, noIndex: false };
    case "/pitchdecks":
      return {
        markdown: [
          "# Investor Pitch Deck Design",
          "",
          `> Canonical URL: ${site.url}/pitchdecks`,
          "> Summary: Narrative-driven pitch deck design services for startups and growth companies seeking institutional capital.",
          "",
          "A curated gallery of narrative-driven presentations designed by BrandBase to communicate complex business models, secure institutional capital, and command the room.",
          "",
          "## Contact BrandBase",
          "",
          `- Book a call: ${site.url}/contact`,
          `- Email: ${site.email}`,
          `- Phone: ${site.phone}`,
          `- Location: ${site.city}, India`,
        ].join("\n"),
        found: true,
        noIndex: false,
      };
    case "/legal-notice":
      return {
        markdown: `# ${legalMeta.legalNotice.hero.title}\n\n> Canonical URL: ${site.url}/legal-notice\n\n${legalMeta.legalNotice.hero.intro}\n\n- Trade Name: BrandBase (Sole Proprietorship, India)\n- GSTIN: 10DHEPB0541R1ZN\n- Location: Mumbai, Maharashtra, India\n- Email: ${site.email}\n- Phone: ${site.phone}`,
        found: true,
        noIndex: false,
      };
    case "/privacy-policy":
      return {
        markdown: `# ${legalMeta.privacyPolicy.hero.title}\n\n> Canonical URL: ${site.url}/privacy-policy\n\n${legalMeta.privacyPolicy.hero.intro}\n\n- Standards: GDPR, CCPA, and India DPDP Act\n- Contact: ${site.email}`,
        found: true,
        noIndex: false,
      };
    case "/terms":
      return {
        markdown: `# ${legalMeta.terms.hero.title}\n\n> Canonical URL: ${site.url}/terms\n\n${legalMeta.terms.hero.intro}\n\n- Jurisdiction: Mumbai, Maharashtra, India\n- Contact: ${site.email}`,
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
    renderSystemPageMarkdown(clinic),
    renderSystemPageMarkdown(restaurant),
    renderSystemPageMarkdown(customSystems),
    renderSystemPageMarkdown(staticSites),
    renderSystemPageMarkdown(customWeb),
    renderSystemPageMarkdown(ecommerce),
    renderSystemPageMarkdown(brand),
    renderGrowthMarkdown(),
    renderWorkMarkdown(),
    renderAboutMarkdown(),
    renderContactMarkdown(),
  ];

  return [
    "# BrandBase: Full Canonical AI Context",
    "",
    `> Complete machine-readable reference for ${site.url}. Last updated: 2026-12-22.`,
    `> Concise index: ${site.url}/llms.txt`,
    "",
    "---",
    "",
    sections.join("\n\n---\n\n"),
    "",
  ].join("\n");
}
