import { Component, OnInit } from '@angular/core';
import { EMPLOYEE_DATA } from './localData';

@Component({
  selector: 'app-custom-tree-grid',
  templateUrl: './custom-tree-grid.component.html',
  styleUrls: ['./custom-tree-grid.component.scss']
})
export class CustomTreeGridComponent implements OnInit {
  public localData: any[];
  title = 'Custom Tree Grid';

  ngOnInit() {
    this.localData = EMPLOYEE_DATA;
  }

  public editExit(eventArgs) {
    console.log("editExit");
  }
}
