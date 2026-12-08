# @sigespv5/sigesp-core

Core compartido de SIGESP para Angular 22.

## Alcance

La API pública se limita al dominio de Seguridad (SSS) y a las utilidades
compartidas: sesión, cifrado AES, notificaciones, diálogos y `SharedModule`.
No incluye modelos ni servicios de CFG, CXP, RPC, SCB, SCG, SFV, SIV, SNO, SOC,
SPG ni STB.

## Requisitos

- Node 22.22.3+, 24.15+ o 26+
- Angular 22
- Acceso al registry privado del equipo

## Instalación

`.npmrc` del proyecto consumidor:

```
@sigespv5:registry=https://registry.npmjs.org/
```

Autenticación (una vez por máquina):

```powershell
npm login
```

Instalación (línea 5.x, Angular 22):

```powershell
npm install @sigespv5/sigesp-core@5.0.0
```

Si el módulo sigue en Angular 20, usar la línea anterior del paquete antiguo:

```powershell
npm install @emiliocj18/sigesp-core@4.0.0
```

## Uso

```ts
import { MUsuario, MUsuarioSistema, IResponse } from '@sigespv5/sigesp-core';
```

Importa `SharedModule` para disponer de los componentes y del pipe:

```ts
import { SharedModule } from '@sigespv5/sigesp-core';

@NgModule({
  imports: [SharedModule],
})
export class MiModulo {}
```

## Cifrado (breaking change en 5.0.0)

`SigespService.EncryptData()` y `DecryptData()` ya no llevan la clave AES en el
código. El consumidor debe proveer `SIGESP_CRYPTO_CONFIG` en el módulo raíz:

```ts
import { SIGESP_CRYPTO_CONFIG } from '@sigespv5/sigesp-core';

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

`showToastSuccess()` y `showToastError()` ahora usan `MatSnackBar`. Para
personalizar el color, define en los estilos globales del consumidor:

```scss
.sigesp-snackbar-success {
  --mdc-snackbar-container-color: #2e7d32;
}

.sigesp-snackbar-error {
  --mdc-snackbar-container-color: #c62828;
}
```

## Cambios 5.0.0

- Angular 22 y TypeScript 6.
- `ngx-toastr` eliminado del paquete; las notificaciones usan `MatSnackBar`.
- `AppModule`/`AppComponent` eliminados de la API pública. Usa `SharedModule`.
- Clave e IV AES fuera del código (`SIGESP_CRYPTO_CONFIG`).
- `@angular/animations` ya no es dependencia.

## Notas

- Paquete privado del equipo.
- Aún no publicado en el registry; el nombre definitivo es `@sigespv5/sigesp-core`.
- No incluye sourcemaps.
