import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import test, { after, before } from "node:test";
import { fileURLToPath } from "node:url";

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

const routes = [
  ["/", /Your Next Step to Dental School/],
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
  test(`renders ${pathname}`, async () => {
    const response = await fetch(`http://127.0.0.1:${port}${pathname}`);
    assert.equal(response.status, 200);
    assert.match(await response.text(), expected);
  });
}
