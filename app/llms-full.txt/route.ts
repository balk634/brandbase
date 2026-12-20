import { buildFullLlmsCompendium } from "@/lib/agentMarkdown";

// Built from the same data as the pages on every build, so it never drifts from the site.
export const dynamic = "force-static";

export function GET() {
  return new Response(buildFullLlmsCompendium(), {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
