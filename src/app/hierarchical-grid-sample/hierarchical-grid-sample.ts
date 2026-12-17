import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IGX_HIERARCHICAL_GRID_DIRECTIVES } from '@infragistics/igniteui-angular/grids/hierarchical-grid';
import { SINGERS } from './data';

@Component({
  selector: 'app-hierarchical-grid-sample',
  templateUrl: './hierarchical-grid-sample.html',
  styleUrl: './hierarchical-grid-sample.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IGX_HIERARCHICAL_GRID_DIRECTIVES],
})
export class HierarchicalGridSample {
  protected readonly localData = SINGERS;
  protected readonly exitCount = signal(0);

  protected editExit(): void {
    console.log('editExit');
    this.exitCount.update((n) => n + 1);
  }
}
