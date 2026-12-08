import { MBasicModel, toNumber } from '../basic-model.model';
import { IUserPermit } from '../../interfaces/Seguridad';

export class MUserPermit extends MBasicModel {

    public id: number = null;
    public idEmpresa: number = 0;
    public idEnterprise: number = 0;
    public perfiscal: number = 0;
    public systemCode: string = '---';
    public internalPermit: string = null;
    public active: boolean = false;
    /** CHECK de `sss_permiso_interno`: ---, LIN, CUE, DEP, ART, ALM, PRO, NOM, UND, EST, PUE, LIS, PLA, ACT, TIP */
    public tippro: string = '---';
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
            this.id = toNumber(permit.id_permiso_interno);
            this.idEmpresa = toNumber(permit.id_empresa);
            this.idEnterprise = toNumber(permit.id_enterprise);
            this.perfiscal = toNumber(permit.perfiscal);
            this.tippro = permit.tippro || '---';
            this.systemCode = permit.codsis;
            this.internalPermit = permit.codintper;
            this.active = permit.activo == '1';
            this.userData.id = permit.id_usuario != null ? toNumber(permit.id_usuario) : null;
            this.userData.name = permit.nomusu;
            this.userData.lastname = permit.apeusu;
            this.userData.username = permit.codusu;
            this.descripcion = permit.descripcion;
            this.id_record = toNumber(permit.id_record);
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
            id_record: this.id_record,
            id_permiso_interno: this.id,
            id_empresa: this.idEmpresa,
            id_enterprise: this.idEnterprise,
            perfiscal: this.perfiscal,
            tippro: this.tippro,
            id_usuario: this.userData.id,
            apeusu: this.userData.lastname,
            codusu: this.userData.username,
            nomusu: this.userData.name,
            isNew: this.isNew,
        }
    }

}
