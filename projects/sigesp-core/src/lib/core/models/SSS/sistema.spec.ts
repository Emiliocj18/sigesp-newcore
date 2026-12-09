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
  it('separa accionSistema (accsis) de la url del backend', () => {
    const model = new MUsuarioSistema(usuarioSistema);

    expect(model.accionSistema).toBe('SSS');
    expect(model.url).toBe('http://localhost:4201');
    expect(model.estSistema).toBe(1);
  });

  it('dataInterface() no envía id_empresa y conserva cada campo', () => {
    const result = new MUsuarioSistema(usuarioSistema).dataInterface() as IUsuarioSistema & {
      id_empresa?: unknown;
    };

    expect(result.id_empresa).toBeUndefined();
    expect(result.accsis).toBe('SSS');
    expect(result.url).toBe('http://localhost:4201');
  });

  it('conserva accsis cuando el módulo no tiene url configurada', () => {
    const result = new MUsuarioSistema({ ...usuarioSistema, url: null }).dataInterface();

    expect(result.url).toBeNull();
    expect(result.accsis).toBe('SSS');
  });

  it('normaliza accsis nulo a cadena vacía', () => {
    const model = new MUsuarioSistema({ ...usuarioSistema, accsis: null });

    expect(model.accionSistema).toBe('');
    expect(model.dataInterface().accsis).toBe('');
  });

  it('acepta una entrada parcial con solo codsis', () => {
    const model = new MUsuarioSistema({ codsis: 'SSS' });

    expect(model.codigoSistema).toBe('SSS');
    expect(model.nombreSistema).toBe('');
    expect(model.imagenSistema).toBe('');
    expect(model.accionSistema).toBe('');
    expect(model.url).toBeNull();
    expect(model.estSistema).toBe(0);
    expect(model.tipoSistema).toBe(0);
  });

  it('acepta imgsis nulo y lo normaliza a cadena vacía', () => {
    const model = new MUsuarioSistema({ ...usuarioSistema, imgsis: null });

    expect(model.imagenSistema).toBe('');
    expect(model.dataInterface().imgsis).toBe('');
  });
});
