import { MBasicModel } from '../basic-model.model';
import { IConfigSSS } from '../../interfaces/Seguridad';

export class MConfigSSS extends MBasicModel{

    public id: number = null;
    public blockTime: number = 1000;
    public chances: number = 0;
    public blockUsers: boolean = false;

    constructor(config?: IConfigSSS){

        super();

        if (config) {
            this.id = parseInt(config.id_sss);
            this.blockTime = parseFloat(config.tiemaxesp);
            this.chances = parseInt(config.nromaxclvinv);
            this.blockUsers = config.blousuclvinv == '1';
        } else {
            this.isNew = true;
        }

    }

}