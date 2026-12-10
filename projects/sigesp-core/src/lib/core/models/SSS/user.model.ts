import { IUsuario, IConexionDB, IEmpresa } from '../../interfaces/Usuario';
import { MBasicModel, toNumber } from '../basic-model.model';

/**
 * Payload de sesión del PHP legado.
 * @deprecated Con el backend Nest la identidad se obtiene de
 * `POST /login/connect` + JWT (`GET /auth/session`); no se modela con tabla.
 */
export class MUsuario extends MBasicModel{

    public nombre: string = '';
    public apellido: string = '';
    public conexionDB: IConexionDB;
    public enterprise:number = 0;
    public empresa: IEmpresa;
    public token: string = '';
    public foto: string;
    public id: number = 0;
    public procede?: string;
    public codsis?: string;
    public nomina?:number;
    public periodo?:number;
    public carpeta?:string;
    public sistema?:string;
    public fuente?:string;

    constructor(user?: IUsuario) {
        super();
        if (user){
            this.apellido = user.apellido;
            this.nombre = user.nombre;
            this.conexionDB = user.conexionDB;
            this.enterprise = toNumber(user.id_enterprise);
            this.empresa = user.empresa;
            this.token = user.token;
            this.procede = user.procede;
            this.codsis = user.codsis;
            this.foto = user.foto;
            this.id = toNumber(user.id_usuario);
            this.nomina = user.nomina != null ? toNumber(user.nomina) : undefined;
            this.periodo = user.periodo != null ? toNumber(user.periodo) : undefined;
            this.carpeta = user.carpeta;
            this.sistema = user.sistema;
            this.fuente = user.fuente;
        } else {
            this.isNew=true;
        }

    }


    /**
     * Snapshot del usuario sin credenciales.
     * @deprecated La sesión real vive en `@sigespv5/sso` (`SsoSessionStore`).
     */
    public getInterface(): IUsuario {
        const snapshot: IUsuario = {
            id_enterprise: this.enterprise.toString(),
            nombre: this.nombre,
            apellido: this.apellido,
            empresa: this.empresa,
            foto: this.foto,
            id_usuario: this.id.toString(),
            procede: this.procede,
            codsis: this.codsis,
            nomina: this.nomina != null ? this.nomina.toString() : undefined,
            periodo: this.periodo != null ? this.periodo.toString() : undefined,
            carpeta: this.carpeta,
            sistema: this.sistema,
            fuente: this.fuente,
        };

        if (this.conexionDB) {
            snapshot.conexionDB = withoutPassword(this.conexionDB);
        }

        return snapshot;
    }
}

/** La contraseña de la conexión nunca se devuelve al cliente. */
function withoutPassword(conexion: IConexionDB): IConexionDB {
    const copy: IConexionDB = { ...conexion };
    delete copy.password;
    return copy;
}
