import { MUsuario } from './user.model';
import { IUsuario } from '../../interfaces/Usuario';

const row: IUsuario = {
  id_enterprise: '1',
  nombre: 'Ana',
  apellido: 'Pérez',
  empresa: {
    id: 1,
    periodoFiscal: '2026',
    finPeriodoFiscal: '2026-12-31',
    titulo: 'Empresa Demo',
  },
  token: 'jwt-secreto',
  foto: 'default.png',
  id_usuario: '7',
  conexionDB: {
    baseDeDatos: 'sigesp_db',
    baseDeDatosHR: '',
    baseDeDatosMig: '',
    gestor: { nombrebase: 'sigesp_db', l_usuario: 'postgres' },
    login: 'postgres',
    nombre: 'sigesp_db',
    password: 'clave-db',
    puerto: '5432',
    servidor: '127.0.0.1',
  },
};

describe('MUsuario', () => {
  it('mapea la sesión del backend', () => {
    const user = new MUsuario(row);

    expect(user.nombre).toBe('Ana');
    expect(user.empresa.titulo).toBe('Empresa Demo');
    expect(user.id).toBe(7);
  });

  it('getInterface() no expone el token', () => {
    const snapshot = new MUsuario(row).getInterface();

    expect(snapshot.token).toBeUndefined();
    expect(snapshot.id_usuario).toBe('7');
  });

  it('getInterface() no expone la contraseña de la conexión', () => {
    const snapshot = new MUsuario(row).getInterface();

    expect(snapshot.conexionDB).toBeDefined();
    expect(snapshot.conexionDB?.password).toBeUndefined();
    expect('password' in (snapshot.conexionDB as object)).toBe(false);
  });

  it('getInterface() no rompe cuando no hay conexionDB', () => {
    const snapshot = new MUsuario({ ...row, conexionDB: undefined }).getInterface();

    expect(snapshot.conexionDB).toBeUndefined();
  });

  it('marca isNew cuando no recibe datos', () => {
    expect(new MUsuario().isNew).toBe(true);
  });
});
