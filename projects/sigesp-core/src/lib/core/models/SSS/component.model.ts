import { IComponent } from '../../interfaces/Seguridad';
import { MBasicModel, toNumber } from '../basic-model.model';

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
    visible: boolean = true;
    children: MComponent[] = [];

    constructor(comp: IComponent = null){
        super();
        if (comp) {
            this.id = comp.id_component != null ? toNumber(comp.id_component) : null;
            this.systemCode = comp.codsis;
            this.name = comp.nomcom;
            this.internalName = comp.nomintcom;
            this.url = comp.url;
            this.type = toNumber(comp.tipo);
            this.icon = comp.icono;
            this.order = toNumber(comp.orden);
            this.fatherId = hasValue(comp.id_padre) ? toNumber(comp.id_padre) : null;
            this.visible = comp.visible == null ? true : toNumber(comp.visible, 1) === 1;
            this.children = comp.children ? comp.children.map(e => new MComponent(e)) : [];
        } else {
            this.isNew = true;
        }
    }

    public interface(): IComponent{

        return {
            children: this.children.map(e => e.interface()),
            codsis: this.systemCode,
            icono: this.icon,
            id_component: this.isNew ? null : this.id,
            id_padre: this.fatherId,
            nomcom: this.name,
            nomintcom: this.internalName,
            orden: this.order,
            url: this.url,
            tipo: this.type,
            visible: this.visible ? 1 : 0,
            isNew: this.isNew,
        }

    }

}

function hasValue(value: unknown): boolean {
    return value !== null && value !== undefined && value !== '';
}
