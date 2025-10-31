// js/app.js
let game;

function init() {
    // Инициализация локализации
    i18n.currentLang = i18n.detectLanguage();
    i18n.updateUI();

    // Инициализация платежной системы
    paymentSystem.init();

    // Создание игры
    game = new MergeGame();

    // Восстановление энергии со временем
    setInterval(() => {
        if (game.energy < game.maxEnergy) {
            game.energy = Math.min(game.energy + 1, game.maxEnergy);
            game.updateUI();
        }
    }, 30000); // +1 энергия каждые 30 секунд

    console.log('Game initialized!');
}

// Вспомогательные функции
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function showShop() {
    paymentSystem.showShop();
}

function showEnergyShop() {
    closeModal('energyModal');
    paymentSystem.showShop();
}

function showAdForEnergy() {
    adSystem.showAdForEnergy();
}

// Запуск при загрузке
document.addEventListener('DOMContentLoaded', init);