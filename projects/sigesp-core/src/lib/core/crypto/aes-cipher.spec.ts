import { SigespCryptoConfig } from '../tokens/sigesp-crypto.config';
import { decryptAes, encryptAes } from './aes-cipher';

const cryptoConfig: SigespCryptoConfig = {
  key: '0123456789SIGESP',
  iv: 'SIGESP0123456789',
};

describe('aes-cipher', () => {
  it('cifra y descifra un valor con la configuracion provista', () => {
    const encrypted = encryptAes('hola sigesp', cryptoConfig);

    expect(encrypted).not.toBe('hola sigesp');
    expect(decryptAes(encrypted, cryptoConfig)).toBe('hola sigesp');
  });

  it('falla si no se provee configuracion', () => {
    expect(() => encryptAes('x', null)).toThrow(/SIGESP_CRYPTO_CONFIG no esta configurado/);
  });

  it('falla si la clave o el IV no tienen 16 caracteres', () => {
    expect(() => decryptAes('00', { key: 'corta', iv: 'SIGESP0123456789' })).toThrow(
      /deben tener 16 caracteres/
    );
  });
});
