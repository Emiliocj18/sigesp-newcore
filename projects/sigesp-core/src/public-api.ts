/*
 * Public API Surface of sigesp
 */

// Servicios
export * from './lib/sigesp.service';
export { SIGESP_CRYPTO_CONFIG, SigespCryptoConfig } from './lib/core/tokens/sigesp-crypto.config';

// Modelo base
export { MBasicModel } from './lib/core/models/basic-model.model';

// Componentes y utilidades compartidas
export { SharedModule } from './lib/shared/shared.module';
export { CatalogoComponent } from './lib/shared/components/catalogo/catalogo.component';
export { CatalogoDobleInputComponent } from './lib/shared/components/catalogo-doble-input/catalogo-doble-input.component';
export { ConfirmComponent } from './lib/shared/components/confirm/confirm.component';
export { IconComponent } from './lib/shared/components/icon/icon.component';
export { TableSelectComponent } from './lib/shared/components/table-select/table-select.component';
export { IsoCurrencyPipe } from './lib/shared/pipes/iso-currency.pipe';
export { customPaginator } from './lib/shared/material/customPaginator';

// Modelos SSS
export { MUsuario } from './lib/core/models/SSS/user.model';
export { MUserDetail, IUserPersonal } from './lib/core/models/SSS/userDetail.model';
export { MRights } from './lib/core/models/SSS/userRights.model';
export { MUserPermit } from './lib/core/models/SSS/userPermit.model';
export { MGroup } from './lib/core/models/SSS/group.model';
export { MSistema, MUsuarioSistema } from './lib/core/models/SSS/sistema';
export { MComponent } from './lib/core/models/SSS/component.model';
export { MLog } from './lib/core/models/SSS/log.model';
export { MConfigSSS } from './lib/core/models/SSS/securityConfiguration.model';

// Interfaces SSS
export {
    IConfigSSS,
    IUserDetail,
    IGroup,
    IComponent,
    IRights,
    IUserPermit,
    ILog,
    Flag,
} from './lib/core/interfaces/Seguridad';
export { ISistema, IUsuarioSistema, IUsuarioSistemaInput, IModuloSistemaResumen } from './lib/core/interfaces/Sistema';
export { IConexion } from './lib/core/interfaces/Usuario';
export { IResponse } from './lib/core/interfaces/Response';
