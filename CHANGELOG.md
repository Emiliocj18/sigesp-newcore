# Changelog

## Unreleased

- Paquete renombrado a `@sigespv5/sigesp-core`. Se conserva la versión `5.0.0`
  y no hay cambios funcionales.
- **Limpieza de alcance (breaking change).** La API pública se reduce al dominio
  de Seguridad (SSS) y a las utilidades compartidas. Se eliminan modelos,
  interfaces y métodos de CFG, CXP, RPC, SCB, SCG, SFV, SIV, SNO, SOC, SPG y
  STB. Se conservan los modelos SSS (`MUsuario`, `MUserDetail`,
  `MUsuarioSistema`, `MGroup`, `MComponent`, `MRights`, `MUserPermit`, `MSistema`,
  `MLog`, `MConfigSSS`), `SIGESP_CRYPTO_CONFIG`, `SharedModule` y los helpers de
  sesión, cifrado, notificaciones y diálogos.
- El artefacto `5.0.0` se regeneró; los consumidores deben reinstalar el tarball
  (la versión no cambió).

## 5.0.0 - Angular 22

### Breaking changes

- **Angular 22 / TypeScript 6.0.** Peers suben a `^22` para Angular, CDK y
  Material. Un módulo en Angular 20 debe seguir usando `4.0.0`.
- **`ngx-toastr` eliminado.** `showToastSuccess()` y `showToastError()` ahora
  usan `MatSnackBar`. `ToastrModule.forRoot()` ya no se necesita en la app.
- **`AppModule` y `AppComponent` eliminados de la API pública.** Importa
  `SharedModule` directamente.
- **Cifrado sin claves en el código.** `EncryptData()`/`DecryptData()` leen la
  clave y el IV desde el token `SIGESP_CRYPTO_CONFIG`. Sin el token lanzan un
  error explícito.

### Otros cambios

- `@angular/animations` deja de ser dependencia del paquete.
- `@angular/platform-browser` pasa a ser peer dependency.
- Tipados publicados en `types/` (ng-packagr 22).
- Tests de la biblioteca migrados a Vitest.

## 4.0.0 — Angular 20

- Port completo a Angular 20 con arquitectura NgModule.
- Publicado con `latest` para módulos en Angular 20.
