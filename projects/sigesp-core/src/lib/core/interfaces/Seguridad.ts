// 0/1 tal como lo entrega el PHP legado ('0'/'1') y el backend Nest (smallint).
export type Flag = '0' | '1' | 0 | 1;

/** Estado del usuario: 1 = activo, 0 = inactivo. */
export type Estusu = 0 | 1;

/** Naturaleza del componente (`sss_componentes.tipo`): 0 = acción, 1 = menú/padre. */
export type ComponentType = 0 | 1;

export interface IConfigSSS {
    id_empresa: number | string;
    id_sss: number | string;
    tiemaxesp: number | string;
    nromaxclvinv: number | string;
    blousuclvinv: number | string;
}

/**
 * Contrato de `sss_usuario`. Las columnas propias son obligatorias; los campos
 * derivados por JOIN con `sno_personal` (nomusu, apeusu, cedusu, emausu,
 * telusu, fecnac, cedper) o `cfg_lineenterprise` (id_enterprise) solo llegan en
 * lecturas.
 */
export interface IUserDetail {
    id_usuario?: number | string;
    id_empresa?: number | string;
    codusu: string;
    estusu: Estusu;
    fecblousu?: string;
    feccampwd?: string;
    fecregusu?: string;
    fotusu?: string;
    obsusu?: string;
    usuadm?: number | string;
    ultcon?: string;
    id_personal?: number | string;
    /** Solo escritura: nunca se devuelve al cliente. */
    pwdusu?: string;
    derechos?: IRights[];

    // Derivados por JOIN
    id_enterprise?: number | string;
    nomusu?: string;
    apeusu?: string;
    cedusu?: string;
    emausu?: string;
    telusu?: string;
    fecnac?: string;
    cedper?: string;
}

export interface IGroup {
    id_empresa: number | string;
    id_grupo: number | string;
    codgru: string;
    nomgru: string;
    estgru: string;
    obsgru: string;
    usuarios?: IUserDetail[];
    eliminados?: IUserDetail[];
    derechos?: IRights[];
}

export interface IComponent {
    id_component?: number | string | null;
    codsis: string;
    nomcom: string;
    nomintcom: string;
    url: string;
    tipo: number | string;
    icono: string;
    orden: number | string;
    id_padre?: number | string | null;
    visible?: number | string;
    children?: IComponent[];
    isNew?: boolean;
}

export interface IRights {
    id_derecho_usuario?: number;
    id_derecho_grupo?: number;
    id_usuario?: number;
    id_grupo?: number;
    id_component: number;
    codsis: string;
    /** NOT NULL en `sss_derechos_usuario`; redundante para auditoría. */
    codusu?: string;
    administrador: Flag;
    insertar: Flag;
    actualizar: Flag;
    consultar: Flag;
    eliminar: Flag;
    anular: Flag;
    descargar: Flag;
    ejecutar: Flag;
    enviar: Flag;
    imprimir: Flag;
    visible: Flag;
    aprobar: Flag;
    revaprobar: Flag;
    anular_sc: Flag;
    revanular_sc: Flag;
    contabilizar: Flag;
    revcontabilizar: Flag;
    anular_c: Flag;
    revanular_c: Flag;
    /** `sss_derechos_*`: NOT NULL DEFAULT 0 */
    id_padre?: number | string | null;
    /** Metadatos de lectura del componente; no son columnas del derecho. */
    children?: IRights[];
    icono?: string;
    nomcom?: string;
}

export interface IUserPermit {
    codsis: string;
    codintper: string;
    activo: Flag;
    id_permiso_interno?: number;
    id_usuario?: number | string | null;
    id_empresa: number;
    id_enterprise: number;
    perfiscal: number;
    tippro: string;
    nomusu?: string | null;
    apeusu?: string | null;
    codusu?: string | null;
    descripcion?: string;
    id_record?: number | string;
    isNew?: boolean;
}

export interface ILog {
    id_usuario: number;
    id_component: number;
    codsis: string;
    evento: string;
    deslog: string;
    equlog: string;
    /** `sss_log.fecsys`: timestamp */
    fecsys?: string;
    /** `sss_log.feclog`: date */
    feclog?: string;
    id_log?: number | string;
}
