import { MRights } from './userRights.model';
import { IRights } from '../../interfaces/Seguridad';

const row: IRights = {
  id_derecho_usuario: 25,
  id_usuario: 7,
  id_component: 460,
  codsis: 'SSS',
  codusu: 'ADMINISTRADOR',
  id_padre: 0,
  administrador: '1',
  insertar: '1',
  actualizar: '0',
  consultar: '1',
  eliminar: '0',
  anular: '0',
  descargar: '0',
  ejecutar: '1',
  enviar: '0',
  imprimir: '1',
  visible: '1',
  aprobar: '0',
  revaprobar: '0',
  anular_sc: '0',
  revanular_sc: '0',
  contabilizar: '0',
  revcontabilizar: '0',
  anular_c: '0',
  revanular_c: '0',
} as IRights;

describe('MRights', () => {
  it('mapea las columnas canónicas ejecutar y enviar', () => {
    const rights = new MRights(row);

    expect(rights.executeProcess).toBe(true);
    expect(rights.sendEmail).toBe(false);
  });

  it('toma el id de id_derecho_usuario o id_derecho_grupo', () => {
    expect(new MRights(row).id).toBe(25);

    const groupRow = { ...row, id_derecho_usuario: undefined, id_derecho_grupo: 8 } as IRights;
    expect(new MRights(groupRow).id).toBe(8);
  });

  it('normaliza los flags smallint del backend Nest', () => {
    const rights = new MRights({ ...row, ejecutar: 1, consultar: 0 } as unknown as IRights);

    expect(rights.executeProcess).toBe(true);
    expect(rights.get).toBe(false);
  });

  it('usa children vacío cuando la fila no trae hijos', () => {
    const rights = new MRights({ ...row, children: undefined } as IRights);

    expect(rights.children).toEqual([]);
  });

  it('interface() no envía id_empresa y deja id_padre en 0', () => {
    const result = new MRights(row).interface() as IRights & { id_empresa?: unknown };

    expect(result.id_padre).toBe(0);
    expect(result.id_empresa).toBeUndefined();
    expect(result.ejecutar).toBe('1');
    expect(result.codusu).toBe('ADMINISTRADOR');
    expect(result.id_derecho_usuario).toBeUndefined();
  });

  it('marca isNew cuando no recibe fila', () => {
    expect(new MRights().isNew).toBe(true);
  });

  it('interface() conserva el árbol y los metadatos del componente', () => {
    const rights = new MRights({
      ...row,
      icono: 'group',
      nomcom: 'Usuarios',
      children: [{ ...row, id_component: 461, id_padre: 460 }],
    });

    const result = rights.interface();

    expect(result.icono).toBe('group');
    expect(result.nomcom).toBe('Usuarios');
    expect(result.children?.length).toBe(1);
    expect(result.children?.[0].id_component).toBe(461);
  });

  it('interface() devuelve children vacío cuando no hay hijos', () => {
    expect(new MRights(row).interface().children).toEqual([]);
  });
});
