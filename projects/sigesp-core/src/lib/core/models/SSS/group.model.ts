import { MBasicModel, toNumber } from '../basic-model.model';
import { IGroup } from '../../interfaces/Seguridad';
import { MRights } from './userRights.model';
import { MUserDetail } from './userDetail.model';

export class MGroup extends MBasicModel {

    public id: number = null;
    public idEmpresa: number = 0;
    public code: string = '';
    public name: string = '';
    public status: boolean = true;
    public notes: string = '';
    public users: MUserDetail[] = [];
    public deletedUsers: MUserDetail[] = [];
    public rights: MRights[] = []

    constructor(group?: IGroup){
        super();

        if (group) {

            this.id = toNumber(group.id_grupo);
            this.idEmpresa = toNumber(group.id_empresa);
            this.code = group.codgru;
            this.name = group.nomgru;
            this.status = group.estgru == '1';
            this.notes = group.obsgru;
            this.rights = group.derechos ? group.derechos.map(e => new MRights(e)) : [];
            this.users = (group.usuarios ?? []).map(e => new MUserDetail(e));

        } else {
            this.isNew = true;
        }

    }

    public deleteAll(){
        this.deletedUsers = this.users;
        this.users = [];
    }

}
