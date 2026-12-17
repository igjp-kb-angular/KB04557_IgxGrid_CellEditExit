import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IGX_TREE_GRID_DIRECTIVES } from '@infragistics/igniteui-angular/grids/tree-grid';
import { EMPLOYEE_DATA } from './local-data';

@Component({
  selector: 'app-tree-grid-sample',
  templateUrl: './tree-grid-sample.html',
  styleUrl: './tree-grid-sample.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IGX_TREE_GRID_DIRECTIVES],
})
export class TreeGridSample {
  protected readonly localData = EMPLOYEE_DATA;
  protected readonly exitCount = signal(0);

  protected editExit(): void {
    console.log('editExit');
    this.exitCount.update((n) => n + 1);
  }
}
