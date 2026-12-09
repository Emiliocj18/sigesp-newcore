import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from './components/icon/icon.component';
import { IsoCurrencyPipe } from './pipes/iso-currency.pipe';

@NgModule({
    declarations: [
        IconComponent,
        IsoCurrencyPipe,
    ],
    imports: [
        CommonModule,
    ],
    exports: [
        IconComponent,
        IsoCurrencyPipe
    ]
})
export class SharedModule { }
