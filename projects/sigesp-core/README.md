# @emiliocj18/sigesp-core

Core compartido de SIGESP para Angular 22.

## Alcance

La API pública se limita al dominio de Seguridad (SSS), el cifrado AES y las
utilidades compartidas (`SharedModule`, `IconComponent`, `IsoCurrencyPipe`).
No incluye sesión, notificaciones ni diálogos: eso lo aporta el consumidor
(`@sigespv5/sso` y sus propios componentes).
No incluye modelos ni servicios de CFG, CXP, RPC, SCB, SCG, SFV, SIV, SNO, SOC,
SPG ni STB.

## Requisitos

- Node 22.22.3+, 24.15+ o 26+
- Angular 22
- Acceso al registry privado del equipo

## Instalación

El paquete se publica en **GitHub Packages** mientras se valida. `.npmrc` del
proyecto consumidor:

```
@emiliocj18:registry=https://npm.pkg.github.com/
```

El token va en el `.npmrc` del usuario (una vez por máquina), nunca en el repo:

```
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

El PAT necesita el permiso `read:packages` (y `write:packages` para publicar).

Instalación (línea 6.x, Angular 22). Mientras la 6.0.0 no sea final, instala la rc:

```powershell
npm install @emiliocj18/sigesp-core@6.0.0-rc.1
```

Si el módulo sigue en Angular 20, usar la línea 4.x/5.x publicada en GitHub
Packages.

## Uso

```ts
import { MUsuario, MUsuarioSistema, IResponse } from '@emiliocj18/sigesp-core';
```

Importa `SharedModule` para disponer de los componentes y del pipe:

```ts
import { SharedModule } from '@emiliocj18/sigesp-core';

@NgModule({
  imports: [SharedModule],
})
export class MiModulo {}
```

## Cifrado (breaking change en 5.0.0)

`SigespService.EncryptData()` y `DecryptData()` ya no llevan la clave AES en el
código. El consumidor debe proveer `SIGESP_CRYPTO_CONFIG` en el módulo raíz:

```ts
import { SIGESP_CRYPTO_CONFIG } from '@emiliocj18/sigesp-core';

