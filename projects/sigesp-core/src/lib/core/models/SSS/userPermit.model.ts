import { MBasicModel } from '../basic-model.model';
import { IUserPermit } from '../../interfaces/Seguridad';

export class MUserPermit extends MBasicModel {

    public id: number = null;
    public systemCode: string = '---';
    public internalPermit: string = null;
    public active: boolean = false;
    public userData: {
        id: number,
        name: string,
        lastname: string,
        username: string
    } = {
        id: null,
        name: null,
        lastname: null,
        username: null
    }
    public descripcion: string;
    public id_record: number;

    constructor(permit: IUserPermit = null){

        super();

        if (permit) {
            this.id = parseInt(permit.id_permiso);
            this.systemCode = permit.codsis;
            this.internalPermit = permit.codintper;
            this.active = permit.activo == '1';
            this.userData.id = parseInt(permit.id_usuario);
            this.userData.name = permit.nomusu;
            this.userData.lastname = permit.apeusu;
            this.userData.username = permit.codusu;
            this.descripcion = permit.descripcion;
            this.id_record = parseInt(permit.id_record);
        } else {
            this.isNew = true;
        }

    }

    public interface(): IUserPermit{
        return {
            activo: this.active ? '1' : '0',
            codintper: this.internalPermit,
            codsis: this.systemCode,
            descripcion: this.descripcion,
            id_record: this.id_record.toString(),
            id_permiso: this.id.toString(),
            id_usuario: this.userData.id ? this.userData.id.toString() : null,
            apeusu: this.userData.lastname ? this.userData.lastname : null,
            codusu: this.userData.username ? this.userData.username : null,
            nomusu: this.userData.name ? this.userData.name : null,
            isNew: this.isNew ? '1' : '0'
        }
    }

}