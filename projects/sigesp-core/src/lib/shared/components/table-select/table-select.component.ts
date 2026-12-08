import { Component, Optional, Inject, ViewChild, AfterViewInit, ChangeDetectionStrategy } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { SelectionModel } from '@angular/cdk/collections';

@Component({
  standalone: false,
  selector: 'app-table-select',
  templateUrl: './table-select.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./table-select.component.scss']
})
export class TableSelectComponent implements AfterViewInit {

  @ViewChild(MatPaginator) paginator: MatPaginator; 
  @ViewChild(MatSort) sort: MatSort;

  columns: string[] = ['select'];
  columnsAux: string[];
  data: any[];
  dataSource: MatTableDataSource<any>;
  selection: SelectionModel<any> = new SelectionModel<any>(true, []);
  selections: any[] = [];
  names: string[] = [];
  loaded: boolean = false;
  //disableMasterToggle: boolean = false;

  constructor(@Optional() private dialogRef: MatDialogRef<TableSelectComponent>,
  @Optional() @Inject(MAT_DIALOG_DATA) public dialogData: ISelect) { 
    
    this.columns.push(...dialogData.columns);
    this.columnsAux = dialogData.columns;
    this.data = dialogData.dataSource;
    this.dataSource = new MatTableDataSource(this.data);
    if (this.dialogData.columnNames) {
      this.names = this.dialogData.columnNames
    }
  //  this.disableMasterToggle = this.dialogData.disableMasterToggle
  }
  


  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
 

  isAllSelected() {
      const numSelected = this.selection.selected.length;
      const numRows = this.dataSource.data.length;
      return numSelected === numRows;
  }

  masterToggle() {    
      this.isAllSelected() ?
      this.selection.clear() :
      this.dataSource.data.forEach(row => this.selection.select(row));
  } 

  checkboxLabel(row?: any): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }

  closeDialog(): void {
    this.dialogRef.close(this.selection.selected);
  }

  cancelDialog(): void {
    this.dialogRef.close(null);
  }

  public filterTable(event: any): void {
    this.selection.clear(); //nuevo 
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();   
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  public getFilter(){
    if(this.dataSource.filter!=''){
      return false;
    }else{     
      return true;
    }
  } 

}

interface ISelect {
  columns: string[],
  dataSource: any[],
  title: string,
  columnNames?: string[],
 // disableMasterToggle: boolean
}
