import CryptoJS from "crypto-js";

const KEY_ITERATIONS = 10000;

export function deriveNoteKey(email, password) {
  return CryptoJS.PBKDF2(password, email.toLowerCase().trim(), {
    keySize: 256 / 32,
    iterations: KEY_ITERATIONS,
  }).toString();
}

export function encryptNoteContent(content, noteKey) {
  if (!noteKey) {
    throw new Error("Encryption key is missing. Please log in again.");
  }

  return CryptoJS.AES.encrypt(content, noteKey).toString();
}

export function decryptNoteContent(encryptedContent, noteKey) {
  if (!noteKey) {
    return "Encryption key unavailable. Please log in again to decrypt this note.";
  }

  try {
    const bytes = CryptoJS.AES.decrypt(encryptedContent, noteKey);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    return decrypted || "Unable to decrypt note content.";
  } catch (error) {
    return "Unable to decrypt note content.";
  }
}
