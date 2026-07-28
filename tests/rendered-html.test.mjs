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
  assert.match(html, /Your next step to dental school/);
  assert.match(html, /Find my starting point/);
  assert.match(html, /Direct, source-backed guidance/);
  assert.doesNotMatch(html, /A calm, practical guide/i);
  assert.match(html, /Predental reference library/);
  assert.match(html, /Track the milestone guides you have visited/);
  assert.match(html, /All guides/);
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
    ["/application-costs", /Application Cost Planner/],
    ["/school-directory", /Dental School Directory/],
    ["/school-list-builder", /School List Builder/],
    ["/interviews", /Dental School Interviews/],
    ["/resources", /Resource Library/],
    ["/about", /Straight answers, responsible context/],
  ];

  for (const [pathname, expected] of routes) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    assert.match(await response.text(), expected);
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

test("preserves seeded school and verified fee data", () => {
  assert.equal(dentalSchools.length, 87);
  assert.equal(dentalSchoolRegions.length, 5);
  assert.equal(new Set(dentalSchools.map((school) => school.id)).size, 87);
  assert.equal(values.aadsas.fees.firstSchool.value, 264);
  assert.equal(values.aadsas.fees.additionalSchool.value, 115);
  assert.equal(calculateAadsasFee(0), 0);
  assert.equal(calculateAadsasFee(1), 264);
  assert.equal(calculateAadsasFee(2), 379);
  assert.equal(calculateAadsasFee(5), 724);
  assert.equal(calculateAadsasFee(10), 1299);
});
