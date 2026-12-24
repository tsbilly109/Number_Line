/**
 * Number Line を Web アプリとして表示する。
 * スプレッドシートの「拡張機能」→「Apps Script」に貼り付けて使う。
 * シートの読み書きはしないので、シートの中身が外に出ることはない。
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Number Line')
    // Apps Script では HTML 内の viewport 指定が効かないため、ここで設定する
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
