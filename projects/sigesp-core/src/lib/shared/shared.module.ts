import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustonMaterialModule } from './material/material.module';
import { CatalogoComponent } from './components/catalogo/catalogo.component';
import { ConfirmComponent } from './components/confirm/confirm.component';
import { IconComponent } from './components/icon/icon.component';
import { TableSelectComponent } from './components/table-select/table-select.component';
import { CatalogoDobleInputComponent } from './components/catalogo-doble-input/catalogo-doble-input.component';
import { FormsModule } from '@angular/forms';
import { IsoCurrencyPipe } from './pipes/iso-currency.pipe';

@NgModule({
    declarations: [
        CatalogoComponent,
        ConfirmComponent,
        IconComponent,
        TableSelectComponent,
        CatalogoDobleInputComponent,
        IsoCurrencyPipe,
    ],
    imports: [
        CommonModule,
        CustonMaterialModule,
        FormsModule
    ],
    exports: [
        CatalogoComponent,
        ConfirmComponent,
        IconComponent,
        TableSelectComponent,
        IsoCurrencyPipe
    ]
})
export class SharedModule { }
