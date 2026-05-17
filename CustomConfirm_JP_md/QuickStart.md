<span style="font-size:12pt">JavaScript</span>  
# CustomConfirm QuickStart  

## 導入方法  

**Step1.** GithubからCustomConfirmフォルダをダウンロード  

**Step2.** 使用するHTMLファイルと同じ階層にフォルダを置く  

## CSS読み込み  

カスタムConfirmを使用するプロジェクトファイルに以下のCSSファイルを読み込む  

```javascript
<link rel="stylesheet" href="./CustomConfirm/Confirm_base.css">
```

Confirmのボタンの色を変更したい場合は、以下のCSSを使用する  

```javascript
<style>
    /* OKボタン */
    #confirm_consent_btn {
        color: chartreuse;
    }
    /* キャンセルボタン */
    #confirm_cancel_btn {
        color: chocolate;
    }
</style>
```

## JavaScript読み込み  

カスタムConfirmを使用するプロジェクトファイルに以下のJSファイルを読み込む  

```javascript
<script type="module" src="./CustomConfirm/Confirm.js"></script>
```

## CustomConfirmをbodyに追加  

```javascript
<body>
    <p id="confirmBtn">show Confirm!!</p>
    <div id="confirm"></div>
</body>
```

## Confirmボタン処理追加  

scriptタグにカスタムConfirm表示処理を追加する  

```javascript
<script>
    const confirmBtn = document.getElementById('confirmBtn');
    // CustomConfirmフォルダの一つ上の階層のフォルダ名を指定
    const contents = document.getElementById('contents');
    const targetConfirmPath = "/Confirm"

    showConfirm();

    function showConfirm() {
        confirmBtn.addEventListener('click', (event) => {
            event.preventDefault();
            const message = "Execute the confirm action?";
            CustomConfirm.showConfirm(message, targetConfirmPath, () => {
                // commit action
                contents.textContent = "Result: Executed!!";
            }, () => {
                // uncommit Action
                contents.textContent = "Result: Cancelled";
            });
        });
    }
</script>
```

## See Also  

- ### Sample  
    <a href="./Sample.md" target="_blank">Sample</a>  


