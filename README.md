# sigesp-core

Biblioteca compartida de SIGESP (`@sigespv5/sigesp-core`).

## Líneas publicadas

| Paquete | Versión | Angular | Uso |
|---|---|---|---|
| `@sigespv5/sigesp-core` | `6.0.0` | 22 | `local_home` y módulos en Angular 22 |
| `@emiliocj18/sigesp-core` | `4.0.0` | 20 | Módulos aún en Angular 20 (paquete anterior) |

La versión `6.0.0` adapta los modelos y el servicio al esquema `SigespV5` y al
contrato del backend Nest. Es un breaking change respecto de `5.0.0`; ver
`CHANGELOG.md`. Aún no se ha publicado en el registry del equipo.

## Alcance

La biblioteca contiene únicamente el dominio de Seguridad (SSS) y las
utilidades compartidas (sesión, cifrado, notificaciones y diálogos). No incluye
modelos de CFG, CXP, RPC, SCB, SCG, SFV, SIV, SNO, SOC, SPG ni STB.

## Requisitos

- Node 22.22.3+, 24.15+ o 26+
- npm 11+

## Comandos

```powershell
npm install          # instalar dependencias
npm run build        # compilar la biblioteca en dist/sigesp-core
npm test             # tests con Vitest
npm run pack         # empaquetar dist/sigesp-core
```

## Publicación

```powershell
npm run build
npm publish ./dist/sigesp-core
```

La visibilidad (`public` o `restricted`) se define al montar el registry del
equipo. Mientras no se publique, el consumo local sigue siendo por tarball.

## Estructura

- `projects/sigesp-core/src/lib/core`: modelos, interfaces, tokens y utilidades.
- `projects/sigesp-core/src/lib/shared`: componentes y módulos de Material.
- `projects/sigesp-core/src/lib/sigesp.service.ts`: servicio principal.

## Documentación de uso

Ver `projects/sigesp-core/README.md`.
