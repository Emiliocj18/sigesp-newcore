import { IUsuario, IConexionDB, IEmpresa } from '../../interfaces/Usuario';
import { MBasicModel } from '../basic-model.model';

export class MUsuario extends MBasicModel{

    public nombre: string;
    public apellido: string;
    public conexionDB: IConexionDB;
    public enterprise:number;
    public empresa: IEmpresa;
    public token: string;
    public foto: string;
    public id: number;
    public procede?: string;
    public codsis?: string;
    public nomina?:number;
    public periodo?:number;
    public carpeta?:string;
    public sistema?:string;
    public fuente?:string;
    private interface: IUsuario = null;

    constructor(user?: IUsuario) {
        super();
        if (user){
            this.apellido = user.apellido;
            this.nombre = user.nombre;        
            this.conexionDB = user.conexionDB;
            this.enterprise=+user.id_enterprise;
            this.empresa = user.empresa;
            this.token = user.token;
            this.procede = user.procede;
            this.codsis = user.codsis;
            this.foto = user.foto;
            this.id = +user.id_usuario;
            this.interface = user;
            this.nomina= +user.nomina;
            this.periodo= +user.periodo;
            this.carpeta=user.carpeta;
            this.sistema=user.sistema;
            this.fuente=user.fuente;
        } else {
            this.isNew=true;
        }

    }   


    public getInterface(){
        return this.interface;
    }
}