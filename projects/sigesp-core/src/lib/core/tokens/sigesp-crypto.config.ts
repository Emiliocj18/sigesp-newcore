import { InjectionToken } from '@angular/core';

/**
 * Configuracion del cifrado simetrico que usa `SigespService`.
 * La clave y el IV ya no viven en el codigo: el consumidor los provee
 * en tiempo de ejecucion mediante este token.
 */
export interface SigespCryptoConfig {
  /** Clave de 16 caracteres (AES-128). */
  key: string;
  /** Vector de inicializacion de 16 caracteres. */
  iv: string;
}

export const SIGESP_CRYPTO_CONFIG = new InjectionToken<SigespCryptoConfig>(
  'SIGESP_CRYPTO_CONFIG'
);
