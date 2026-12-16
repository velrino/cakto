import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { existsSync } from "node:fs";
import { chromium } from "playwright-core";

// Serve the actual export to the browser without starting an HTTP server.
const origin = "https://pages.test";
const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
let browser;
before(async () => {
  assert.ok(existsSync("out/index.html"), "Run npm run build before npm test");
  browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
});
after(async () => browser?.close());

async function open(t, path, disableWebGL = false) {
  const page = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 1200, height: 800 },
  });
  t.after(() => page.close());
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  t.after(() => assert.deepEqual(errors, []));
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== origin || !url.pathname.startsWith(prefix + "/"))
      return route.abort();
    const file =
      "out" + url.pathname.slice(prefix.length).replace(/\/$/, "/index.html");
    return existsSync(file)
      ? route.fulfill({ path: file })
      : route.fulfill({ status: 404 });
  });
  await page.addInitScript((disabled) => {
    localStorage.setItem("cakto-experience", "cube");
    if (disabled) {
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
        return kind === "webgl2" ? null : getContext.call(this, kind, ...args);
      };
    }
  }, disableWebGL);
  await page.goto(origin + prefix + path);
  return page;
}

for (const [anchor, destination] of [
  ["integrations", "cube"],
  ["how", "globe"],
]) {
  test(
    "Restore the #" + anchor + " deep link with a saved cube preference",
    async (t) => {
      const suffix = "?lang=en&ref=demo#" + anchor;
      const page = await open(t, "/" + suffix, true);
      await page.waitForURL(origin + prefix + "/" + destination + "/" + suffix);
      await page.waitForFunction((id) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        const clearance =
          id === "how" ? document.querySelector("header").offsetHeight : 0;
        return top >= clearance - 1 && top < innerHeight / 2;
      }, anchor);
      assert.equal(await page.locator("html").getAttribute("lang"), "en");
    },
  );
}

for (const disabled of [true, false]) {
  test(
    "Keep chapter navigation usable " +
      (disabled ? "without WebGL" : "with reduced motion"),
    async (t) => {
      const page = await open(t, "/cube/?lang=en", disabled);
      await page.getByRole("button", { name: "Sales", exact: true }).waitFor();
      if (disabled) {
        await page.waitForFunction(() =>
          getComputedStyle(
            document.querySelector(".landscape"),
            "::before",
          ).backgroundImage.includes("scene-cube.webp"),
        );
      } else await page.locator("canvas").waitFor();
      await page.getByRole("slider").press("ArrowRight");
      await page.getByRole("tooltip").waitFor();
      await page.evaluate(() =>
        scrollTo({ top: innerHeight * 1.2, behavior: "instant" }),
      );
      await page
        .getByRole("button", { name: "Sales", exact: true })
        .and(page.locator('[aria-current="step"]'))
        .waitFor();
      assert.equal(
        await page
          .locator(".caption")
          .evaluate((e) => getComputedStyle(e).opacity),
        "1",
      );
      assert.equal(await page.getByRole("slider").count(), 0);
      assert.equal(await page.getByRole("tooltip").count(), 0);
      const y = await page.evaluate(() => scrollY);
      await page.keyboard.press("ArrowDown");
      await page.waitForFunction((previous) => scrollY > previous, y);
    },
  );
}
