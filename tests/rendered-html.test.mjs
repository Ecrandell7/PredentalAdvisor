import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import test, { after, before } from "node:test";
import { fileURLToPath } from "node:url";
import {
  dentalSchoolRegions,
  dentalSchools,
} from "../app/data/dentalSchools.js";
import values, {
  calculateAadsasFee,
} from "../app/data/verifiedApplicationValues.js";
import { guides, routeCards } from "../app/content.ts";

const port = 3210;
let server;

before(async () => {
  const nextCli = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url));
  server = spawn(process.execPath, [nextCli, "start", "-p", `${port}`], {
    stdio: "ignore",
    windowsHide: true,
  });

  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/`);
      if (response.ok) return;
    } catch {
      // The production server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error("Next.js production server did not start in time.");
});

after(() => {
  server?.kill();
});

async function render(pathname = "/") {
  return fetch(`http://127.0.0.1:${port}${pathname}`);
}

test("renders the finished Predental Advisor homepage", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Predental Advisor/);
  assert.match(html, /Your Next Steps to Dental School/);
  assert.match(html, /class="journey-goal"[^>]*>Acceptance/);
  assert.match(html, /Find my starting point/);
  assert.match(html, /Built from the perspective of a current second-year dental student/);
  assert.doesNotMatch(html, /A calm, practical guide/i);
  assert.match(html, /Guides for each stage/);
  assert.match(html, /Work through the major steps at your own pace/);
  assert.match(html, /All guides/);
  assert.match(html, /href="\/application-costs"[^>]*>Costs</);
  assert.match(html, /aria-controls="mobile-navigation"/);
  assert.match(html, /aria-label="Open navigation"[^>]*aria-expanded="false"/);
  assert.match(html, /Ctrl \/ ⌘ K/);
  assert.doesNotMatch(html, /Sources and status labels/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
  assert.doesNotMatch(html, /contact form|mentorship service/i);
});

test("renders the core reference and tool routes", async () => {
  const routes = [
    ["/start-here", /Start Here/],
    ["/roadmap", /Dental School Roadmap/],
    ["/dat-strategy", /DAT Strategy/],
    ["/aadsas-guide", /AADSAS Guide/],
    ["/application-costs", /Application Costs/],
    ["/cost-planner", /Application Cost Planner/],
    ["/school-directory", /Dental School Directory/],
    ["/school-list-builder", /School List Builder/],
    ["/interviews", /Dental School Interviews/],
    ["/resources", /Resource Library/],
    ["/about", /Guidance built to make the process more understandable/],
  ];

  for (const [pathname, expected] of routes) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    const html = await response.text();
    assert.match(html, expected);
    if (pathname === "/school-directory") {
      assert.doesNotMatch(html, /Missing values preserved/);
      assert.match(html, /View school details/);
      assert.doesNotMatch(html, /View application details/);
    }
  }
});

test("renders every guide and tool route", async () => {
  for (const route of routeCards) {
    const response = await render("/" + route.slug);
    assert.equal(response.status, 200, route.slug);
    assert.match(await response.text(), /<main id="main-content">/);
  }
});

test("renders the complete DAT old-to-new score comparison", async () => {
  const response = await render("/dat-strategy");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Understand how the old and current DAT scales relate/);
  assert.match(html, /Legacy DAT score/);
  assert.match(html, /Academic Average/);
  assert.match(html, /Reading Comprehension/);
  assert.match(html, /dat_scorereportingscale\.pdf/);
  assert.match(html, /Build a study plan and choose your resources/);
  assert.match(html, /DAT Bootcamp/);
  assert.match(html, /DATBooster/);
  assert.match(html, /I personally used both/);
  assert.match(html, /<strong>DAT Bootcamp<\/strong>/);
  assert.match(html, /<strong>DATBooster<\/strong>/);
  assert.match(html, /<strong>ADA<\/strong>/);
  assert.match(html, /I am not affiliated with, sponsored by, or compensated by/);
});

