import { MBasicModel, toNumber } from '../basic-model.model';
import { Estusu, IUserDetail } from '../../interfaces/Seguridad';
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
    /** Centinela legado de SIGESP para "esto nunca ocurrió". */
    private static readonly NO_DATE = '1900-01-01';

    public id: number = 0;
    public idCompany: number=0;
    public idEnterprise:number=0;
    public lastName: string = '';
    public identification: string = '';
    public username: string;
    public email: string='';
    /** 1 = activo, 0 = inactivo. Un usuario nuevo nace activo. */
    public status: Estusu = 1;
    /** Fecha de bloqueo; `1900-01-01` marca "nunca bloqueado". */
    public blockDate: string = MUserDetail.NO_DATE;
    /** Fecha del último cambio de contraseña; `1900-01-01` marca "nunca cambió". */
    public passDate: string = MUserDetail.NO_DATE;
    public birthday:string = '1900-01-01';
    /** Fecha de alta; `null` mientras el backend no la haya registrado. */
    public registrationDate: string | null = null;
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
            this.status = toNumber(user.estusu) === 1 ? 1 : 0;
            this.blockDate = MUserDetail.toDateOrDefault(user.fecblousu);
            this.passDate = MUserDetail.toDateOrDefault(user.feccampwd);
            this.birthday = user.fecnac;
            this.registrationDate = MUserDetail.toDateOrNull(user.fecregusu);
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

    private static toDateOrNull(value?: string | null): string | null {
        const date = value?.trim();
        return !date || date === MUserDetail.NO_DATE ? null : date;
    }

    /** Fechas de bloqueo/cambio de clave: sin valor se representa con el centinela. */
    private static toDateOrDefault(value?: string | null): string {
        const date = value?.trim();
        return !date ? MUserDetail.NO_DATE : date;
    }

    /** Emite las fechas de auditoría; la de alta solo si existe. */
    private withAuditDates(payload: IUserDetail): IUserDetail {
        payload.fecblousu = this.blockDate;
        payload.feccampwd = this.passDate;
        if (this.registrationDate) payload.fecregusu = this.registrationDate;
        return payload;
    }

    /** Proyección de escritura sobre `sss_usuario`. */
    public toUsuario(): IUserDetail {
        const usuario: IUserDetail = {
            id_usuario: this.id,
            id_empresa: this.idCompany,
            codusu: this.username,
            estusu: this.status,
            fotusu: this.photo,
            obsusu: this.notes,
            usuadm: this.admin ? 1 : 0,
            id_personal: this.id_personal,
            ultcon: this.ultcon,
        };
        if (this.password) {
            usuario.pwdusu = this.password;
        }
        return this.withAuditDates(usuario);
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
        const detalle: IUserDetail = {
            id_usuario: this.id,
            id_empresa: this.idCompany,
            codusu: this.username,
            estusu: this.status,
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
        };
        return this.withAuditDates(detalle);
    }

}
