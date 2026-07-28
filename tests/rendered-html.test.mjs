import assert from "node:assert/strict";
import test from "node:test";
import {
  dentalSchoolRegions,
  dentalSchools,
} from "../app/data/dentalSchools.js";
import values, {
  calculateAadsasFee,
} from "../app/data/verifiedApplicationValues.js";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the finished Predental Advisor homepage", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Predental Advisor/);
  assert.match(html, /Your Next Step to Dental School/);
  assert.match(html, /class="journey-goal"[^>]*>Acceptance/);
  assert.match(html, /Find my starting point/);
  assert.match(html, /Curated with the perspective of a current D2 dental student/);
  assert.doesNotMatch(html, /A calm, practical guide/i);
  assert.match(html, /Predental reference library/);
  assert.match(html, /Track the milestone guides you have visited/);
  assert.match(html, /All guides/);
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
    ["/about", /Straight answers, responsible context/],
  ];

  for (const [pathname, expected] of routes) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    const html = await response.text();
    assert.match(html, expected);
    if (pathname === "/school-directory") {
      assert.doesNotMatch(html, /Missing values preserved/);
    }
  }
});

test("renders the complete DAT old-to-new score comparison", async () => {
  const response = await render("/dat-strategy");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Compare the old and current DAT scales/);
  assert.match(html, /Legacy DAT score/);
  assert.match(html, /Academic Average/);
  assert.match(html, /Reading Comprehension/);
  assert.match(html, /dat_scorereportingscale\.pdf/);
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
  assert.match(costsHtml, /1 program/);
  assert.match(costsHtml, /\$264/);
  assert.match(costsHtml, /\$115/);
  assert.match(costsHtml, /\$379/);
  assert.match(costsHtml, /\$724/);
  assert.match(costsHtml, /\$1,299/);
  assert.match(costsHtml, /\$494/);
  assert.match(costsHtml, /3 dental school applications/);
  assert.match(costsHtml, /30 calendar days after notification/);
  assert.match(costsHtml, /Participating Canadian programs/);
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
    "Red flags to address first",
    "Green flags to build toward",
    "Use a gap year intentionally",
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
  assert.match(html, /Build a list you can defend/);
  for (const phrase of [
    "Mission fit",
    "Residency preference",
    "Prerequisites",
    "Affordability",
    "Location and support",
    "Common list red flags",
  ]) assert.match(html, new RegExp(phrase));
});