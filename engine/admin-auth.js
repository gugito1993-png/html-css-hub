(() => {
  const ITERATIONS = 210_000;

  function bytesToHex(bytes) {
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  function hexToBytes(value) {
    if (typeof value !== "string" || !/^(?:[0-9a-f]{2})+$/i.test(value)) {
      throw new Error("Invalid administrator credential.");
    }
    return Uint8Array.from(value.match(/.{2}/g), (byte) => Number.parseInt(byte, 16));
  }

  async function deriveHash(code, salt) {
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(code),
      "PBKDF2",
      false,
      ["deriveBits"],
    );
    const hash = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt, iterations: ITERATIONS, hash: "SHA-256" },
      key,
      256,
    );
    return bytesToHex(new Uint8Array(hash));
  }

  async function createCredential(code) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    return {
      version: 1,
      iterations: ITERATIONS,
      salt: bytesToHex(salt),
      hash: await deriveHash(code, salt),
    };
  }

  async function verifyCode(code, credential) {
    if (
      !credential ||
      credential.version !== 1 ||
      credential.iterations !== ITERATIONS ||
      typeof credential.hash !== "string"
    ) {
      return false;
    }

    const actual = await deriveHash(code, hexToBytes(credential.salt));
    if (!/^[0-9a-f]{64}$/i.test(credential.hash)) return false;

    let difference = 0;
    for (let index = 0; index < actual.length; index += 1) {
      difference |= actual.charCodeAt(index) ^ credential.hash.charCodeAt(index);
    }
    return difference === 0;
  }

  window.ArcadeAdminAuth = { createCredential, verifyCode };
})();
