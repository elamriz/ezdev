#!/usr/bin/env node

/**
 * Google Search Console API CLI for ryzq.dev
 *
 * Commands:
 *   node scripts/gsc.mjs sites          List verified GSC properties accessible to credentials
 *   node scripts/gsc.mjs submit         Submit https://ryzq.dev/sitemap.xml and show status
 *   node scripts/gsc.mjs inspect        Inspect indexing & rich-results status for all site URLs
 *   node scripts/gsc.mjs opportunities  Find quick-win keywords (pos 4-20) & low-CTR pages
 *   node scripts/gsc.mjs all            Run submit + inspect + opportunities and save report
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const DEFAULT_SITE_URL = "sc-domain:ryzq.dev";
const BASE_PUBLIC_URL = "https://ryzq.dev";
const SITEMAP_URL = `${BASE_PUBLIC_URL}/sitemap.xml`;

function loadEnvFiles() {
  for (const filename of [".env.local", ".env"]) {
    const filePath = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(filePath)) continue;
    const raw = fs.readFileSync(filePath, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!(key in process.env)) {
        process.env[key] = val;
      }
    }
  }
}

function getServiceAccountCredentials() {
  const jsonPath = process.env.GSC_SERVICE_ACCOUNT_JSON;
  if (jsonPath) {
    const resolved = path.resolve(process.cwd(), jsonPath);
    if (!fs.existsSync(resolved)) {
      throw new Error(`Service account JSON not found at: ${resolved}`);
    }
    const parsed = JSON.parse(fs.readFileSync(resolved, "utf8"));
    if (!parsed.client_email || !parsed.private_key) {
      throw new Error("Invalid service account JSON: missing client_email or private_key.");
    }
    return {
      clientEmail: parsed.client_email,
      privateKey: parsed.private_key,
    };
  }

  const clientEmail = process.env.GSC_CLIENT_EMAIL;
  const privateKey = process.env.GSC_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (clientEmail && privateKey) {
    return { clientEmail, privateKey };
  }

  return null;
}

function base64Url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getAccessToken(creds) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claimSet = base64Url(
    JSON.stringify({
      iss: creds.clientEmail,
      scope: "https://www.googleapis.com/auth/webmasters",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  );

  const signatureInput = `${header}.${claimSet}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(signatureInput);
  signer.end();
  const signature = base64Url(signer.sign(creds.privateKey));

  const assertion = `${signatureInput}.${signature}`;
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(
      `OAuth token exchange failed (${res.status}): ${JSON.stringify(data)}`
    );
  }
  return data.access_token;
}

async function gscFetch(token, url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : {};
  if (!res.ok) {
    throw new Error(`GSC API error (${res.status}) on ${url}: ${text}`);
  }
  return data;
}

function getLocalKnownUrls() {
  const staticPaths = [
    "/",
    "/creation-site-web-hainaut",
    "/creation-ecommerce-shopify-belgique",
    "/developpement-application-mobile-belgique",
    "/referencement-seo-belgique",
    "/blog",
  ];

  const blogDataPath = path.resolve(process.cwd(), "lib/blog-data.ts");
  const slugs = [];
  if (fs.existsSync(blogDataPath)) {
    const content = fs.readFileSync(blogDataPath, "utf8");
    const matches = content.matchAll(/slug:\s*["']([^"']+)["']/g);
    for (const m of matches) {
      slugs.push(`/blog/${m[1]}`);
    }
  }

  return [...staticPaths, ...slugs].map((p) =>
    p === "/" ? BASE_PUBLIC_URL : `${BASE_PUBLIC_URL}${p}`
  );
}

async function getSitemapUrls() {
  try {
    const res = await fetch(SITEMAP_URL);
    if (res.ok) {
      const xml = await res.text();
      const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
        m[1].trim()
      );
      if (locs.length > 0) return locs;
    }
  } catch {
    // fallback to local routes
  }
  return getLocalKnownUrls();
}

async function cmdSites(token) {
  const data = await gscFetch(
    token,
    "https://www.googleapis.com/webmasters/v3/sites"
  );
  const entries = data.siteEntry || [];
  if (entries.length === 0) {
    console.log("No Search Console properties found for this service account.");
    console.log(
      "Add the service account email as Owner/Full User in Google Search Console."
    );
    return;
  }
  console.log("Accessible GSC properties:");
  for (const entry of entries) {
    console.log(`- ${entry.siteUrl} (${entry.permissionLevel})`);
  }
}

async function cmdSubmit(token, siteUrl) {
  const encodedSite = encodeURIComponent(siteUrl);
  const encodedFeed = encodeURIComponent(SITEMAP_URL);

  await gscFetch(
    token,
    `https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/sitemaps/${encodedFeed}`,
    { method: "PUT" }
  );
  console.log(`Submitted sitemap: ${SITEMAP_URL} -> ${siteUrl}`);

  const list = await gscFetch(
    token,
    `https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/sitemaps`
  );
  for (const sm of list.sitemap || []) {
    console.log(
      `- ${sm.path} | lastSubmitted=${sm.lastSubmitted || "n/a"} | errors=${sm.errors ?? 0} | warnings=${sm.warnings ?? 0}`
    );
  }
}

async function cmdInspect(token, siteUrl) {
  const urls = await getSitemapUrls();
  console.log(`Inspecting ${urls.length} URLs for ${siteUrl}...\n`);
  const results = [];

  for (const inspectionUrl of urls) {
    try {
      const data = await gscFetch(
        token,
        "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
        {
          method: "POST",
          body: JSON.stringify({
            inspectionUrl,
            siteUrl,
            languageCode: "fr",
          }),
        }
      );
      const idx = data.inspectionResult?.indexStatusResult || {};
      const verdict = idx.verdict || "UNKNOWN";
      const coverage = idx.coverageState || "n/a";
      const lastCrawl = idx.lastCrawlTime
        ? idx.lastCrawlTime.slice(0, 10)
        : "never";
      const rich = data.inspectionResult?.richResultsResult?.verdict || "n/a";
      console.log(
        `[${verdict}] ${inspectionUrl}\n   coverage: ${coverage} | lastCrawl: ${lastCrawl} | richResults: ${rich}`
      );
      results.push({ url: inspectionUrl, verdict, coverage, lastCrawl, rich });
    } catch (err) {
      console.log(`[ERROR] ${inspectionUrl}: ${err.message}`);
      results.push({
        url: inspectionUrl,
        verdict: "ERROR",
        coverage: err.message,
        lastCrawl: "n/a",
        rich: "n/a",
      });
    }
  }
  return results;
}

function isoDateDaysAgo(days) {
  const d = new Date(Date.now() - days * 86400 * 1000);
  return d.toISOString().slice(0, 10);
}

async function cmdOpportunities(token, siteUrl) {
  const encodedSite = encodeURIComponent(siteUrl);
  const startDate = isoDateDaysAgo(28);
  const endDate = isoDateDaysAgo(1);

  const queryData = await gscFetch(
    token,
    `https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`,
    {
      method: "POST",
      body: JSON.stringify({
        startDate,
        endDate,
        dimensions: ["query", "page"],
        rowLimit: 250,
      }),
    }
  );

  const belgianData = await gscFetch(
    token,
    `https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`,
    {
      method: "POST",
      body: JSON.stringify({
        startDate,
        endDate,
        dimensions: ["query", "page"],
        dimensionFilterGroups: [
          {
            filters: [
              { dimension: "country", operator: "equals", expression: "bel" },
            ],
          },
        ],
        rowLimit: 100,
      }),
    }
  );

  const rows = queryData.rows || [];
  const strikingDistance = rows
    .filter((r) => r.position >= 4 && r.position <= 20 && r.impressions >= 10)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 20);

  const lowCtr = rows
    .filter((r) => r.position <= 10 && r.impressions >= 30 && r.ctr < 0.03)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 15);

  console.log(`\nSearch Analytics (${startDate} -> ${endDate})`);
  console.log(`Total query/page rows: ${rows.length}`);
  console.log(`Belgium (BEL) rows: ${(belgianData.rows || []).length}\n`);

  console.log("Top Striking-Distance Opportunities (Position 4-20):");
  if (strikingDistance.length === 0) {
    console.log("  No rows with >=10 impressions in positions 4-20 yet.");
  } else {
    for (const r of strikingDistance) {
      console.log(
        `  pos ${r.position.toFixed(1)} | imp ${r.impressions} | clicks ${r.clicks} | "${r.keys[0]}" -> ${r.keys[1]}`
      );
    }
  }

  console.log("\nLow-CTR Pages in Top 10 (CTR < 3%):");
  if (lowCtr.length === 0) {
    console.log("  None detected yet.");
  } else {
    for (const r of lowCtr) {
      console.log(
        `  pos ${r.position.toFixed(1)} | CTR ${(r.ctr * 100).toFixed(1)}% | imp ${r.impressions} | "${r.keys[0]}" -> ${r.keys[1]}`
      );
    }
  }

  return {
    startDate,
    endDate,
    totalRows: rows.length,
    belgianRows: belgianData.rows || [],
    strikingDistance,
    lowCtr,
  };
}

function writeMarkdownReport(siteUrl, inspectResults, oppData) {
  const reportDir = path.resolve(process.cwd(), ".seo-reports");
  fs.mkdirSync(reportDir, { recursive: true });
  const dateStr = new Date().toISOString().slice(0, 10);
  const reportPath = path.join(reportDir, `gsc-report-${dateStr}.md`);

  const lines = [
    `# Google Search Console Report (${dateStr})`,
    `Property: \`${siteUrl}\``,
    "",
  ];

  if (inspectResults) {
    lines.push("## URL Indexing Status", "");
    lines.push("| URL | Verdict | Coverage | Last Crawl | Rich Results |");
    lines.push("| --- | --- | --- | --- | --- |");
    for (const item of inspectResults) {
      lines.push(
        `| ${item.url} | ${item.verdict} | ${item.coverage} | ${item.lastCrawl} | ${item.rich} |`
      );
    }
    lines.push("");
  }

  if (oppData) {
    lines.push(
      `## Striking Distance Keywords (${oppData.startDate} to ${oppData.endDate})`,
      ""
    );
    if (oppData.strikingDistance.length === 0) {
      lines.push("No striking-distance keywords (>=10 impressions) yet.", "");
    } else {
      lines.push("| Query | Page | Pos | Impressions | Clicks | CTR |");
      lines.push("| --- | --- | --- | --- | --- | --- |");
      for (const r of oppData.strikingDistance) {
        lines.push(
          `| ${r.keys[0]} | ${r.keys[1]} | ${r.position.toFixed(1)} | ${r.impressions} | ${r.clicks} | ${(r.ctr * 100).toFixed(1)}% |`
        );
      }
      lines.push("");
    }
  }

  fs.writeFileSync(reportPath, lines.join("\n"), "utf8");
  console.log(`\nSaved Markdown report to: ${reportPath}`);
}

function printHelp() {
  console.log(`
Ryzq Digital — Google Search Console CLI

Usage:
  node scripts/gsc.mjs <command>

Commands:
  sites           List verified GSC properties accessible to the service account
  submit          Submit ${SITEMAP_URL} to Google Search Console
  inspect         Inspect indexing & rich results status for every sitemap URL
  opportunities   Pull Search Analytics (last 28 days) to find quick-win keywords
  all             Run submit + inspect + opportunities and save .seo-reports/

Environment (.env.local):
  GSC_SITE_URL=sc-domain:ryzq.dev
  GSC_SERVICE_ACCOUNT_JSON=./gsc-service-account.json
  (or GSC_CLIENT_EMAIL + GSC_PRIVATE_KEY)
`);
}

async function main() {
  loadEnvFiles();
  const cmd = process.argv[2] || "help";
  if (cmd === "help" || cmd === "--help" || cmd === "-h") {
    printHelp();
    return;
  }

  const creds = getServiceAccountCredentials();
  if (!creds) {
    console.error("Missing Google Search Console credentials.");
    console.error(
      "Set GSC_SERVICE_ACCOUNT_JSON in .env.local (see .env.example) and add the service account email in Google Search Console."
    );
    process.exitCode = 1;
    return;
  }

  const siteUrl = process.env.GSC_SITE_URL || DEFAULT_SITE_URL;
  const token = await getAccessToken(creds);

  if (cmd === "sites") {
    await cmdSites(token);
  } else if (cmd === "submit") {
    await cmdSubmit(token, siteUrl);
  } else if (cmd === "inspect") {
    const inspectResults = await cmdInspect(token, siteUrl);
    writeMarkdownReport(siteUrl, inspectResults, null);
  } else if (cmd === "opportunities") {
    const oppData = await cmdOpportunities(token, siteUrl);
    writeMarkdownReport(siteUrl, null, oppData);
  } else if (cmd === "all") {
    await cmdSubmit(token, siteUrl);
    const inspectResults = await cmdInspect(token, siteUrl);
    const oppData = await cmdOpportunities(token, siteUrl);
    writeMarkdownReport(siteUrl, inspectResults, oppData);
  } else {
    console.error(`Unknown command: ${cmd}`);
    printHelp();
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exitCode = 1;
});
