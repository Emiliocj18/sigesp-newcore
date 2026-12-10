import { MUserDetail } from './userDetail.model';
import { IUserDetail } from '../../interfaces/Seguridad';

const row: IUserDetail = {
  id_usuario: 7,
  id_empresa: 1,
  id_enterprise: 2,
  codusu: 'ADMINISTRADOR',
  estusu: 1,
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

  it('toUsuario() representa como 1900-01-01 las fechas sin valor', () => {
    const usuario = new MUserDetail().toUsuario();

    expect(usuario.fecblousu).toBe('1900-01-01');
    expect(usuario.feccampwd).toBe('1900-01-01');
    expect(usuario.fecregusu).toBeUndefined();
  });

  it('toUsuario() conserva las fechas de auditoría reales', () => {
    const usuario = new MUserDetail(row).toUsuario();

    expect(usuario.fecblousu).toBe('1900-01-01'); // `row` trae el centinela
    expect(usuario.feccampwd).toBe('2026-01-01');
    expect(usuario.fecregusu).toBe('2025-01-01');
  });

  it('interpreta el centinela 1900-01-01 como sin fecha de bloqueo', () => {
    const user = new MUserDetail(row);

    expect(user.blockDate).toBe('1900-01-01');
    expect(user.toUsuario().fecblousu).toBe('1900-01-01');
  });

  it('turnToInterface() emite el centinela y omite la fecha de alta sin valor', () => {
    const detalle = new MUserDetail({ codusu: 'X', estusu: 1 }).turnToInterface();

    expect(detalle.fecblousu).toBe('1900-01-01');
    expect(detalle.feccampwd).toBe('1900-01-01');
    expect(detalle.fecregusu).toBeUndefined();
  });

  it('mapea estusu 0 como inactivo', () => {
    const user = new MUserDetail({ ...row, estusu: 0 });

    expect(user.status).toBe(0);
    expect(user.toUsuario().estusu).toBe(0);
    expect(user.turnToInterface().estusu).toBe(0);
  });

  it('un usuario nuevo nace activo', () => {
    const user = new MUserDetail();

    expect(user.status).toBe(1);
    expect(user.toUsuario().estusu).toBe(1);
    expect(user.turnToInterface().estusu).toBe(1);
  });

  it('normaliza un estusu invalido a inactivo', () => {
    const user = new MUserDetail({ ...row, estusu: 2 } as unknown as IUserDetail);

    expect(user.status).toBe(0);
    expect(user.toUsuario().estusu).toBe(0);
  });

  it('usa cedper como única fuente de la cédula', () => {
    expect(new MUserDetail(row).cedula).toBe('V123');
  });

  it('cae a cedusu cuando no hay cedper', () => {
    const user = new MUserDetail({ ...row, cedper: undefined });

    expect(user.cedula).toBe('V123');
  });

  it('deja la cédula vacía cuando no hay ninguna de las dos', () => {
    const user = new MUserDetail({ ...row, cedper: undefined, cedusu: undefined });

    expect(user.cedula).toBe('');
  });

  it('no expone identification (se unificó en cedula)', () => {
    const user = new MUserDetail(row) as MUserDetail & { identification?: unknown };

    expect(user.identification).toBeUndefined();
  });

  it('turnToInterface() emite cedusu con la cédula', () => {
    const detalle = new MUserDetail({ ...row, cedper: 'V999', cedusu: 'V123' }).turnToInterface();

    expect(detalle.cedusu).toBe('V999');
    expect(detalle.cedper).toBe('V999');
  });
});
