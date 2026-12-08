import { MComponent } from './component.model';
import { IComponent } from '../../interfaces/Seguridad';

const row: IComponent = {
  id_component: '460',
  codsis: 'SSS',
  nomcom: 'Usuarios',
  nomintcom: 'usuarios',
  url: '/sss/usuarios',
  tipo: '0',
  icono: 'group',
  orden: '3',
  id_padre: '12',
  visible: 1,
  children: [],
};

describe('MComponent', () => {
  it('mapea las columnas reales de sss_componentes', () => {
    const component = new MComponent(row);

    expect(component.id).toBe(460);
    expect(component.fatherId).toBe(12);
    expect(component.order).toBe(3);
    expect(component.visible).toBe(true);
  });

  it('trata id_padre vacío como raíz (0/null)', () => {
    const component = new MComponent({ ...row, id_padre: '' });

    expect(component.fatherId).toBeNull();
    expect(component.interface().id_padre).toBeNull();
  });

  it('mapea visible = 0 desde smallint', () => {
    expect(new MComponent({ ...row, visible: 0 }).visible).toBe(false);
  });

  it('respeta visible por defecto cuando la fila no lo trae', () => {
    expect(new MComponent({ ...row, visible: undefined }).visible).toBe(true);
  });

  it('interface() usa isNew en vez de la clave new', () => {
    const result = new MComponent(row).interface() as IComponent & { new?: unknown };

    expect(result.isNew).toBe(false);
    expect(result.new).toBeUndefined();
    expect(result.id_component).toBe(460);
    expect(result.visible).toBe(1);
  });

  it('marca isNew y omite id_component cuando no hay datos', () => {
    const result = new MComponent().interface();

    expect(result.isNew).toBe(true);
    expect(result.id_component).toBeNull();
  });
});
