import { site } from "@/site.config";

export const dynamic = "force-static";

// AdSense checks /ads.txt. Filled automatically once site.adsenseClient is set.
export function GET() {
  const pub = site.adsenseClient.replace("ca-", "");
  const body = pub ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n` : "# ads.txt: add the AdSense publisher ID in site.config.ts\n";
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}
