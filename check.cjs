const origin = process.env.TEST_URL || "http://127.0.0.1:8765";
const { chromium } = require(process.env.PW || "playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const sizes = [
  [320, 568],
  [375, 667],
  [568, 320],
  [667, 375],
  [720, 900],
  [721, 600],
  [844, 390],
  [768, 1024],
  [951, 640],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
];
async function run() {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--disable-gpu"],
    timeout: 15000,
  });
  const problems = [];
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    page.setDefaultTimeout(4000);
    page.on("pageerror", (e) => problems.push(String(e)));
    await page.goto(origin);
    await page.waitForSelector("#home");
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(240);
      const issues = await page.evaluate(() => {
        const failures = [];
        if (!document.querySelector(".mesh img").naturalWidth)
          failures.push("missing hero artwork");
        const rect = (e) => e.getBoundingClientRect();
        for (const section of document.querySelectorAll(
          "header, main > section",
        )) {
          if (rect(section).height < innerHeight - 1)
            failures.push(section.id + " is shorter than the viewport");
        }
        if (document.documentElement.scrollWidth > innerWidth)
          failures.push("horizontal scroll");
        const timeline = rect(document.querySelector("#experience .list"));
        const heading = document.querySelector(".career-index h2");
        if (
          innerWidth > 950 &&
          (rect(heading).right + 24 > timeline.left ||
            heading.scrollWidth > heading.clientWidth + 1)
        )
          failures.push("experience title overlaps timeline");
        if (
          innerWidth <= 950 &&
          rect(document.querySelector(".role-jumps")).bottom + 16 > timeline.top
        )
          failures.push("role links overlap timeline");
        const links = Array.from(
          document.querySelectorAll("header a, .intro, .intro .ride-button"),
        );
        for (const [i, a] of links.entries()) {
          const r = rect(a);
          for (const b of links.slice(i + 1)) {
            const s = rect(b);
            if (
              Math.min(r.right, s.right) > Math.max(r.left, s.left) + 1 &&
              Math.min(r.bottom, s.bottom) > Math.max(r.top, s.top) + 1
            )
              failures.push("overlap " + a.textContent + " / " + b.textContent);
          }
        }
        const nav = Array.from(document.querySelectorAll("header nav a"));
        if (
          nav.some(
            (a, i) =>
              i &&
              (innerWidth <= 720
                ? rect(a).left < rect(nav[i - 1]).left
                : rect(a).top < rect(nav[i - 1]).top),
          )
        )
          failures.push("navigation tab order");
        for (const el of document.querySelectorAll(
          "a,summary,button,h2,h3,input,textarea",
        )) {
          const r = rect(el);
          if (r.left < -1 || r.right > innerWidth + 1)
            failures.push("clipped " + el.outerHTML.slice(0, 42));
        }
        const fixed = [
          ...document.querySelectorAll(
            "header .logo, header nav a, header .social a",
          ),
        ];
        const initial = fixed.map(rect);
        for (const section of document.querySelectorAll("main > section")) {
          section.scrollIntoView({ behavior: "instant" });
          fixed.forEach((link, index) => {
            const box = rect(link);
            const hit = document.elementFromPoint(
              box.left + box.width / 2,
              box.top + box.height / 2,
            );
            if (
              Math.abs(initial[index].top - box.top) > 1 ||
              Math.abs(initial[index].left - box.left) > 1 ||
              !link.contains(hit)
            )
              failures.push(section.id + " fixed link " + link.textContent);
          });
        }
        scrollTo({ top: 0, behavior: "instant" });
        if (document.getAnimations().length)
          failures.push("animations despite reduced motion");
        return failures;
      });
      console.log(width, height, issues);
      problems.push(...issues.map((issue) => width + " " + issue));
    }
    assert.equal(
      await page
        .locator('a[href^="#"]')
        .evaluateAll((links) =>
          links.every((a) => document.getElementById(a.hash.slice(1))),
        ),
      true,
    );
    for (const file of await page
      .locator('a[href$=".pdf"]')
      .evaluateAll((links) => links.map((a) => a.getAttribute("href")))) {
      assert.equal(
        fs
          .readFileSync("public/" + file)
          .subarray(0, 5)
          .toString(),
        "%PDF-",
      );
    }
    for (const width of [1366, 390]) {
      await page.setViewportSize({ width, height: 768 });
      assert.equal(await page.locator(".coursework summary").count(), 0);
      assert.deepEqual(
        await page
          .locator(".coursework")
          .evaluateAll((groups) =>
            groups.map(
              (group) =>
                [...group.querySelectorAll("li")].filter(
                  (el) => el.getClientRects().length,
                ).length,
            ),
          ),
        [6, 7],
      );
      assert.equal(
        await page
          .locator(
            'a:is([href^="http"],[href^="mailto:"]):not([target="_blank"][rel~="noopener"])',
          )
          .count(),
        0,
      );
      assert.equal(
        await page
          .locator("body")
          .evaluate((el) => /[\u2190-\u21ff]/.test(el.textContent)),
        false,
      );
      const triggers = await page.locator(".project-open").all();
      assert.equal(triggers.length, 6);
      const dialog = page.locator("dialog[open]");
      for (const [index, trigger] of triggers.entries()) {
        await trigger.focus();
        await page.keyboard.press("Enter");
        await dialog.waitFor();
        assert.equal(await dialog.locator(".project-flow li").count(), 3);
        assert((await dialog.locator(".tech-tags li").count()) >= 3);
        assert(
          await dialog
            .locator(".project-body")
            .evaluate((el) => el.scrollWidth <= el.clientWidth),
        );
        if (index === 0)
          await page.screenshot({
            path: "recordings/project-" + width + ".png",
          });
        await dialog
          .locator(".project-flow li")
          .last()
          .scrollIntoViewIfNeeded();
        await page.keyboard.press("Escape");
        assert(await trigger.evaluate((el) => el === document.activeElement));
      }
      await page
        .locator(".projects article")
        .first()
        .click({ position: { x: 24, y: 24 } });
      await dialog.waitFor();
      await page.mouse.click(4, 4);
      await dialog.waitFor({ state: "hidden" });
      await triggers[4].click();
      assert.equal(
        await dialog.locator(".browse-projects button svg:visible").count(),
        2,
      );
      const title = dialog.locator("h2");
      await dialog.getByRole("button", { name: "Next project" }).click();
      assert.equal(await title.innerText(), "LLM-Based Sentiment Analysis");
      await page.keyboard.press("ArrowRight");
      assert.equal(await title.innerText(), "NYC Transit Hub");
      await dialog.getByRole("button", { name: "Previous project" }).click();
      await page.keyboard.press("ArrowLeft");
      assert.equal(await title.innerText(), "HealOps AI");
      await dialog.locator(".project-body").evaluate((el) => {
        const finger = (x) =>
          new Touch({ identifier: 1, target: el, clientX: x, clientY: 200 });
        el.dispatchEvent(
          new TouchEvent("touchstart", {
            bubbles: true,
            touches: [finger(220)],
          }),
        );
        el.dispatchEvent(
          new TouchEvent("touchend", {
            bubbles: true,
            changedTouches: [finger(50)],
          }),
        );
      });
      assert.equal(await title.innerText(), "LLM-Based Sentiment Analysis");
      await dialog.locator(".project-close").click();
      assert.equal(await dialog.count(), 0);
    }
    assert.equal(
      await page.locator("form").evaluate((f) => f.checkValidity()),
      false,
    );
    const preview = await browser.newPage({
      viewport: { width: 1280, height: 800 },
    });
    await preview.goto(origin);
    const cards = preview.locator(".projects article > .visual");
    await cards.first().waitFor();
    const animating = () =>
      cards.evaluateAll((items) =>
        items.flatMap((item, i) =>
          item
            .getAnimations({ subtree: true })
            .some((a) => a instanceof CSSAnimation)
            ? [i]
            : [],
        ),
      );
    assert.deepEqual(await animating(), []);
    for (let i = 0; i < 6; i++) {
      await cards.nth(i).locator("..").locator(".project-open").hover();
      await preview.waitForFunction(
        (index) =>
          document
            .querySelectorAll(".projects article")
            [index].matches(":hover"),
        i,
        { timeout: 3000 },
      );
      assert.deepEqual(await animating(), [i]);
      await preview.mouse.move(0, 0);
      assert.deepEqual(await animating(), []);
    }
    await preview.close();
    assert.deepEqual(problems, []);
  } finally {
    await browser.close();
  }
}
run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
