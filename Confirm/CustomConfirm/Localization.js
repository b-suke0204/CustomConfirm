// 25.11.29 B　ローカリゼーションクラス作成

export class Localization {
    i18n = {
        ja: {
            cancel: "キャンセル",
            ok: "OK"
        },
        en: {
            cancel: "Cancel",
            ok: "OK"
        },
        ch: {
            cancel: "取消",
            ok: "确定"
        }
    };

    // 現在の言語を取得する
    getCurrentLanguage(lang = navigator.language.slice(0, 2)) {
        const dict = this.i18n[lang] || this.i18n[en];
        return dict;
    }
}


