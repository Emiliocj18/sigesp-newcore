import { MUserDetail } from './userDetail.model';
import { IUserDetail } from '../../interfaces/Seguridad';

const row: IUserDetail = {
  id_usuario: 7,
  id_empresa: 1,
  id_enterprise: 2,
  codusu: 'ADMINISTRADOR',
  estusu: '1',
  fecblousu: '1900-01-01',
  feccampwd: '2026-01-01',
  fecregusu: '2025-01-01',
  fotusu: 'default.png',
  obsusu: 'nota',
  usuadm: 1,
  ultcon: '2026-02-02 10:00:00',
  id_personal: 5,
  nomusu: 'Ana',
  apeusu: 'Pérez',
  cedusu: 'V123',
  cedper: 'V123',
  emausu: 'ana@test.com',
  telusu: '04140000000',
  fecnac: '1990-05-05',
  pwdusu: 'hash-en-bd',
};

describe('MUserDetail', () => {
  it('mapea las columnas propias y los campos derivados por JOIN', () => {
    const user = new MUserDetail(row);

    expect(user.id).toBe(7);
    expect(user.idCompany).toBe(1);
    expect(user.idEnterprise).toBe(2);
    expect(user.name).toBe('Ana');
    expect(user.lastName).toBe('Pérez');
    expect(user.cedula).toBe('V123');
    expect(user.admin).toBe(true);
    expect(user.status).toBe(1);
  });

  it('no guarda la contraseña en el constructor', () => {
    expect(new MUserDetail(row).password).toBe('');
  });

  it('toUsuario() devuelve solo columnas de sss_usuario', () => {
    const usuario = new MUserDetail(row).toUsuario() as IUserDetail & { nomusu?: unknown };

    expect(usuario.pwdusu).toBeUndefined();
    expect(usuario.nomusu).toBeUndefined();
    expect(usuario.usuadm).toBe(1);
    expect(usuario.id_empresa).toBe(1);
  });

  it('toUsuario() incluye pwdusu solo si se asignó explícitamente', () => {
    const user = new MUserDetail(row);
    user.password = 'nueva-clave';

    expect(user.toUsuario().pwdusu).toBe('nueva-clave');
  });

  it('toPersonal() proyecta sno_personal', () => {
    const personal = new MUserDetail(row).toPersonal();

    expect(personal.nomper).toBe('Ana');
    expect(personal.apeper).toBe('Pérez');
    expect(personal.coreleper).toBe('ana@test.com');
    expect(personal.telmovper).toBe('04140000000');
    expect(personal.fecnacper).toBe('1990-05-05');
  });

  it('turnToInterface() no expone la contraseña', () => {
    const user = new MUserDetail(row);
    user.password = 'secreta';

    expect(user.turnToInterface().pwdusu).toBeUndefined();
  });

  it('marca isNew cuando no recibe fila', () => {
    expect(new MUserDetail().isNew).toBe(true);
  });
});
