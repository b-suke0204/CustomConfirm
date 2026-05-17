<span style="font-size:12pt">JavaScript</span>  
# CustomConfirm API Reference  

## Global Functions  

```javascript
async function showConfirm(message, targetPath, commitAction, uncommitAction)
```

以下のように即時関数で定義されているため、呼び出し時は、他の即時関数と命名が被らないようにする  

```javascript
(function (global) {
    global.CustomConfirm = { showConfirm };
})(window);
```

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| showConfirm | `func` | - | Confirmを表示する<br>CustomConfirm.showConfirmのように呼び出す |

### Props  

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| message | `string` | - | Confirmに表示するメッセージ |
| targetPath | `string` | - | CustomConfirmフォルダの一階層上のフォルダ名<br>`/Confirm`のように指定 |
| commitAction | `func` | - | Confirmでコミットされた時の処理 |
| uncommitAction | `func` | - | Confirmでキャンセルされた時の処理 |

## CSS Classes  

| Class | Default | Description |
| --- | --- | --- |
| #confirm_consent_btn | rgba(0, 159, 175, 1.0) | ConfirmのOKボタンのプロパティ |
| #confirm_cancel_btn | rgba(0, 159, 175, 1.0) | Confirmのキャンセルボタンのプロパティ |

