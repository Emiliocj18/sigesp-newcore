import { Component, OnInit, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  standalone: false,
  selector: 'icon-m',
  templateUrl: './icon.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./icon.component.scss']
})
export class IconComponent implements OnInit {

  @Input() public name: string;
  @Input() public size: string;
  @Input() public color: string;

  constructor() { }

  ngOnInit() {
  }

}
