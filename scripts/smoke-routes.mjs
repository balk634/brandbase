import {
  getAvailablePort,
  startNextServer,
  stopProcess,
  waitForServer,
} from "./_nextServer.mjs";

const PORT = process.env.SMOKE_PORT
  ? Number(process.env.SMOKE_PORT)
  : await getAvailablePort();
const BASE_URL = `http://127.0.0.1:${PORT}`;

async function assertResponse(pathname, expectedStatus, requiredText, options = {}) {
  const response = await fetch(`${BASE_URL}${pathname}`, {
    redirect: "manual",
    headers: options.headers,
  });

  if (response.status !== expectedStatus) {
    throw new Error(`${pathname} expected ${expectedStatus}, got ${response.status}`);
  }

  if (options.requiredHeader) {
    for (const [key, expected] of Object.entries(options.requiredHeader)) {
      const actual = response.headers.get(key) || "";
      if (!actual.toLowerCase().includes(expected.toLowerCase())) {
        throw new Error(`${pathname} header ${key} expected "${expected}", got "${actual}"`);
      }
    }
  }

  const body = await response.text();
  if (requiredText && !body.includes(requiredText)) {
    throw new Error(`${pathname} missing expected marker: ${requiredText}`);
  }
  if (options.forbiddenText && body.includes(options.forbiddenText)) {
    throw new Error(`${pathname} must not contain: ${options.forbiddenText}`);
  }

  console.log(`Smoke OK ${pathname} -> ${response.status}`);
}

let server;

try {
  server = startNextServer(PORT);
  await waitForServer(`${BASE_URL}/`);

  await assertResponse("/", 200, "BrandBase", {
    requiredHeader: { "content-type": "text/html", vary: "Accept" },
  });
  await assertResponse("/", 200, "BrandBase", {
    headers: { Accept: "text/html, text/markdown;q=0.1" },
    requiredHeader: { "content-type": "text/html" },
  });
  await assertResponse("/medbase", 200, "MedBase");
  await assertResponse("/foodbase", 200, "Foodbase");
  await assertResponse("/custom-systems", 200, "recruiting desk");
  await assertResponse("/growth", 200, "Every channel gets its own plan.");
  await assertResponse("/our-work", 200, "Lumen Clinic");
  await assertResponse("/about", 200, "BrandBase");
  await assertResponse("/contact", 200, "Contact");
  await assertResponse("/pricing", 200, "noindex", {
    requiredHeader: { "x-robots-tag": "noindex" },
  });
  await assertResponse("/calc", 200, "noindex", {
    requiredHeader: { "x-robots-tag": "noindex" },
  });
  await assertResponse("/pricing.md", 200, "BrandBase Pricing", {
    requiredHeader: { "x-robots-tag": "noindex" },
  });
  await assertResponse("/llms.txt", 200, "medbase.brandbase.in", {
    requiredHeader: { "x-robots-tag": "noindex" },
  });
  await assertResponse("/llms-full.txt", 200, "A recruiting desk", {
    requiredHeader: { "x-robots-tag": "noindex" },
  });
  await assertResponse("/api/agent-markdown?path=%2Fmedbase", 200, "medbase.brandbase.in", {
    requiredHeader: { "content-type": "text/markdown", "x-robots-tag": "noindex, nofollow" },
  });
  await assertResponse("/api/agent-markdown?path=%2Fcustom-systems", 200, "A deal tracker", {
    requiredHeader: { "content-type": "text/markdown", "x-robots-tag": "noindex, nofollow" },
  });
  await assertResponse("/sitemap.xml", 200, "https://brandbase.in/medbase");
  await assertResponse("/robots.txt", 200, "Disallow: /pricing", {
    forbiddenText: "Content-Signal:",
  });
  await assertResponse("/robots.txt", 200, "Disallow: /calc");
  await assertResponse("/robots.txt", 200, "User-agent: CCBot");

  async function assertRedirect(from, expectedTarget) {
    const res = await fetch(`${BASE_URL}${from}`, { redirect: "manual" });
    if (res.status !== 308 && res.status !== 307 && res.status !== 301) {
      throw new Error(`${from} expected redirect, got ${res.status}`);
    }
    const location = res.headers.get("location") || "";
    const matched = expectedTarget === "/"
      ? location === "/" || location.endsWith("/")
      : location === expectedTarget || location.endsWith(expectedTarget);
    if (!matched) {
      throw new Error(`${from} redirect expected "${expectedTarget}", got "${location}"`);
    }
    console.log(`Redirect OK ${from} -> ${location} (${res.status})`);
  }

  await assertRedirect("/management-solutions/health", "/medbase");
  await assertRedirect("/management-solutions/food-hospitality", "/foodbase");
  await assertRedirect("/management-solutions/education", "/");
  await assertRedirect("/operating-systems/health", "/medbase");
  await assertRedirect("/operating-systems/food-hospitality", "/foodbase");
  await assertRedirect("/social-media-growth", "/growth");
  await assertRedirect("/digital-marketing", "/");
  await assertRedirect("/pitchdecks", "/");
  await assertRedirect("/documents/pitchdecks/deck-1.pdf", "/");
  await assertRedirect("/website-solutions/website-redesign", "/website-solutions/custom-web-design");

  console.log("Legacy redirects OK -> /");
  console.log("Route smoke check passed.");
} catch (error) {
  console.error("Route smoke check failed.");
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
} finally {
  await stopProcess(server);
}
