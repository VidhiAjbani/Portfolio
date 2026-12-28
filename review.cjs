const origin = process.env.TEST_URL || "http://127.0.0.1:8765";
const { chromium } = require(process.env.PW || "playwright");
(async () => {
  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
    timeout: 15000,
    args: ["--disable-gpu", "--disable-extensions"],
  });
  console.log("launched");
  try {
    for (const [width, height] of [
      [1366, 768],
      [390, 844],
    ]) {
      const page = await browser.newPage({
        viewport: { width, height },
        recordVideo: { dir: "recordings", size: { width, height } },
      });
      const errors = [];
      page.on("pageerror", (error) => errors.push(error));
      page.setDefaultTimeout(6000);
      await page.goto(origin);
      await page.waitForSelector("#home");
      await page.waitForTimeout(1800);
      for (const id of [
        "home",
        "about",
        "skills",
        "experience",
        "work",
        "education",
        "leadership",
        "contact",
      ]) {
        if (id != "home")
          await page.evaluate(
            (id) => document.getElementById(id).scrollIntoView(),
            id,
          );
        await page.waitForTimeout(1150);
        console.log(
          width,
          id,
          await page.evaluate(() => [document.body.scrollWidth, scrollY]),
        );
        await page.screenshot({
          path: "recordings/" + width + id + ".jpg",
          quality: 70,
        });
      }
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(1200);
      if (
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth > innerWidth ||
            [...document.querySelectorAll("form label")].some(
              (el) => getComputedStyle(el).filter !== "none",
            ),
        )
      )
        throw Error("layout");
      if ((await page.locator("form").getAttribute("action")) !== null)
        throw Error("Unexpected form action");
      let intercepted = false;
      await page.route("**/*", async (route) => {
        const request = route.request();
        const fields = new URLSearchParams(request.postData());
        intercepted =
          request.url() ===
            (process.env.TEST_FORM_ID
              ? "https://formspree.io/f/" + process.env.TEST_FORM_ID
              : "https://formsubmit.co/ajax/vidhiajbani22@gmail.com") &&
          request.method() === "POST" &&
          fields.get("email") === "test@example.com" &&
          fields.get(process.env.TEST_FORM_ID ? "message" : "Message") ===
            "test" &&
          fields.get(process.env.TEST_FORM_ID ? "subject" : "_subject") ===
            "test";
        await route.fulfill({
          json: { ok: true, success: true },
          headers: { "Access-Control-Allow-Origin": "*" },
        });
      });
      for (const field of ["name", "email", "subject", "message"])
        await page.fill(
          "[name=" + field + "]",
          field === "email" ? "test@example.com" : "test",
        );
      await page.click("form button[type=submit]");
      await page
        .locator(".delivery p")
        .filter({ hasText: "accepted" })
        .waitFor();
      if (!intercepted) throw Error("form routing");
      console.log("Intercepted POST passed");
      if (errors.length) throw errors[0];
      await page.close();
      await page
        .video()
        .saveAs(
          "recordings/" + (width === 390 ? "mobile" : "desktop") + ".webm",
        );
      await page.video().delete();
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
