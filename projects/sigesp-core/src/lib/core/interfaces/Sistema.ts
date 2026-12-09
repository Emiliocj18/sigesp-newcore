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

export interface IUsuarioSistema {
    /** Lo aporta el JOIN del backend o el JWT, no `sss_usuario_sistema`. */
    id_empresa?: number;
    id_usuario: number;
    codsis: string;
    nomsis: string;
    estsis: string;
    imgsis: string;
    /** Código de acción legado de `sss_sistema.accsis`; no es una URL. */
    accsis: string | null;
    tipsis: number;
    /** URL del módulo resuelta por entorno (SSO_MODULE_URLS), no `accsis`. */
    url?: string | null;
}
