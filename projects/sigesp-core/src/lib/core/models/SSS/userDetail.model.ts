import { MBasicModel } from '../basic-model.model';
import { IUserDetail } from '../../interfaces/Seguridad';
import { MRights } from '../SSS/userRights.model';
import { formatDate } from '@angular/common';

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
    public registrationDate:string =formatDate(new Date(), 'yyyy-MM-dd', 'en-US');
    public photo: string = 'default.png';
    public name: string = '';
    public notes: string = '';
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
            this.idCompany=parseInt(user.id_empresa);
            this.idEnterprise=parseInt(user.id_enterprise);
            this.id = parseInt(user.id_usuario);
            this.lastName = user.apeusu;
            this.identification = user.cedusu;
            this.username = user.codusu;
            this.email = user.emausu;
            this.status = parseInt(user.estusu);
            this.blockDate = user.fecblousu;
            this.passDate = user.feccampwd;
            this.birthday = user.fecnac;
            this.registrationDate = user.fecregusu,
            this.photo = user.fotusu;
            this.name = user.nomusu;
            this.notes = user.obsusu;
            this.password = user.pwdusu;
            this.telephone = user.telusu;
            this.admin = user.usuadm == "1";
            this.ultcon=user.ultcon;
            this.id_personal= +user.id_personal;
            this.cedula= user.cedper;
            this.rights = user.derechos ? user.derechos.map(e => new MRights(e)) : [];
        } else {
            this.isNew = true;
        }
    }

    public turnToInterface(): IUserDetail{
        return {
            apeusu: this.lastName,
            cedusu: this.identification,
            codusu: this.username,
            emausu: this.email,
            estusu: this.status.toString(),
            fecblousu: this.blockDate,
            feccampwd:  this.passDate,
            fecnac: this.birthday,
            fecregusu: this.registrationDate,
            fotusu: this.photo,
            id_empresa: this.idCompany.toString(),
            id_enterprise: this.idEnterprise.toString(),
            id_usuario: this.id.toString(),
            nomusu: this.name,
            obsusu: this.notes,
            pwdusu: this.password,
            telusu: this.telephone,
            usuadm: this.admin ? '1' : '2',
            ultcon:this.ultcon,
            id_personal:this.id_personal.toString(),
            derechos: this.rights.map(e => e.interface())
            
        }
    }

}