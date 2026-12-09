# Changelog

## 6.0.0 - Adaptación a SigespV5

### Breaking changes

- **`sss_*` alineado al esquema SigespV5.** `id_empresa` sale de los modelos de
  tablas hijas: `MLog`, `IRights` y `MUsuarioSistema.dataInterface()` ya no lo
  envían. Solo se conserva donde la columna existe (`sss_usuario`,
  `sss_grupo`, `sss_config`, `sss_permiso_interno`).
- **Nombres canónicos de columna.** `IRights.ejecutar__procesar_` pasa a
  `ejecutar` y `enviar__correo_` a `enviar`; `IUserPermit.id_permiso` pasa a
  `id_permiso_interno`; `MUsuarioSistema.estausSistema` pasa a `estSistema`.
- **`IComponent`**: la clave de transporte `new` se reemplaza por `isNew`
  (boolean) y se mapea la columna real `visible`.
- **`SigespService.getSistemas()`** ahora consume `GET /queries/sss/sistemas`
  (JSON plano de Nest) y devuelve `Observable<MUsuarioSistema[]>`; ya no
  envuelve en `IResponse` ni entrega `MSistema[]`.
- **`SigespService.getJsonMenu(sistema)`** consume `GET /queries/sss/menu` y ya
  no recibe `id_usuario`: el backend lo resuelve desde el JWT.
- **`getPerfilSistema()` eliminado** (duplicaba `getSistemas()`).
  `getPerfilNoComponent()` queda obsoleto y delega en `getJsonMenu()`.
- **`MUserDetail`** separa proyecciones: `toUsuario()` (`sss_usuario`),
  `toPersonal()` (`sno_personal`) y `turnToInterface()` (lectura con JOIN). La
  contraseña deja de transportarse en las lecturas.
- **Angular Material eliminado del core.** Se retiraron `MatDialog` y
  `MatSnackBar`, junto con los diálogos `Catalogo`, `CatalogoDobleInput`,
  `Confirm`, `TableSelect` y `customPaginator`. `SharedModule` solo exporta
  `IconComponent` e `IsoCurrencyPipe`.
- **Métodos de UI eliminados:** `showToastSuccess()`, `showToastError()`,
  `openDialogMultiSelect()`, `openDialogConfirm()`, `openCatalogoGenerico()` y
  `openCatalogoDosInputs()`. El consumidor provee toasts y diálogos propios.

### Otros cambios

- `MRights` usa `id_derecho_usuario` / `id_derecho_grupo`, admite flags
  `smallint` y normaliza `id_padre` a `0`.
- `MSistema` expone `id_sistema`, `dataInterface()` ya no invierte
  `codsis`↔`nomsis`, y `MUsuarioSistema` toma la URL de `SSO_MODULE_URLS`.
- `MGroup` y `MConfigSSS` incorporan `idEmpresa` (`NOT NULL` en V5).
  `MConfigSSS` gana `interface()`.
- `getHttpHeaders()` falla explícitamente sin sesión; `saveUser()` ya no
  persiste la contraseña de la conexión en `sessionStorage`.
- `MUsuario` queda marcado `@deprecated`: con Nest la identidad sale de
  `POST /login/connect` + JWT.
- Specs de mapeo fila→modelo para `MRights`, `MComponent`, `MUserDetail`,
  `MSistema` y `MUsuarioSistema`.
- Endpoints sin equivalente en Nest (`config`, `componentes`, `derechos`,
  `log`, `usuarios/:id`) quedan marcados `@deprecated` sobre el contrato legado.

## 5.0.0 - Limpieza de alcance y Angular 22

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

- Limpieza de alcance: la API pública se reduce al dominio de Seguridad (SSS) y
  a las utilidades compartidas. Se eliminan modelos, interfaces y métodos de
  CFG, CXP, RPC, SCB, SCG, SFV, SIV, SNO, SOC, SPG y STB.
- `@angular/animations` deja de ser dependencia del paquete.
- `@angular/platform-browser` pasa a ser peer dependency.
- Tipados publicados en `types/` (ng-packagr 22).
- Tests de la biblioteca migrados a Vitest.

## 4.0.0 — Angular 20

- Port completo a Angular 20 con arquitectura NgModule.
- Publicado con `latest` para módulos en Angular 20.
