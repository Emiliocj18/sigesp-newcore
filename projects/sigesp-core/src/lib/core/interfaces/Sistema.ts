import { IUserDetail } from './Seguridad';

// `sss_sistema`: id_sistema es serial en V5 y `usuarios` solo llega cuando el
// origen lo resuelve por JOIN.
export interface ISistema {
    id_sistema?: number;
    codsis: string;
    nomsis: string;
    estsis: string;
    imgsis: string;
    accsis?: string;
    tipsis?: number;
    usuarios?: IUserDetail[];
    eliminados?: IUserDetail[];
}

/** Contrato de `GET /queries/sss/sistemas`: fila completa que devuelve Nest. */
export interface IUsuarioSistema {
    /** Lo aporta el JOIN del backend o el JWT, no `sss_usuario_sistema`. */
    id_empresa?: number;
    id_usuario: number;
    /** Identidad del módulo; siempre presente. */
    codsis: string;
    nomsis: string;
    estsis: string;
    imgsis: string | null;
    /** Código de acción legado de `sss_sistema.accsis`; no es una URL. */
    accsis: string | null;
    tipsis: number;
    /** URL del módulo resuelta por entorno (SSO_MODULE_URLS), no `accsis`. */
    url: string | null;
}

/** Entrada de `MUsuarioSistema`: solo exige la identidad del módulo. */
export type IUsuarioSistemaInput =
    Partial<IUsuarioSistema> & Pick<IUsuarioSistema, 'codsis'>;

/** Vista mínima para tarjetas de menú o home. */
export type IModuloSistemaResumen =
    Pick<IUsuarioSistema, 'codsis' | 'nomsis' | 'imgsis' | 'url'>;
