import { MBasicModel, toNumber } from '../basic-model.model';
import { IUserDetail } from '../../interfaces/Seguridad';
import { MRights } from '../SSS/userRights.model';

/** Columnas de `sno_personal` que complementan la ficha del usuario. */
export interface IUserPersonal {
    id_personal: number;
    id_empresa: number;
    nomper: string;
    apeper: string;
    cedper: string;
    coreleper: string;
    telmovper: string;
    fecnacper: string;
}

export class MUserDetail extends MBasicModel {
    public id: number = 0;
    public idCompany: number=0;
    public idEnterprise:number=0;
    public lastName: string = '';
    public identification: string = '';
    public username: string;
    public email: string='';
    public status: number;
    public blockDate: string = '1900-01-01';
    public passDate: string = '1900-01-01';
    public birthday:string = '1900-01-01';
    public registrationDate:string = '';
    public photo: string = 'default.png';
    public name: string = '';
    public notes: string = '';
    /** Solo escritura: nunca se devuelve al cliente. */
    public password: string = '';
    public telephone: string = '';
    public admin: boolean = false;
    public rights: MRights[] = [];
    public ultcon:string='';
    public id_personal:number=0;
    public cedula:string='';


    constructor(user?: IUserDetail){
        super();
        if (user) {
            this.idCompany=toNumber(user.id_empresa);
            this.idEnterprise=toNumber(user.id_enterprise);
            this.id = toNumber(user.id_usuario);
            this.lastName = user.apeusu;
            this.identification = user.cedusu;
            this.username = user.codusu;
            this.email = user.emausu;
            this.status = toNumber(user.estusu);
            this.blockDate = user.fecblousu;
            this.passDate = user.feccampwd;
            this.birthday = user.fecnac;
            this.registrationDate = user.fecregusu;
            this.photo = user.fotusu;
            this.name = user.nomusu;
            this.notes = user.obsusu;
            this.telephone = user.telusu;
            this.admin = toNumber(user.usuadm) === 1;
            this.ultcon=user.ultcon;
            this.id_personal= toNumber(user.id_personal);
            this.cedula= user.cedper;
            this.rights = user.derechos ? user.derechos.map(e => new MRights(e)) : [];
        } else {
            this.isNew = true;
        }
    }

    /** Proyección de escritura sobre `sss_usuario`. */
    public toUsuario(): IUserDetail {
        const usuario: IUserDetail = {
            id_usuario: this.id,
            id_empresa: this.idCompany,
            codusu: this.username,
            estusu: this.status ? '1' : '0',
            fecblousu: this.blockDate,
            feccampwd: this.passDate,
            fecregusu: this.registrationDate,
            fotusu: this.photo,
            obsusu: this.notes,
            usuadm: this.admin ? 1 : 0,
            id_personal: this.id_personal,
            ultcon: this.ultcon,
        };
        if (this.password) {
            usuario.pwdusu = this.password;
        }
        return usuario;
    }

    /** Proyección de escritura sobre `sno_personal`. */
    public toPersonal(): IUserPersonal {
        return {
            id_personal: this.id_personal,
            id_empresa: this.idCompany,
            nomper: this.name,
            apeper: this.lastName,
            cedper: this.cedula || this.identification,
            coreleper: this.email,
            telmovper: this.telephone,
            fecnacper: this.birthday,
        };
    }

    /** Proyección de lectura: columnas propias + campos derivados por JOIN. */
    public turnToInterface(): IUserDetail{
        return {
            id_usuario: this.id,
            id_empresa: this.idCompany,
            codusu: this.username,
            estusu: this.status.toString(),
            fecblousu: this.blockDate,
            feccampwd:  this.passDate,
            fecregusu: this.registrationDate,
            fotusu: this.photo,
            obsusu: this.notes,
            usuadm: this.admin ? 1 : 0,
            ultcon:this.ultcon,
            id_personal:this.id_personal,
            id_enterprise: this.idEnterprise,
            apeusu: this.lastName,
            cedusu: this.identification,
            emausu: this.email,
            fecnac: this.birthday,
            nomusu: this.name,
            telusu: this.telephone,
            cedper: this.cedula,
            derechos: this.rights.map(e => e.interface()),
        }
    }

}
