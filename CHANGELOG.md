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
- **`getPerfilSistema()` y `getPerfilNoComponent()` eliminados.**
  `getJsonMenu(sistema)` es la única entrada del menú.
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
- `getHttpHeaders()` falla explícitamente sin `URL` o sin token.
- **`saveUser()`, `getUser()`, `init()` e `isLogged()` eliminados:** el core ya
  no lee ni escribe `sessionStorage['user']`.
- **`MUsuario` queda `@deprecated`**: con Nest la identidad sale de
  `POST /login/connect` + `@sigespv5/sso`. `getInterface()` ya no devuelve
  `token` ni `conexionDB.password`.
- Specs de mapeo fila→modelo para `MRights`, `MComponent`, `MUserDetail`,
  `MSistema`, `MUsuario` y `SigespService`.

### Retiro del contrato PHP

Ningún consumidor (`local_home1`, `sigesp_module_template`) usaba estos
miembros, así que el core deja de arrastrar el contrato PHP:

| Eliminado | Sustituto |
|---|---|
| `SigespService.currentComponent` | estado de navegación del consumidor |
| `getConfigSSS()` | `GET /queries/sss/config` (Bloque 2) |
| `getComponents()` | `GET /queries/sss/menu` |
| `getUserById()` | `GET /queries/sss/usuarios` |
| `userHasRights()` | `GET /queries/sss/derechos` (Bloque 2) |
| `log()` | interceptor de auditoría en Nest (Bloque 2) |
| `getIPAddress()`, `setIpAdress()`, `getIpAdress()` | no aplica |
| `saveUser()`, `getUser()`, `init()`, `isLogged()` | `@sigespv5/sso` |

Quedan **deprecados** (se retiran en 7.0.0): `URL`, `usuarioActivo`,
`setUrl()`, `getServer()` y `getHttpHeaders()`. El consumidor usa
`environment.apiUrl` y el `ssoInterceptor` del kit SSO.

`URL` y `usuarioActivo` ahora son getters/setters sobre campos privados.
`setUrl()` normaliza la barra final y `clearSession()` deja el servicio sin
usuario ni URL (llámalo en el logout o al cambiar de tenant).

### Modelos

- `IGestor` tipa `IConexionDB.gestor` (`{ nombrebase, l_usuario }`); ya no hace
  falta `as unknown as string`.
- `IUsuario.conexionDB` y `IConexionDB.password` pasan a opcionales.
- `MUserDetail.identification` se elimina: `cedula` es la única fuente.
- `MComponent.type` es `ComponentType` (`0 = acción`, `1 = menú`) y
  `interface()` valida `nomintcom`, `url` y `tipo` antes de serializar.
- `MRights.interface()` vuelve a emitir `children`, `icono` y `nomcom`.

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
