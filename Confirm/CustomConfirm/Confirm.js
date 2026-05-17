// 25.11.29 B　自作コンファームを作成

import { Localization } from "./Localization.js";

// 即時関数で実行し、コンファーム用要素のメモリを保持しない
(function (global) {
    global.CustomConfirm = { showConfirm };
})(window);

// アラート読み込み
async function showConfirm(message, targetPath, commitAction, uncommitAction) {
    const confirmContainer = document.getElementById('confirm');
    // ドキュメントルートからのパスを取得
    const originPath = window.location.origin + targetPath;
    const confirmFilePath = originPath + '/CustomConfirm/Confirm.html';
    const response = await fetch(confirmFilePath);
    const html = await response.text();
    confirmContainer.innerHTML = html;

    applyShowingAnimationConfirm(confirmContainer);

    const localization = new Localization();
    const dict = localization.getCurrentLanguage();

    const confirmConsentBtn = confirmContainer.querySelector('#confirm_consent_btn');
    const confirmCancelBtn = confirmContainer.querySelector('#confirm_cancel_btn');
    const confirmMessage = confirmContainer.querySelector('#confirm_message');
    confirmConsentBtn.textContent = dict.ok;
    confirmCancelBtn.textContent = dict.cancel;
    confirmMessage.textContent = message;  // 25.10.30 野本　アラートのメッセージ反映

    commitConfirm(confirmConsentBtn, confirmContainer, commitAction);  // OK処理
    uncommitConfirm(confirmCancelBtn, confirmContainer, uncommitAction);  // キャンセル処理
}

// コミット処理
function commitConfirm(confirmConsentBtn, confirmContainer, commitAction) {
    confirmConsentBtn.addEventListener('click', () => {
        const confirmContents = confirmContainer.querySelector('#confirm_contents');
        const customConfirm = confirmContainer.querySelector('#custom_confirm');
        applyClosingAnimationConfirm(customConfirm, confirmContents);
        commitAction();
    }, { once: true });
}

// キャンセル処理
function uncommitConfirm(confirmCancelBtn, confirmContainer, uncommitAction) {
    confirmCancelBtn.addEventListener('click', () => {
        const confirmContents = confirmContainer.querySelector('#confirm_contents');
        const customConfirm = confirmContainer.querySelector('#custom_confirm');
        applyClosingAnimationConfirm(customConfirm, confirmContents);
        uncommitAction();
    }, { once: true });
}

// アラート閉じる時のアニメーション
async function applyClosingAnimationConfirm(customConfirm, confirmContents) {
    // 表示時のアニメーションと逆の動きを行う
    const customConfirmAnimation = customConfirm?.animate(
        [
          { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' },
          { opacity: 0, transform: 'translate(-50%, -46%) scale(0.96)' }
        ],
        { duration: 450, easing: 'ease', fill: 'forwards' }
    );
    const confirmContentsAnimation = confirmContents?.animate(
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: 450, easing: 'ease', fill: 'forwards' }
    );
    // 終了待ち → 非表示
    await Promise.all([customConfirmAnimation.finished, confirmContentsAnimation.finished]);
    hiddenconfirmContents(confirmContents, customConfirm);
}

// アラートで使われている要素を非表示にする
function hiddenconfirmContents(confirmContents, customConfirm) {
    confirmContents.style.visibility = 'hidden';
    customConfirm.style.visibility = 'hidden';
}

// アラート表示時のアニメーション
function applyShowingAnimationConfirm(confirmContainer) {
    const confirmContents = confirmContainer.querySelector('#confirm_contents');
    const customConfirm   = confirmContainer.querySelector('#custom_confirm');
    // 表示時は、少し小さめに表示してから一気に設定したサイズにする
    customConfirm?.animate(
        [
            { opacity: 0, transform: 'translate(-50%, -46%) scale(0.96)' },
            { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' }
        ],
        { duration: 220, easing: 'ease', fill: 'forwards' }
    );
    // アラート文言の方は、ただ透明度を変えるだけ
    confirmContents?.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: 220, easing: 'ease', fill: 'forwards' }
    );
}



