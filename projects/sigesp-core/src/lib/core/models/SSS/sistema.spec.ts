import { MSistema, MUsuarioSistema } from './sistema';
import { ISistema, IUsuarioSistema } from '../../interfaces/Sistema';

const sistema: ISistema = {
  id_sistema: 9,
  codsis: 'SSS',
  nomsis: 'Seguridad',
  estsis: '1',
  imgsis: 'security',
  accsis: 'SSS',
  tipsis: 1,
};

describe('MSistema', () => {
  it('mapea id_sistema y no invierte codsis con nomsis', () => {
    const model = new MSistema(sistema);
    const result = model.dataInterface();

    expect(model.idSistema).toBe(9);
    expect(result.id_sistema).toBe(9);
    expect(result.codsis).toBe('SSS');
    expect(result.nomsis).toBe('Seguridad');
  });

  it('usa usuarios vacío cuando el origen no los envía', () => {
    expect(new MSistema(sistema).dataInterface().usuarios).toEqual([]);
  });
});

const usuarioSistema: IUsuarioSistema = {
  id_empresa: 1,
  id_usuario: 7,
  codsis: 'SSS',
  nomsis: 'Seguridad',
  estsis: '1',
  imgsis: 'security',
  accsis: 'SSS',
  tipsis: 1,
  url: 'http://localhost:4201',
};

describe('MUsuarioSistema', () => {
  it('usa la url del backend (SSO_MODULE_URLS) como ruta', () => {
    const model = new MUsuarioSistema(usuarioSistema);

    expect(model.ruta).toBe('http://localhost:4201');
    expect(model.estSistema).toBe(1);
  });

  it('dataInterface() no envía id_empresa', () => {
    const result = new MUsuarioSistema(usuarioSistema).dataInterface() as IUsuarioSistema & {
      id_empresa?: unknown;
    };

    expect(result.id_empresa).toBeUndefined();
    expect(result.url).toBe('http://localhost:4201');
  });

  it('dataInterface() devuelve url null cuando el módulo no está configurado', () => {
    const result = new MUsuarioSistema({ ...usuarioSistema, url: null }).dataInterface();

    expect(result.url).toBeNull();
  });
});