@NgModule({
  providers: [
    {
      provide: SIGESP_CRYPTO_CONFIG,
      useValue: {
        key: environment.cryptoKey, // 16 caracteres
        iv: environment.cryptoIv,   // 16 caracteres
      },
    },
  ],
})
export class AppModule {}
```

Si el token no está configurado, `EncryptData()`/`DecryptData()` lanzan un error
explícito. Las claves deben venir de configuración de despliegue, nunca del
repositorio.

## Notificaciones

El core ya no depende de Angular Material. `showToastSuccess()` y
`showToastError()` se eliminaron junto con `MatSnackBar`: cada consumidor define
su propio sistema de toasts (por ejemplo, con Tailwind).

`IconComponent` usa la fuente `material-icons`, que debe cargar el consumidor.

## Contrato PHP retirado (6.0.0)

El core ya no habla con `/dao/*.php`. Si vienes de 5.x, esta tabla resume qué
usar en su lugar:

| Antes | Ahora |
|---|---|
| `sigesp.currentComponent` | estado de navegación del módulo |
| `sigesp.getConfigSSS()` | `GET /queries/sss/config` |
| `sigesp.getComponents(..., true)` | `GET /queries/sss/menu?sistema=SSS` |
| `sigesp.getUserById(id)` | `GET /queries/sss/usuarios` |
| `sigesp.userHasRights(...)` | `GET /queries/sss/derechos` |
| `sigesp.log(body)` | auditoría en el backend |
| `sigesp.getPerfilNoComponent(s)` | `sigesp.getJsonMenu(s)` |
| `sigesp.saveUser()`, `getUser()`, `init()`, `isLogged()` | `@sigespv5/sso` |
| `sigesp.URL`, `usuarioActivo`, `getHttpHeaders()` | `environment.apiUrl` + `ssoInterceptor` |

`URL`, `usuarioActivo`, `setUrl()`, `getServer()` y `getHttpHeaders()` siguen
existiendo marcados `@deprecated`; se retiran en 7.0.0. `URL` y `usuarioActivo`
son getters/setters, y `clearSession()` los limpia en el logout.

### Modelos

- `MUserDetail.identification` desaparece: usa `cedula`.
- `MComponent.type` es `0 | 1` y `interface()` lanza error si falta
  `nomintcom`, `url` o el `tipo` no es 0/1.
- `MRights.interface()` emite `children`, `icono` y `nomcom`.
- `MUsuario.getInterface()` no devuelve `token` ni `conexionDB.password`.
- `IConexionDB.gestor` es `IGestor` (`{ nombrebase, l_usuario }`).

## Cambios 6.0.0 - esquema SigespV5

Adapta modelos y servicio al esquema nuevo y al contrato JSON plano de Nest.
Es un breaking change: cambian nombres de propiedades públicas y firmas del
servicio.

- `id_empresa` sale de los modelos de tablas hijas (`MLog`, `IRights`,
  `MUsuarioSistema`).
- `IRights`: `ejecutar__procesar_`→`ejecutar`, `enviar__correo_`→`enviar`,
  `id`→`id_derecho_usuario`/`id_derecho_grupo`.
- `IComponent`: `new`→`isNew` y se mapea `visible`.
- `IUserPermit`: `id_permiso`→`id_permiso_interno` + `id_empresa`,
  `id_enterprise`, `perfiscal`, `tippro`.
- `getSistemas()` → `GET /queries/sss/sistemas`, `Observable<MUsuarioSistema[]>`.
- `getJsonMenu(sistema)` → `GET /queries/sss/menu` (el usuario sale del JWT).
- `getPerfilSistema()` eliminado; `getPerfilNoComponent()` obsoleto.
- Angular Material eliminado del core: se retiraron `MatDialog`, `MatSnackBar`,
  los diálogos `Catalogo`/`CatalogoDobleInput`/`Confirm`/`TableSelect` y
  `customPaginator`. `SharedModule` solo exporta `IconComponent` e `IsoCurrencyPipe`.
- `showToastSuccess()`, `showToastError()`, `openDialogMultiSelect()`,
  `openDialogConfirm()`, `openCatalogoGenerico()` y `openCatalogoDosInputs()`
  eliminados. El consumidor provee sus propios toasts y diálogos.

### Modelo ↔ columna

| Modelo | Tabla(s) | Notas |
|---|---|---|
| `MSistema` | `sss_sistema` | incluye `id_sistema` (serial) |
| `MUsuarioSistema` | `sss_usuario_sistema` + `sss_sistema` | `url` la resuelve el backend desde `SSO_MODULE_URLS`, no `accsis` |
| `MComponent` | `sss_componentes` | `id_component` serial, `visible` smallint |
| `MRights` | `sss_derechos_usuario` / `sss_derechos_grupo` | flags `smallint`, `id_padre` default `0` |
| `MGroup` | `sss_grupo` + `sss_grupo_usuario` | `id_empresa` NOT NULL |
| `MUserDetail` | `sss_usuario` (+ `sno_personal` por JOIN) | `toUsuario()` / `toPersonal()` |
| `MUserPermit` | `sss_permiso_interno` | `tippro` con CHECK |
| `MConfigSSS` | `sss_config` | `id_empresa` NOT NULL |
| `MLog` | `sss_log` | `feclog` date, `fecsys` timestamp |
| `MUsuario` | — | obsoleto: payload de sesión del PHP legado |

## Cambios 5.0.0

- Angular 22 y TypeScript 6.
- `ngx-toastr` eliminado del paquete; las notificaciones usan `MatSnackBar`.
- `AppModule`/`AppComponent` eliminados de la API pública. Usa `SharedModule`.
- Clave e IV AES fuera del código (`SIGESP_CRYPTO_CONFIG`).
- `@angular/animations` ya no es dependencia.

## Notas

- Paquete privado del equipo.
- Publicado en GitHub Packages como `@emiliocj18/sigesp-core`.
- Cuando las pruebas en `local_home1` y `sigesp_module_template` pasen, se
  publicará la misma fuente en npmjs.
- No incluye sourcemaps.
