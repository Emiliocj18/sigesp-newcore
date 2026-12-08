import * as CryptoJS from 'crypto-js';
import { SigespCryptoConfig } from '../tokens/sigesp-crypto.config';

const REQUIRED_LENGTH = 16;

/**
 * Cifrado simetrico AES-128-CBC/PKCS7 compartido por SigespService.
 * La clave y el IV llegan desde SIGESP_CRYPTO_CONFIG, nunca desde el codigo.
 */

function buildKeyAndIv(config: SigespCryptoConfig | null | undefined) {
  if (!config) {
    throw new Error(
      'SIGESP_CRYPTO_CONFIG no esta configurado: provee "key" e "iv" para usar EncryptData/DecryptData.'
    );
  }

  if (config.key.length !== REQUIRED_LENGTH || config.iv.length !== REQUIRED_LENGTH) {
    throw new Error(
      `SIGESP_CRYPTO_CONFIG invalido: "key" e "iv" deben tener ${REQUIRED_LENGTH} caracteres.`
    );
  }

  return {
    key: CryptoJS.enc.Utf8.parse(config.key),
    iv: CryptoJS.enc.Utf8.parse(config.iv),
  };
}

export function encryptAes(value: string, config: SigespCryptoConfig | null | undefined): string {
  const { key, iv } = buildKeyAndIv(config);
  const source = CryptoJS.enc.Utf8.parse(value);
  const encrypted = CryptoJS.AES.encrypt(source, key, {
    iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  return encrypted.ciphertext.toString().toUpperCase();
}

export function decryptAes(value: string, config: SigespCryptoConfig | null | undefined): string {
  const { key, iv } = buildKeyAndIv(config);
  const encryptedHex = CryptoJS.enc.Hex.parse(value);
  const source = CryptoJS.enc.Base64.stringify(encryptedHex);
  const decrypted = CryptoJS.AES.decrypt(source, key, {
    iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  return decrypted.toString(CryptoJS.enc.Utf8);
}
