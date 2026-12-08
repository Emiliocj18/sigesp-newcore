//import { Timestamp } from "rxjs/internal/operators/timestamp";
import { Timestamp } from 'rxjs';

export interface IConfigSSS{
    id_empresa: string,
    id_sss: string,
    tiemaxesp: string,
    nromaxclvinv: string,
    blousuclvinv: string
}

export interface IUserDetail{
    id_usuario: string,
    id_enterprise:string,
    apeusu: string,
    cedusu: string,
    codusu: string,
    emausu: string,
    estusu: string,
    fecblousu: string,
    feccampwd: string,
    fecnac: string,
    fecregusu: string,
    fotusu: string,
    id_empresa: string,
    nomusu: string,
    obsusu: string,
    pwdusu: string,
    telusu: string,
    usuadm: string,
    ultcon:string,
    id_personal:string,
    cedper?:string,
    derechos?: IRights[]
}

export interface IGroup{
    id_empresa: string,
    id_grupo: string,
    codgru: string,
    nomgru: string,
    estgru: string,
    obsgru: string,
    usuarios: IUserDetail[],
    eliminados?: IUserDetail[],
    derechos?: IRights[]
}

export interface IComponent{
    id_component: string,
    codsis: string,
    nomcom: string,
    nomintcom: string,
    url: string,
    tipo: string,
    icono: string,
    orden: string,
    id_padre: string,
    children: IComponent[],
    new?: string 
}

export interface IRights{
    id_empresa: string | number,
    id_usuario?: string | number,
    id_grupo?: string | number,
    id_component: string | number,
    codsis: string,
    codusu?: string,
    administrador: string | number,
    insertar: string | number,
    actualizar: string | number,
    consultar: string | number,
    eliminar: string | number,
    anular: string | number,
    descargar: string | number,
    ejecutar__procesar_: string | number,
    enviar__correo_: string | number,
    imprimir: string | number,
    visible: string | number,
    aprobar: string | number,
    revaprobar: string | number,
    anular_sc: string | number,
    revanular_sc :string | number,
    contabilizar: string | number,
    revcontabilizar: string | number,
    anular_c: string | number,
    revanular_c:  string | number,
    children: IRights[],
    icono: string,
    id: string | number,
    nomcom: string,
    id_padre: string | number,
    isNew?: string | number
}

export interface IUserPermit{
    codsis: string,
    codintper: string,
    activo: string,
    id_permiso: string,
    id_usuario: string,
    nomusu: string,
    apeusu: string,
    codusu: string,
    descripcion: string,
    id_record: string,
    isNew?: string
}

export interface ILog{
    id_usuario : number,
    id_component : number,
    codsis: string,
    evento: string,
    deslog: string,
    equlog: string,
    fecsys?: string,
    feclog?: string,
    id_empresa?: number, 
    id_log?: string
}