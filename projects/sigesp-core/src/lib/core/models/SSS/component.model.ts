import { IComponent } from '../../interfaces/Seguridad';
import { MBasicModel } from '../basic-model.model';

export class MComponent extends MBasicModel{

    id: number = null;
    systemCode: string = '';
    name: string = '';
    internalName: string = '';
    url: string = '';
    type: number = 0;
    icon: string = '';
    order: number = 0;
    fatherId: number = null;
    children: MComponent[] = [];

    constructor(comp: IComponent = null){
        super();
        if (comp) {
            this.id = parseInt(comp.id_component);
            this.systemCode = comp.codsis;
            this.name = comp.nomcom;
            this.internalName = comp.nomintcom;
            this.url = comp.url;
            this.type = parseInt(comp.tipo);
            this.icon = comp.icono;
            this.order = parseInt(comp.orden);
            this.fatherId = comp.id_padre ? parseInt(comp.id_padre) : null;
            this.children = comp.children.map(e => new MComponent(e));
        }
    }

    public interface(): IComponent{

        return {
            children: this.children.map(e => e.interface()),
            codsis: this.systemCode,
            icono: this.icon,
            id_component: this.id.toString(),
            id_padre: this.fatherId ? this.fatherId.toString() : null,
            nomcom: this.name,
            nomintcom: this.internalName,
            orden: this.order.toString(),
            url: this.url,
            tipo: this.type.toString(),
            new: this.isNew ? '1' : '0'
        }

    }

}