import { contactEndpoint } from "./src/contact.js";
import { loadEnv, preview } from "vite";
import { spawn } from "node:child_process";
import { once } from "node:events";

const formId = loadEnv(
  "production",
  process.cwd(),
).VITE_FORMSPREE_FORM_ID?.trim();
const server = await preview({ preview: { host: "127.0.0.1", port: 0 } });
try {
  const url = "http://127.0.0.1:" + server.httpServer.address().port;
  for (const script of process.argv.slice(2)) {
    const child = spawn(process.execPath, [script], {
      stdio: "inherit",
      env: {
        ...process.env,
        TEST_URL: url,
        TEST_ENDPOINT: contactEndpoint(formId),
      },
    });
    const [code] = await once(child, "exit");
    if (code !== 0) {
      process.exitCode = code || 1;
      break;
    }
  }
} finally {
  server.httpServer.close();
}
