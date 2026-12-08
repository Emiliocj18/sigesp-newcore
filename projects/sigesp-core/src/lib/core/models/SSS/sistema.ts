import { MBasicModel } from '../basic-model.model';
import { ISistema, IUsuarioSistema } from '../../interfaces/Sistema';
import { MUserDetail } from './userDetail.model';

export class MSistema extends MBasicModel{

    public nombre: string = null;
    public codigo: string = null;
    public estado: string = null;
    public imagen: string = null;
    public usuarios: MUserDetail[] = [];
    public eliminados: MUserDetail[] = [];

    constructor(sis?: ISistema){
        super();
        if(sis){
            this.nombre = sis.nomsis;
            this.codigo = sis.codsis;
            this.estado = sis.estsis;
            this.imagen =sis.imgsis;
            if(sis.usuarios){
                this.usuarios = sis.usuarios.map(e => new MUserDetail(e));    
            }
        } else{
            this.isNew=true;
        }
    }

    public dataInterface():ISistema{
        return{
            codsis: this.nombre,
            nomsis: this.codigo,
            estsis: this.estado,
            imgsis: this.imagen,
            usuarios: this.usuarios.map(function(e){return e.turnToInterface()}),          
        }
    }



}


export class MUsuarioSistema extends MBasicModel{
    public idEmpresa: number= 0; 
    public idUsuario: number= 0; 
    public codigoSistema: string= '';
    public nombreSistema: string= ''; 
    public estausSistema: number= 0; 
    public imagenSistema: string= ''; 
    public ruta: string= ''; 
    public tipoSistema: number= 0; 
   

    constructor(sis?: IUsuarioSistema){
        super();
        if(sis){
            this.idEmpresa= +sis.id_empresa; 
            this.idUsuario=+sis.id_usuario; 
            this.codigoSistema=sis.codsis;
            this.nombreSistema=sis.nomsis; 
            this.estausSistema=+sis.estsis; 
            this.imagenSistema=sis.imgsis; 
            this.ruta=sis.accsis; 
            this.tipoSistema=+sis.tipsis; 
              
        } else{
            this.isNew=true;
        }
    }

    public dataInterface():IUsuarioSistema{
        return{
            id_empresa: this.idEmpresa.toString(), 
            id_usuario: this.idUsuario.toString(), 
            codsis: this.codigoSistema,
            nomsis: this.nombreSistema, 
            estsis: this.estausSistema.toString(), 
            imgsis: this.imagenSistema, 
            accsis: this.ruta, 
            tipsis: this.tipoSistema.toString(), 
        }
    }



}