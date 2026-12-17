# [Ignite UI for Angular 10.2 新機能] IgxGrid、IgxTreeGrid、IgxHierarchicalGridのonCellEditCancel イベント廃止とcellEditExit イベント追加

IgxGrid、IgxTreeGrid、IgxHierarchicalGrid で、行編集の終了時に `cellEditExit` イベントを受け取るサンプルです。

旧版の `onCellEditCancel` イベントは廃止され、セルの編集を終了したときに発生する `cellEditExit` イベントが追加されました。
このサンプルでは、3 種類のグリッドそれぞれの `cellEditExit` イベントを購読し、発生するたびにコンソールへログを出して、画面上の発生回数を増やします。

詳しい解説は、KB 記事「[[Ignite UI for Angular 10.2 新機能] IgxGrid、IgxTreeGrid、IgxHierarchicalGridのonCellEditCancel イベント廃止とcellEditExit イベント追加](https://kb.jp.infragistics.com/?p=4557)」を参照してください。

## ポイント

- [src/app/grid-sample/grid-sample.html](src/app/grid-sample/grid-sample.html): 行編集を有効にした IgxGrid に、`(cellEditExit)` を設定しています。
- [src/app/tree-grid-sample/tree-grid-sample.html](src/app/tree-grid-sample/tree-grid-sample.html): IgxTreeGrid に `(cellEditExit)` を設定しています。
- [src/app/hierarchical-grid-sample/hierarchical-grid-sample.html](src/app/hierarchical-grid-sample/hierarchical-grid-sample.html): IgxHierarchicalGrid に `(cellEditExit)` を設定しています。
- [src/app/app.routes.ts](src/app/app.routes.ts): 3 種類のグリッドのページを、ルートに割り当てています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
