# keiyo2 ページ遷移図

```mermaid
stateDiagram-v2
    state "一覧 /keiyo2" as list
    state "詳細 /keiyo2/:number" as detail
    state "編集 /keiyo2/edit/:number" as edit
    state "更新処理 POST /keiyo2/update/:number" as update
    state "新規登録 /keiyo2/create" as create
    state "新規登録処理 POST /keiyo2" as insert
    state "削除処理 /keiyo2/delete/:number" as delete

    [*] --> list
    list --> detail : 駅名をクリック
    detail --> list : 駅一覧に戻る
    detail --> edit : 編集
    edit --> update : 登録
    edit --> list : 駅一覧に戻る
    update --> list : リダイレクト
    list --> create : 追加
    create --> insert : 登録
    insert --> list : 一覧を表示
    list --> delete : 削除
    delete --> list : リダイレクト
```