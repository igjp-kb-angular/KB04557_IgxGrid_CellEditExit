import { Routes } from '@angular/router';
import { Home } from './home/home';
import { GridSample } from './grid-sample/grid-sample';
import { TreeGridSample } from './tree-grid-sample/tree-grid-sample';
import { HierarchicalGridSample } from './hierarchical-grid-sample/hierarchical-grid-sample';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home, data: { text: 'Home' } },
  { path: 'grid', component: GridSample, data: { text: 'Grid' } },
  { path: 'tree-grid', component: TreeGridSample, data: { text: 'Tree Grid' } },
  { path: 'hierarchical-grid', component: HierarchicalGridSample, data: { text: 'Hierarchical Grid' } },
];
