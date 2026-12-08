import { IUserDetail } from './Seguridad';

export interface ISistema{
    codsis: string,
    nomsis: string,
    estsis: string,
    imgsis: string, 
    usuarios: IUserDetail[],
    eliminados?: IUserDetail[]
}

export interface IUsuarioSistema{
    id_empresa: string, 
    id_usuario: string, 
    codsis: string,
    nomsis: string, 
    estsis: string, 
    imgsis: string, 
    accsis: string, 
    tipsis: string, 
}