test("preserves school and verified fee data", () => {
  assert.equal(dentalSchools.length, 87);
  assert.equal(dentalSchoolRegions.length, 5);
  assert.equal(new Set(dentalSchools.map((school) => school.id)).size, 87);
  assert.equal(values.aadsas.fees.firstSchool.value, 264);
  assert.equal(values.aadsas.fees.additionalSchool.value, 115);
  assert.equal(values.aadsas.canadianProgramDiscount.value, 25);
  assert.equal(values.dat.examFee.value, 580);
  assert.equal(values.dat.additionalScoreReportFee.value, 55);
  assert.equal(values.dat.scoreAuditFee.value, 105);
  assert.equal(values.dat.eligibilityExtensionFee.value, 150);
  assert.equal(values.dat.practiceModuleFee.value, 20);
  assert.equal(values.dat.fullPracticeTestFee.value, 100);
  assert.equal(values.dat.rescheduleFees.thirtyPlusBusinessDays.value, 50);
  assert.equal(values.dat.rescheduleFees.fiveToTwentyNineBusinessDays.value, 70);
  assert.equal(values.dat.rescheduleFees.oneToFourBusinessDays.value, 150);
  assert.equal(calculateAadsasFee(0), 0);
  assert.equal(calculateAadsasFee(1), 264);
  assert.equal(calculateAadsasFee(2), 379);
  assert.equal(calculateAadsasFee(5), 724);
  assert.equal(calculateAadsasFee(10), 1299);
});

test("renders the complete DAT cost reference on both relevant guides", async () => {
  for (const pathname of ["/dat-strategy", "/application-costs"]) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    const html = await response.text();
    assert.match(html, /2026 official DAT costs/);
    assert.match(html, /\$580/);
    assert.match(html, /\$55 per report/);
    assert.match(html, /\$105/);
    assert.match(html, /Eligibility extension/);
    assert.match(html, /\$20/);
    assert.match(html, /per module/);
    assert.match(html, /\$100/);
    assert.match(html, /30\+ business days/);
    assert.match(html, /5–29 business days/);
    assert.match(html, /1–4 business days/);
    assert.match(html, /Partial fee waiver/);
    assert.match(html, /Late arrival or no-show/);
  }
});

test("renders AADSAS, FAP, variable costs, and planner cross-links", async () => {
  const costs = await render("/application-costs");
  const costsHtml = await costs.text();
  assert.match(costsHtml, /Official costs at a glance/);
  assert.match(costsHtml, /1 school/);
  assert.match(costsHtml, /\$264/);
  assert.match(costsHtml, /\$115/);
  assert.match(costsHtml, /\$379/);
  assert.match(costsHtml, /\$724/);
  assert.match(costsHtml, /\$1,299/);
  assert.match(costsHtml, /\$494/);
  assert.match(costsHtml, /3 dental school applications/);
  assert.match(costsHtml, /30 calendar days after notification/);
  assert.match(costsHtml, /Participating Canadian schools/);
  assert.match(costsHtml, /Supplemental fees/);
  assert.match(costsHtml, /Interview travel/);
  assert.match(costsHtml, /Professional attire/);
  assert.match(costsHtml, /\$500–\$2,000/);
  assert.match(costsHtml, /href="\/cost-planner"/);

  const planner = await render("/cost-planner");
  assert.match(await planner.text(), /href="\/application-costs"/);
});

test("renders the college-to-acceptance roadmap and readiness guidance", async () => {
  const response = await render("/roadmap");
  const html = await response.text();
  for (const phrase of [
    "First year",
    "Second year",
    "Junior year",
    "Pre-application year",
    "Application cycle",
    "Interview and decisions",
    "Acceptance and transition",
    "Concerns to address before applying",
    "What to build toward",
    "Make a gap year work for you",
  ]) assert.match(html, new RegExp(phrase));
  assert.ok((html.match(/class="timeline-card/g) ?? []).length >= 7);
});

test("renders the six restored common interview questions", async () => {
  const response = await render("/interviews");
  const html = await response.text();
  for (const phrase of [
    "Tell Me About Yourself",
    "Why Dentistry?",
    "Why This School?",
    "Describe an Ethical Dilemma",
    "Strengths and Weaknesses",
    "Describe a Time You Failed",
  ]) assert.match(html, new RegExp(phrase.replace(/[?]/g, "\\?")));
});

test("renders the school-list fit checklist", async () => {
  const response = await render("/school-list-builder");
  const html = await response.text();
  assert.match(html, /Build a list you can explain/);
  for (const phrase of [
    "Mission fit",
    "Residency preference",
    "Prerequisites",
    "Affordability",
    "Location and support",
    "Signs that a school may not belong on the list",
  ]) assert.match(html, new RegExp(phrase));
});


test("every configured next resource is reachable from its guide", async () => {
  for (const guide of guides.filter((guide) => guide.nextSlug)) {
    const html = await (await render("/" + guide.slug)).text();
    const nextPanel = html.match(/class="reveal next-guide"[^]*?<\/main>/)?.[0];
    assert.ok(nextPanel, guide.slug + " must show its next resource");
    assert.ok(nextPanel.includes('href="/' + guide.nextSlug + '"'), guide.slug);
  }
});
