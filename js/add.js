// js/ads.js
class AdSystem {
    constructor() {
        this.adCooldown = 120000; // 2 минуты между показами
        this.lastAdShown = 0;
        this.adConfig = {
            energyReward: 25,
            gemReward: 1,
            adFrequency: 0.3 // 30% шанс показа
        };
    }

    canShowAd() {
        return (Date.now() - this.lastAdShown) > this.adCooldown;
    }

    showAdForEnergy() {
        if (!this.canShowAd()) {
            this.showAdCooldownMessage();
            return;
        }

        if (Math.random() < this.adConfig.adFrequency) {
            // Показываем рекламу
            this.simulateAdView();
        } else {
            // Бесплатная энергия без рекламы (для лучшего UX)
            this.grantEnergyReward();
        }
    }

    simulateAdView() {
        const modal = document.getElementById('energyModal');
        modal.innerHTML = `
            <div class="modal-content">
                <h3 data-i18n="watchAd">Watch Ad</h3>
                <p>${i18n.t('watchAd')} (30 seconds)</p>
                <div class="ad-timer" id="adTimer">30</div>
                <button onclick="adSystem.completeAdView()">${i18n.t('watchAd')}</button>
                <button onclick="closeModal('energyModal')">×</button>
            </div>
        `;
        i18n.updateUI();

        // Таймер обратного отсчета
        let timeLeft = 30;
        const timer = setInterval(() => {
            timeLeft--;
            const timerElement = document.getElementById('adTimer');
            if (timerElement) {
                timerElement.textContent = timeLeft;
            }
            if (timeLeft <= 0) {
                clearInterval(timer);
                this.completeAdView();
            }
        }, 1000);
    }

    completeAdView() {
        this.lastAdShown = Date.now();
        this.grantEnergyReward();
        closeModal('energyModal');
        
        // Трекинг дохода от рекламы
        this.trackAdRevenue(0.05); // $0.05 за просмотр
    }

    grantEnergyReward() {
        game.energy = Math.min(game.energy + this.adConfig.energyReward, game.maxEnergy);
        game.gems += this.adConfig.gemReward;
        game.updateUI();
        
        if (window.Telegram?.WebApp?.HapticFeedback) {
            window.Telegram.WebApp.HapticFeedback.impactOccurred('medium');
        }
    }

    trackAdRevenue(amount) {
        // Здесь интеграция с рекламной сетью
        console.log(`Ad revenue: $${amount}`);
    }

    showAdCooldownMessage() {
        const timeLeft = Math.ceil((this.adCooldown - (Date.now() - this.lastAdShown)) / 1000);
        const messages = {
            en: `Please wait ${timeLeft} seconds before watching another ad`,
            ru: `Пожалуйста, подождите ${timeLeft} секунд перед просмотром следующей рекламы`
        };
        
        alert(messages[i18n.currentLang]);
    }
}

const adSystem = new AdSystem();