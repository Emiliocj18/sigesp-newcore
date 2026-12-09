import { MBasicModel, toNumber } from '../basic-model.model';
import { ISistema, IUsuarioSistema, IUsuarioSistemaInput } from '../../interfaces/Sistema';
import { MUserDetail } from './userDetail.model';

export class MSistema extends MBasicModel{

    public idSistema: number = 0;
    public nombre: string = null;
    public codigo: string = null;
    public estado: string = null;
    public imagen: string = null;
    public usuarios: MUserDetail[] = [];
    public eliminados: MUserDetail[] = [];

    constructor(sis?: ISistema){
        super();
        if(sis){
            this.idSistema = toNumber(sis.id_sistema, 0);
            this.nombre = sis.nomsis;
            this.codigo = sis.codsis;
            this.estado = sis.estsis;
            this.imagen =sis.imgsis;
            this.usuarios = (sis.usuarios ?? []).map(e => new MUserDetail(e));
        } else{
            this.isNew=true;
        }
    }

    public dataInterface():ISistema{
        return{
            id_sistema: this.idSistema,
            codsis: this.codigo,
            nomsis: this.nombre,
            estsis: this.estado,
            imgsis: this.imagen,
            usuarios: this.usuarios.map(e => e.turnToInterface()),
        }
    }



}


export class MUsuarioSistema extends MBasicModel{
    public idEmpresa: number= 0;
    public idUsuario: number= 0;
    public codigoSistema: string= '';
    public nombreSistema: string= '';
    public estSistema: number= 0;
    public imagenSistema: string= '';
    /** Código de acción legado (`accsis`); no es una URL. */
    public accionSistema: string= '';
    /** URL del módulo resuelta por entorno; `null` = no configurado. */
    public url: string | null = null;
    public tipoSistema: number= 0;


    constructor(sis?: IUsuarioSistemaInput){
        super();
        if(sis){
            this.idEmpresa= toNumber(sis.id_empresa, 0);
            this.idUsuario= toNumber(sis.id_usuario, 0);
            this.codigoSistema=sis.codsis;
            this.nombreSistema=sis.nomsis ?? '';
            this.estSistema=toNumber(sis.estsis, 0);
            this.imagenSistema=sis.imgsis ?? '';
            this.accionSistema=sis.accsis ?? '';
            this.url=sis.url ?? null;
            this.tipoSistema=toNumber(sis.tipsis, 0);
        } else{
            this.isNew=true;
        }
    }

    public dataInterface():IUsuarioSistema{
        return{
            id_usuario: this.idUsuario,
            codsis: this.codigoSistema,
            nomsis: this.nombreSistema,
            estsis: this.estSistema.toString(),
            imgsis: this.imagenSistema,
            accsis: this.accionSistema,
            tipsis: this.tipoSistema,
            url: this.url,
        }
    }



}
