import { Component, OnInit } from '@angular/core';
import { SINGERS } from './data';

@Component({
    selector: 'app-hierarchical-grid',
    templateUrl: './hierarchical-grid.component.html',
    styleUrls: ['./hierarchical-grid.component.scss']
})
export class HierarchicalGridComponent implements OnInit {
    public localData;

    public ngOnInit(): void {
        this.localData = SINGERS;
    }

    public editExit(eventArgs) {
        console.log("editExit");
    }
}
