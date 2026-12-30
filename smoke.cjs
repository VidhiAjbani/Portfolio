const origin = process.env.TEST_URL || "http://127.0.0.1:8765";

const fs = require("node:fs");
const assert = require("node:assert/strict");
const { chromium } = require(process.env.PW || "playwright");
async function test() {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--disable-gpu"],
  });
  try {
    const errors = [];
    const endpoint =
      process.env.TEST_ENDPOINT || "https://formspree.io/f/xljnzbpe";
    for (const [width, height] of [
      [320, 568],
      [768, 1024],
      [1440, 900],
    ]) {
      const page = await browser.newPage({
        viewport: { width, height },
        reducedMotion: "reduce",
        acceptDownloads: true,
      });
      page.setDefaultTimeout(5000);
      page.on("pageerror", (err) => errors.push(err.message));
      page.on("response", (r) => {
        if (
          r.url() === endpoint &&
          r.status() === 500 &&
          outcome === "server-error"
        )
          return;
        if (!r.ok()) errors.push(r.url());
      });
      await page.route("**/*", (route) =>
        new URL(route.request().url()).origin === origin
          ? route.continue()
          : route.abort(),
      );
      await page.goto(origin);
      await page.waitForSelector("#home");
      await page.keyboard.press("Tab");
      assert(
        await page
          .locator(".skip")
          .evaluate((el) => el === document.activeElement),
      );
      await page.keyboard.press("Enter");
      await page.waitForURL("**/#about");
      const pass = page.locator(".ride-dialog");
      await page.locator(".intro .ride-button").click();
      await pass.locator("input").fill("NYC visitor");
      const ticket = pass.locator("canvas");
      const guestTicket = await ticket.evaluate((el) => el.toDataURL());
      await pass.locator('a[href="#work"]').click();
      await page.waitForURL("**/#work");
      await page.waitForTimeout(550);
      await page.locator("footer .ride-button").click();
      assert.equal(
        await pass.locator('a[href="#work"]').getAttribute("data-visited"),
        "true",
      );
      assert.equal(await pass.locator("input").inputValue(), "NYC visitor");
      assert.notEqual(
        await ticket.evaluate((el) => el.toDataURL()),
        guestTicket,
      );
      assert(await pass.evaluate((el) => el.scrollWidth <= el.clientWidth));
      const [png] = await Promise.all([
        page.waitForEvent("download"),
        pass.locator(".save-pass").click(),
      ]);
      assert.match(png.suggestedFilename(), /^Vidhi-NYC-Pass-.*\.png$/);
      assert.equal(
        fs
          .readFileSync(await png.path())
          .subarray(1, 4)
          .toString(),
        "PNG",
      );
      await page.keyboard.press("Escape");
      assert.equal(await pass.isVisible(), false);
      await page.locator('header nav a[href="#about"]').click();
      await page.waitForURL("**/#about");
      const photos = page.locator(".photos");
      await photos.click();
      assert.match(await page.locator(".snapshot.front").innerText(), /Away/);
      await page.keyboard.press("Enter");
      assert.match(await page.locator(".snapshot.front").innerText(), /NYC/);
      const box = await photos.boundingBox();
      const x = box.x + box.width / 2,
        y = box.y + box.height / 2;
      for (const direction of [-1, 1]) {
        await page.mouse.move(x, y);
        await page.mouse.down();
        await page.mouse.move(x + direction * 65, y, { steps: 5 });
        await page.mouse.up();
        assert.match(
          await page.locator(".snapshot.front").innerText(),
          direction < 0 ? /Away/ : /NYC/,
        );
      }
      if (width > 900) {
        await page.locator('.guide a[href="#skills"]').click();
        await page.waitForURL("**/#skills");
        await page.locator('.guide a[href="#about"]').click();
        await page.waitForURL("**/#about");
      }
      const stops = page.locator(".stops button");
      const story = page.locator(".stop-info");
      const firstStory = await story.innerText();
      await stops.nth(1).click();
      const secondStory = await story.innerText();
      assert.notEqual(secondStory, firstStory);
      await page.locator(".next-stop").click();
      assert.equal(await stops.nth(2).getAttribute("aria-pressed"), "true");
      assert.equal(
        new Set([firstStory, secondStory, await story.innerText()]).size,
        3,
      );
      await page.keyboard.press("Enter");
      assert.equal(await stops.first().getAttribute("aria-pressed"), "true");
      assert.equal(await story.innerText(), firstStory);
      assert.equal(await page.locator("#leadership article").count(), 7);
      assert.equal(
        await page.locator("#leadership article p:visible").count(),
        7,
      );
      const sections = [
        "about",
        "skills",
        "experience",
        "work",
        "education",
        "leadership",
        "contact",
      ];
      assert.deepEqual(
        await page
          .locator("main > section")
          .evaluateAll((nodes) => nodes.map((node) => node.id)),
        sections,
      );
      assert.equal(
        await page
          .locator('#about a[href="#education"], #about a[href="#leadership"]')
          .count(),
        0,
      );
      for (const hash of [
        "home",
        "about",
        "skills",
        "experience",
        "work",
        "contact",
      ]) {
        await page
          .locator('a[href="#' + hash + '"]:visible')
          .last()
          .click();
        await page.waitForURL("**/#" + hash);
        assert(
          await page
            .locator("#" + hash)
            .evaluate((el) => el.getBoundingClientRect().top < innerHeight),
        );
      }
      const [download] = await Promise.all([
        page.waitForEvent("download"),
        page.locator("a[download]").click(),
      ]);
      assert.equal(download.suggestedFilename(), "Vidhi_Ajbani_Resume.pdf");
      assert.deepEqual(
        fs.readFileSync(await download.path()),
        fs.readFileSync("public/" + download.suggestedFilename()),
      );
      await page.locator("form button[type=submit]").click();
      assert(
        await page
          .locator("input[name=name]")
          .evaluate((el) => el === document.activeElement),
      );
      await page.fill("[name=email]", "invalid");
      assert(
        await page
          .locator("[name=email]")
          .evaluate((el) => el.validity.typeMismatch),
      );
      assert.equal(await page.locator(".tools .skill-group li").count(), 31);
      const skillButton = page.getByRole("button", {
        name: "React",
        exact: true,
      });
      await skillButton.click();
      const examples = page.locator(".skill-examples a");
      assert.equal(await examples.count(), 3);
      await examples.first().click();
      await page.waitForURL("**/#transit");
      await skillButton.click();
      assert.equal(await examples.count(), 0);
      await page.getByRole("button", { name: "Python", exact: true }).click();
      assert.equal(
        await page.locator('.skill-examples a[href="#payerflow"]').count(),
        1,
      );
      await page.locator('.skill-examples a[href="#surya-internship"]').click();
      await page.waitForURL("**/#surya-internship");
      for (const id of [
        "web-internship",
        "jay-chemicals",
        "nyu-assistant",
        "surya-internship",
        "surya-ai",
      ]) {
        const jump = page.locator('.role-jumps a[href="#' + id + '"]');
        await jump.click();
        await page.waitForURL("**/#" + id);
        await page.locator("#" + id + ".active-role").waitFor();
        assert.equal(await jump.getAttribute("aria-current"), "location");
      }
      const form = await page.locator("form").evaluate((el) => ({
        action: el.getAttribute("action"),
        method: el.method,
        fields: Array.from(new FormData(el).keys()),
      }));
      assert.equal(form.action, null);
      assert.equal(form.method, "post");
      for (const field of ["name", "email", "subject", "message"])
        assert(form.fields.includes(field));
      const contactUrl = page.url();
      const sample = {
        name: "Portfolio visitor",
        email: "test@example.com",
        subject: "Project inquiry & availability",
        message: "Test & verify\nSecond line: C++ and 50%.",
      };
      let outcome;
      let attempts = 0;
      await page.route(endpoint, async (route) => {
        const req = route.request();
        const payload = new URLSearchParams(req.postData());
        assert.equal(req.method(), "POST");
        assert.equal(payload.get("_gotcha"), "");
        for (const [key, value] of Object.entries(sample))
          assert.equal(payload.get(key), value);
        attempts++;
        if (outcome === "server-error")
          return route.fulfill({
            status: 500,
            contentType: "text/html",
            body: "<h1>500</h1>",
            headers: { "Access-Control-Allow-Origin": "*" },
          });
        if (outcome === "offline") {
          await page.locator("form button[aria-busy=true]").waitFor();
          assert(await page.locator(".gmail-draft").isDisabled());
          return route.abort();
        }
        await route.fulfill({
          json: outcome,
          headers: { "Access-Control-Allow-Origin": "*" },
        });
      });
      for (const key of ["name", "email", "subject", "message"]) {
        await page.fill('[name="' + key + '"]', sample[key]);
      }
      for (const [reply, expected] of [
        ["server-error", "server error"],
        ["offline", "could not be confirmed"],
        [{ ok: false, message: "Please activate the form" }, "activation"],
        [{ ok: false }, "declined"],
        [{ ok: true }, "accepted"],
      ]) {
        outcome = reply;
        await page.click("form button[type=submit]");
        await page
          .locator(".delivery p")
          .filter({ hasText: expected })
          .waitFor();
        assert.equal(page.url(), contactUrl);
        if (expected === "accepted")
          assert.equal(await page.inputValue("textarea"), "");
        else {
          assert.equal(await page.inputValue("textarea"), sample.message);
          assert.match(
            await page.getAttribute(".delivery a", "href"),
            /Test%20%26%20verify/,
          );
        }
      }
      assert.equal(attempts, 5);
      await page.evaluate(() => {
        window.open = (url) => {
          window.testDraft = url;
        };
      });
      for (const key of ["name", "email", "subject", "message"])
        await page.fill(
          '[name="' + key + '"]',
          key === "email" ? "test@example.com" : "A & B",
        );
      await page.click(".gmail-draft");
      const draft = new URL(await page.evaluate(() => window.testDraft));
      assert.equal(draft.hostname, "mail.google.com");
      assert.equal(draft.searchParams.get("to"), "vidhiajbani22@gmail.com");
      assert.equal(draft.searchParams.get("su"), "A & B");
      assert.equal(
        draft.searchParams.get("body"),
        "A & B\n\nA & B <test@example.com>",
      );
      if (width === 1440) {
        await page.clock.install();
        let release;
        await page.route(endpoint, async (route) => {
          await new Promise((resolve) => {
            release = resolve;
          });
          await route.fulfill({
            json: { ok: true },
            headers: { "Access-Control-Allow-Origin": "*" },
          });
        });
        for (const stop of [true, false]) {
          const requested = page.waitForRequest(endpoint);
          await page.click("form button[type=submit]");
          await requested;
          await page.clock.fastForward(23000);
          await page.locator(".stop-waiting").waitFor();
          if (stop) {
            await page.locator(".stop-waiting").click();
            await page.getByText(/Delivery could not be confirmed/).waitFor();
            assert.equal(await page.inputValue("textarea"), "A & B");
            release();
          } else {
            release();
            await page.getByText(/accepted your message/).waitFor();
          }
        }
      }
      assert.equal(attempts, 5);
      console.log(
        width,
        "HTTP, skip link, navigation, PDF download and input validation passed",
      );
      await page.close();
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}
test().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
