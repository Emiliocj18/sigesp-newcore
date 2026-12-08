import { MBasicModel, toNumber } from '../basic-model.model';
import { IConfigSSS } from '../../interfaces/Seguridad';

export class MConfigSSS extends MBasicModel{

    public id: number = null;
    public idEmpresa: number = 0;
    public blockTime: number = 1000;
    public chances: number = 0;
    public blockUsers: boolean = false;

    constructor(config?: IConfigSSS){

        super();

        if (config) {
            this.id = toNumber(config.id_sss);
            this.idEmpresa = toNumber(config.id_empresa);
            this.blockTime = toNumber(config.tiemaxesp, 1000);
            this.chances = toNumber(config.nromaxclvinv);
            this.blockUsers = toNumber(config.blousuclvinv) === 1;
        } else {
            this.isNew = true;
        }

    }

    public interface(): IConfigSSS{
        return {
            id_empresa: this.idEmpresa,
            id_sss: this.id,
            tiemaxesp: this.blockTime,
            nromaxclvinv: this.chances,
            blousuclvinv: this.blockUsers ? 1 : 0,
        }
    }

}
