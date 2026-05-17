<span style="font-size:12pt">JavaScript</span>  
# CustomConfirm Sample  

## サンプルフォルダ構成  

```text
Confirm/                      # これがプロジェクトフォルダ
├── CustomConfirm/            # CustomConfirmライブラリのフォルダ  
└── CustomConfirm.html        # プロジェクトメインファイル(CustomConfirmライブラリを動かすHTMLファイル)
```

## Sample  

```javascript
<!DOCTYPE html>
<html lang="jp">
<head>
    <meta charset="UTF-8">
    <title>Confirm</title>
    <link rel="stylesheet" href="./CustomConfirm/Confirm_base.css">
    <style>
        body {
            font-family: Arial, Helvetica, sans-serif;
            text-align: center;
            margin: 10px auto;
        }
        #confirmBtn {
            display: flex;
            flex-direction: row;
            align-items: center;
            justify-content: center;
            border-radius: 5px;
            width: 200px;
            height: 35px;
            font-weight: bold;
            margin: 10px auto;
        }
        #confirmBtn {
            background-color: aquamarine
        }

        /* 以下のようにOKボタンとキャンセルボタンの色をそれぞれ設定できる */
        /* OKボタン */
        /* #confirm_consent_btn {
            color: chartreuse;
        } */
        /* キャンセルボタン */
        /* #confirm_cancel_btn {
            color: chocolate;
        } */
    </style>
</head>
<body>
    <h1>DEMO of Confirm</h1>
    <p id="confirmBtn">show Confirm!!</p>
    <p id="contents">Result: No Result...</p>
    <div id="confirm"></div>
</body>
<script type="module" src="./CustomConfirm/Confirm.js"></script>
<script>
    const confirmBtn = document.getElementById('confirmBtn');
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
</html>
```


