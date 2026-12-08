import { MBasicModel, toNumber } from '../basic-model.model';
import { ILog } from '../../interfaces/Seguridad';

export class MLog extends MBasicModel {

    public id_usuario : number = 0;
    public id_component : number = 0;
    public codsis: string = '';
    public evento: string = '';
    public deslog: string = '';
    public equlog: string = '';
    /** `fecsys`: timestamp */
    public fecsys: string = '';
    /** `feclog`: date */
    public feclog: string = '';
    public id_log: number = 0;

    constructor(record: ILog=null){

        super();
        if (record){
            this.id_usuario = toNumber(record.id_usuario);
            this.id_component = toNumber(record.id_component);
            this.codsis = record.codsis;
            this.evento = record.evento;
            this.deslog = record.deslog;
            this.equlog = record.equlog;
            this.fecsys = record.fecsys;
            this.feclog = record.feclog;
            this.id_log = toNumber(record.id_log);
        }

    }


  }
