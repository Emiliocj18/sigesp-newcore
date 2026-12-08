import { MBasicModel } from '../basic-model.model';
import { ILog } from '../../interfaces/Seguridad';

export class MLog extends MBasicModel {

    public id_usuario : number = 0;
    public id_component : number = 0;
    public codsis: string = '';
    public evento: string = '';
    public deslog: string = '';
    public equlog: string = '';
    public fecsys: string = '';
    public feclog: string = '';
    public id_empresa: number = 0; 
    public id_log: number = 0;
    
    constructor(record: ILog=null){

        super();
        if (record){
            this.id_usuario = record.id_usuario;
            this.id_component = record.id_component;
            this.codsis = record.codsis;
            this.evento = record.evento;
            this.deslog = record.deslog;
            this.equlog = record.equlog;
            this.fecsys = record.fecsys;   
            this.feclog = record.feclog;   
            this.id_empresa = record.id_empresa;   
            this.id_log = parseInt(record.id_log);
        }
        
    }

    
  }