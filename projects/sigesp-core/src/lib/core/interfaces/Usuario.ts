  export interface IConexion {
    servidor: string,
    usuario: IUsuario
}

export interface IUsuario {
    id_enterprise:string,
    nombre: string,
    apellido: string,
    conexionDB: IConexionDB,
    empresa: IEmpresa,
    token: string,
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

export interface IConexionDB {
    baseDeDatos: string,
    baseDeDatosHR: string,
    baseDeDatosMig: string,
    gestor: string, 
    login: string,
    nombre: string,
    password: string,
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