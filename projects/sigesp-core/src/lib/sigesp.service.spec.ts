import '@angular/compiler';
import { HttpClient } from '@angular/common/http';
import { SigespService } from './sigesp.service';
import { MUsuario } from './core/models/SSS/user.model';

// Swal solo se usa en los helpers de UI; se evita cargarlo en entorno node.
vi.mock('sweetalert2', () => ({ default: { fire: () => Promise.resolve() } }));

const cryptoConfig = { key: '0123456789SIGESP', iv: 'SIGESP0123456789' };
const http = {} as HttpClient;

function createService(): SigespService {
  return new SigespService(http, cryptoConfig);
}

describe('SigespService', () => {
  it('getHttpHeaders() falla si no hay URL configurada', () => {
    expect(() => createService().getHttpHeaders()).toThrow(/URL no configurada/);
  });

  it('getHttpHeaders() falla si no hay sesión activa', () => {
    const service = createService();
    service.setUrl('http://localhost:3000');

    expect(() => service.getHttpHeaders()).toThrow(/No hay sesión activa/);
  });

  it('getHttpHeaders() usa el token del usuario activo', () => {
    const service = createService();
    service.setUrl('http://localhost:3000');

    const user = new MUsuario();
    user.token = 'jwt-abc';
    service.usuarioActivo = user;

    expect(service.getHttpHeaders().get('Authorization')).toBe('jwt-abc');
  });

  it('EncryptData() y DecryptData() hacen round-trip', () => {
    const service = createService();
    const encrypted = service.EncryptData('menu');

    expect(encrypted).not.toBe('menu');
    expect(service.DecryptData(encrypted)).toBe('menu');
  });

  it('getResponsePerfilToolbar() lee el bit pedido', () => {
    const service = createService();

    expect(service.getResponsePerfilToolbar('1011', 1)).toBe(false);
    expect(service.getResponsePerfilToolbar('1011', 3)).toBe(true);
  });

  it('setUrl() normaliza espacios y barra final', () => {
    const service = createService();
    service.setUrl('  http://localhost:3000/  ');

    expect(service.URL).toBe('http://localhost:3000');
    expect(service.getServer()).toBe('http://localhost:3000');
  });

  it('usuarioActivo conserva el usuario asignado', () => {
    const service = createService();
    const user = new MUsuario();
    user.token = 'abc';

    service.usuarioActivo = user;

    expect(service.usuarioActivo).toBe(user);
  });

  it('clearSession() deja el servicio sin usuario ni URL', () => {
    const service = createService();
    service.setUrl('http://localhost:3000');
    service.usuarioActivo = new MUsuario();

    service.clearSession();

    expect(service.usuarioActivo).toBeNull();
    expect(service.URL).toBe('');
    expect(service.getServer()).toBe('');
  });
});
