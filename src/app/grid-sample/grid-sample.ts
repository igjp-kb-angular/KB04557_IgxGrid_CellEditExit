import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IGX_GRID_DIRECTIVES } from '@infragistics/igniteui-angular/grids/grid';
import { IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { employeesData } from './local-data';

@Component({
  selector: 'app-grid-sample',
  templateUrl: './grid-sample.html',
  styleUrl: './grid-sample.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IGX_GRID_DIRECTIVES],
})
export class GridSample {
  protected readonly localData = employeesData;
  protected readonly exitCount = signal(0);

  // 旧版の onCellEditCancel の代わりに、cellEditExit を使う
  protected editExit(): void {
    console.log('editExit');
    this.exitCount.update((n) => n + 1);
  }

  protected columnInit(column: IgxColumnComponent): void {
    if (column.field === 'RegistererDate') {
      column.formatter = (date: Date) => date.toLocaleDateString();
    }
  }
}
