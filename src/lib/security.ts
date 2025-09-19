import CryptoJS from "crypto-js";

const SECRET_KEY = process.env.NEXTAUTH_SECRET || "medibridge_default_secret";

export function encryptData(data: string): string {
  return CryptoJS.AES.encrypt(data, SECRET_KEY).toString();
}

export function decryptData(ciphertext: string): string {
  const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
}

// Example usage for API communication
export async function secureFetch(url: string, options: RequestInit = {}) {
  // Always use HTTPS
  if (!url.startsWith("https://")) {
    throw new Error("Insecure API call: Only HTTPS is allowed.");
  }
  return fetch(url, options);
}
