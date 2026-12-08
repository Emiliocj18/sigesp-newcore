import { Component, OnInit, ViewChild, Optional, Inject, ChangeDetectionStrategy } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ICatalogo } from '../../../core/interfaces/Catalogo';

@Component({
  standalone: false,
  selector: 'app-catalogo',
  templateUrl: './catalogo.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./catalogo.component.scss']
})
export class CatalogoComponent implements OnInit {

  @ViewChild(MatPaginator) paginator: MatPaginator; 
  @ViewChild(MatSort) sort: MatSort;

  public dataSource: MatTableDataSource<ICatalogo>;
  public colunms: string[];
  public names: string[] = [];

  constructor(@Optional() private dialogRef: MatDialogRef<CatalogoComponent>,
  @Optional() @Inject(MAT_DIALOG_DATA) public dialogData: ICatalogo) { }

  ngOnInit() {
    this.colunms = this.dialogData.columns
    this.dataSource = new MatTableDataSource(this.dialogData.dataSource);
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    if (this.dialogData.columnNames) {
      this.names = this.dialogData.columnNames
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
   * @author Miguel Ramírez
   */
  public filterTable(event: any): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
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
