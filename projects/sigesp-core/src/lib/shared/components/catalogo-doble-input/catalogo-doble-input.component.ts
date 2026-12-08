import { Component, OnInit, ViewChild, Optional, Inject, ChangeDetectionStrategy } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ICatalogo, filterData } from '../../../core/interfaces/Catalogo';
import { CatalogoComponent } from '../catalogo/catalogo.component';

@Component({
  standalone: false,
  selector: 'app-catalogo-doble-input',
  templateUrl: './catalogo-doble-input.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./catalogo-doble-input.component.scss']
})
export class CatalogoDobleInputComponent implements OnInit {

  @ViewChild(MatPaginator) paginator: MatPaginator; 
  @ViewChild(MatSort) sort: MatSort;

  public dataSource: MatTableDataSource<any>;
  public colunms: string[];
  public names: string[] = [];
  public filterData: filterData[] = [];
  public first: string = '';
  public second: string = '';

  constructor(@Optional() private dialogRef: MatDialogRef<CatalogoComponent>,
  @Optional() @Inject(MAT_DIALOG_DATA) public dialogData: ICatalogo) { }

  ngOnInit() {
    this.colunms = this.dialogData.columns
    this.dataSource = new MatTableDataSource(this.dialogData.dataSource);
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.filterData = this.dialogData.filterData
    if (this.dialogData.columnNames) {
      this.names = this.dialogData.columnNames
    }   

    this.dataSource.filterPredicate = (data, filter) => {
      let f: string = data[this.filterData[0].property].toString().toLowerCase();
      let s: string = data[this.filterData[1].property].toString().toLowerCase();
      return (f.includes(this.first.toLowerCase()) && s.includes(this.second.toLowerCase()));
    }

  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }


  /**
   * @description Filtra la tabla de proveedores
   * @param filterValue Palabra clave para filtrar,
   * @return void
   * @author Carlos Albornoz
   */
  public filterTable(filterValue: string, event: KeyboardEvent): void {
    if (event.key !== 'Tab') {
      this.dataSource.filter = filterValue.toLowerCase();  
      if (this.dataSource.paginator) {
        this.dataSource.paginator.firstPage();
      }
    }

  }

  /**
   * @description Manda a cerrar el dialog
   * @param data Data que se va a mandar de respuesta
   * @return void
   * @author Miguel Ramírez
   */
  public closeDialog(data?: any): void {
      this.dialogRef.close((data) ? data : null);
  }

}
