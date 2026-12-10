import { MBasicModel, toNumber } from '../basic-model.model';
import { IRights } from '../../interfaces/Seguridad'

/**
 * Derecho por usuario o grupo sobre un componente.
 * @deprecated Para páginas nuevas usa DTOs planos (`IRights`); el árbol se
 * reconstruye en el consumidor a partir de `children`.
 */
export class MRights extends MBasicModel {

    public id: number = null;
    public userId: number = null;
    public groupId: number = null;
    public componentId: number = null;
    public systemCode: string = null;
    public username: string = '';
    public admin: boolean = false;
    public insert: boolean = false;
    public update: boolean = false;
    public get: boolean = false;
    public delete: boolean = false;
    public cancel: boolean = false;
    public download: boolean = false;
    public executeProcess: boolean = false;
    public sendEmail: boolean = false;
    public print: boolean = false;
    public visible: boolean = false;
    public aprobar: boolean=false;
    public revaprobar: boolean=false;
    public anular_sc: boolean=false;
    public revanular_sc : boolean=false;
    public contabilizar: boolean=false;
    public revcontabilizar: boolean=false;
    public anular_c: boolean=false;
    public revanular_c:  boolean=false;
    public children: MRights[] = [];
    public icon: string = '';
    public componentName: string = '';
    public all: boolean = false;
    public fatherId: number = null;

    constructor(right: IRights = null){

        super()

        if (right) {

            this.userId = right.id_usuario != null ? toNumber(right.id_usuario) : null;
            this.groupId = right.id_grupo != null ? toNumber(right.id_grupo) : null;
            this.componentId = toNumber(right.id_component);
            this.systemCode = right.codsis;
            this.username = right.codusu ?? '';
            this.admin = right.administrador == "1";
            this.insert = right.insertar == "1";
            this.update = right.actualizar == "1";
            this.get = right.consultar == "1";
            this.delete = right.eliminar == "1";
            this.cancel = right.anular == "1";
            this.download = right.descargar == "1";
            this.executeProcess = right.ejecutar == "1";
            this.sendEmail = right.enviar == "1";
            this.print = right.imprimir == "1";
            this.visible = right.visible == "1";
            this.aprobar = right.aprobar == "1";
            this.revaprobar = right.revaprobar == "1";
            this.anular_sc = right.anular_sc == "1";
            this.revanular_sc = right.revanular_sc == "1";
            this.contabilizar = right.contabilizar == "1";
            this.revcontabilizar = right.revcontabilizar == "1";
            this.anular_c = right.anular_c == "1";
            this.revanular_c = right.revanular_c == "1";
            this.children = right.children ? right.children.map(e => new MRights(e)) : [];
            this.icon = right.icono ?? '';
            this.id = toNumber(right.id_derecho_usuario ?? right.id_derecho_grupo, 0);
            this.componentName = right.nomcom ?? '';
            this.fatherId = right.id_padre != null ? toNumber(right.id_padre) : null;

        } else {
            this.isNew = true;
        }

    }

    public interface(): IRights{
        return {
            id_component: this.componentId,
            codsis: this.systemCode,
            codusu: this.username,
            administrador: this.admin ? '1' : '0',
            insertar: this.insert ? '1' : '0',
            actualizar: this.update ? '1' : '0',
            consultar: this.get ? '1' : '0',
            eliminar: this.delete ? '1' : '0',
            anular: this.cancel ? '1' : '0',
            descargar: this.download ? '1' : '0',
            ejecutar: this.executeProcess ? '1' : '0',
            enviar: this.sendEmail ? '1' : '0',
            imprimir: this.print ? '1' : '0',
            visible: this.visible ? '1' : '0',
            aprobar: this.aprobar ? '1' : '0',
            revaprobar: this.revaprobar ? '1' : '0',
            anular_sc: this.anular_sc ? '1' : '0',
            revanular_sc: this.revanular_sc ? '1' : '0',
            contabilizar: this.contabilizar ? '1' : '0',
            revcontabilizar: this.revcontabilizar ? '1' : '0',
            anular_c: this.anular_c ? '1' : '0',
            revanular_c: this.revanular_c ? '1' : '0',
            id_padre: this.fatherId ?? 0,
            id_grupo: this.groupId ?? undefined,
            id_usuario: this.userId ?? undefined,
            children: this.children.map(e => e.interface()),
            icono: this.icon,
            nomcom: this.componentName,
        }
    }

}
