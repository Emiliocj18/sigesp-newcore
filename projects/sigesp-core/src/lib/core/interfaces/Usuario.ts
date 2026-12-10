export interface IConexion {
    servidor: string,
    usuario: IUsuario
}

export interface IUsuario {
    id_enterprise:string,
    nombre: string,
    apellido: string,
    /** @deprecated El módulo no recibe credenciales de BD; el SSO es la fuente. */
    conexionDB?: IConexionDB,
    empresa: IEmpresa,
    /** @deprecated El token lo gestiona `@sigespv5/sso`; no se serializa. */
    token?: string,
    foto: string,
    id_usuario: string,
    procede?: string,
    codsis?: string,
    nomina?:string,
    periodo?:string,
    carpeta?:string,
    sistema?:string,
    fuente?:string,
}

/** Gestor de base de datos del tenant, tal como lo entrega el backend. */
export interface IGestor {
    nombrebase: string,
    l_usuario: string,
    [key: string]: unknown
}

export interface IConexionDB {
    baseDeDatos: string,
    baseDeDatosHR: string,
    baseDeDatosMig: string,
    gestor: IGestor | null,
    login: string,
    nombre: string,
    /** @deprecated Nunca se persiste ni se devuelve al cliente. */
    password?: string,
    puerto: string,
    servidor: string
}

export interface IEmpresa {
    id: number,
    periodoFiscal: string,
    finPeriodoFiscal:string,
    titulo: string
    presupuesto?:string,
}

export interface ModuleTab{
    name: string,
    win: Window,
    href: string
  }
  
  export interface ModuleTabRoute{
    name: string,
    icon?: string,
    url: string,
    href?: string,
    children?: ModuleTabRoute[]
    externalLink?: boolean
  }
