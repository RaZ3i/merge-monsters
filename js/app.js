// js/app.js - ОБНОВЛЕННАЯ ВЕРСИЯ С ПРОВЕРКАМИ
let game;

// Сначала объявим все глобальные функции
window.showShop = function() {
    console.log('showShop called');
    if (typeof paymentSystem !== 'undefined' && paymentSystem.showShop) {
        paymentSystem.showShop();
    } else {
        console.error('PaymentSystem not available yet');
        // Показываем простой alert пока система не готова
        alert(i18n?.t('shop') || 'Shop');
    }
}

window.showEnergyShop = function() {
    console.log('showEnergyShop called');
    closeModal('energyModal');
    showShop();
}

window.showAdForEnergy = function() {
    console.log('showAdForEnergy called');
    if (typeof adSystem !== 'undefined' && adSystem.showAdForEnergy) {
        adSystem.showAdForEnergy();
    } else {
        console.error('AdSystem not available yet');
        // Даем бесплатную энергию для теста
        if (game) {
            game.energy = Math.min(game.energy + 25, game.maxEnergy);
            game.updateUI();
        }
    }
}

window.closeModal = function(modalId) {
    console.log('Closing modal:', modalId);
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

function init() {
    console.log('Initializing game...');
    
    // Проверяем что все системы загружены
    if (typeof i18n === 'undefined') {
        console.error('i18n not loaded');
        return;
    }
    
    // Инициализация локализации
    i18n.currentLang = i18n.detectLanguage();
    i18n.updateUI();
    console.log('Language set to:', i18n.currentLang);

    // Инициализация платежной системы
    if (typeof paymentSystem !== 'undefined') {
        paymentSystem.init();
        console.log('PaymentSystem initialized');
    } else {
        console.error('PaymentSystem not found');
    }

    // Инициализация игры
    if (typeof MergeGame !== 'undefined') {
        game = new MergeGame();
        console.log('Game created');
    } else {
        console.error('MergeGame class not found');
    }

    // Восстановление энергии со временем
    setInterval(() => {
        if (game && game.energy < game.maxEnergy) {
            game.energy = Math.min(game.energy + 1, game.maxEnergy);
            game.updateUI();
        }
    }, 30000);

    console.log('Game initialization complete');
    console.log('Available systems:', {
        i18n: !!i18n,
        paymentSystem: !!paymentSystem,
        adSystem: !!adSystem,
        MergeGame: !!MergeGame
    });
}

// Запуск когда DOM загружен
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}