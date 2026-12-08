import { Component, OnInit, Inject, Optional, ChangeDetectionStrategy } from '@angular/core';

import { MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  standalone: false,
  selector: 'app-confirm',
  templateUrl: './confirm.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./confirm.component.scss']
})
export class ConfirmComponent implements OnInit {

  constructor(@Optional() private dialogRef: MatDialogRef<ConfirmComponent>,
  @Optional() @Inject(MAT_DIALOG_DATA) public dialogData: ConfirmData) { }

  ngOnInit() {
  }

  /**
   * @description Manda a cerrar la modal
   * @param resp Respuesta de la modal
   */
  closeDialog(resp: boolean): void {
    this.dialogRef.close(resp);
  }

}

interface ConfirmData {
  title: string,
  message: string
}
