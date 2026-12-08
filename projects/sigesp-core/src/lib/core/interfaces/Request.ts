import { IConexion } from './Usuario';

export interface IRequest {
    operacion: string,
    sigesp_conexion: IConexion
}