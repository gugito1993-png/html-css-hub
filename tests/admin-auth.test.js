const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const { webcrypto } = require("node:crypto");

const context = { window: {}, crypto: webcrypto, TextEncoder };
const source = fs.readFileSync(path.join(__dirname, "..", "engine", "admin-auth.js"), "utf8");
vm.runInNewContext(source, context);
const adminAuth = context.window.ArcadeAdminAuth;

test("stores only a salted verifier and verifies the administrator code", async () => {
  const code = "local-admin-code-2026";
  const credential = await adminAuth.createCredential(code);

  assert.equal(credential.salt.length, 32);
  assert.equal(credential.hash.length, 64);
  assert.equal(JSON.stringify(credential).includes(code), false);
  assert.equal(await adminAuth.verifyCode(code, credential), true);
  assert.equal(await adminAuth.verifyCode("incorrect-code", credential), false);
});
