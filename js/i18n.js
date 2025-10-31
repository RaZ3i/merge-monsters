// js/i18n.js
class Localization {
    constructor() {
        this.languages = {
            en: {
                gameTitle: "Merge Monsters",
                energy: "Energy",
                tapToPlay: "Tap to play",
                notEnoughEnergy: "Not enough energy! Watch ad to get more?",
                buyEnergy: "Buy Energy",
                watchAd: "Watch Ad",
                shop: "Shop",
                level: "Level",
                score: "Score"
            },
            ru: {
                gameTitle: "Монстры Слияния", 
                energy: "Энергия",
                tapToPlay: "Нажмите чтобы играть",
                notEnoughEnergy: "Недостаточно энергии! Посмотреть рекламу для получения?",
                buyEnergy: "Купить энергию",
                watchAd: "Смотреть рекламу",
                shop: "Магазин",
                level: "Уровень",
                score: "Счет"
            }
        };
        this.currentLang = 'en';
    }

    detectLanguage() {
        const tg = window.Telegram?.WebApp;
        if (tg) {
            const lang = tg.initDataUnsafe?.user?.language_code || 'en';
            return lang.startsWith('ru') ? 'ru' : 'en';
        }
        return navigator.language.startsWith('ru') ? 'ru' : 'en';
    }

    setLanguage(lang) {
        this.currentLang = lang;
        this.updateUI();
    }

    t(key) {
        return this.languages[this.currentLang]?.[key] || this.languages.en[key] || key;
    }

    updateUI() {
        // Обновляем все тексты на странице
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            element.textContent = this.t(key);
        });
    }
}

const i18n = new Localization();