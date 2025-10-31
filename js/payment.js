 // js/payments.js
class PaymentSystem {
    constructor() {
        this.products = {
            energy_50: {
                id: 'energy_50',
                title: { en: "50 Energy", ru: "50 энергии" },
                description: { 
                    en: "Instant energy refill", 
                    ru: "Мгновенное восстановление энергии" 
                },
                price: 9900,
                currency: "RUB",
                rewards: { energy: 50 }
            },
            energy_100: {
                id: 'energy_100',
                title: { en: "100 Energy", ru: "100 энергии" },
                description: { 
                    en: "Full energy pack", 
                    ru: "Полный запас энергии" 
                },
                price: 17900,
                currency: "RUB", 
                rewards: { energy: 100 }
            },
            starter_pack: {
                id: 'starter_pack',
                title: { en: "Starter Pack", ru: "Стартовый пакет" },
                description: { 
                    en: "500 energy + 100 gems", 
                    ru: "500 энергии + 100 кристаллов" 
                },
                price: 29900,
                currency: "RUB",
                rewards: { energy: 500, gems: 100 }
            }
        };
    }

    init() {
        this.tg = window.Telegram?.WebApp;
        if (this.tg) {
            this.tg.expand();
            this.tg.ready();
        }
    }

    async buyProduct(productId) {
        const product = this.products[productId];
        if (!product) return false;

        const currentLang = i18n.currentLang;
        
        if (this.tg && this.tg.showInvoice) {
            // Telegram Payments
            this.tg.showInvoice({
                title: product.title[currentLang],
                description: product.description[currentLang],
                payload: productId,
                prices: [{ 
                    label: product.currency, 
                    amount: product.price 
                }],
                suggested_tip_amounts: [1000, 5000, 10000]
            }, (status) => {
                if (status === 'paid') {
                    this.processSuccessfulPayment(productId);
                }
            });
        } else {
            // Fallback для тестирования
            this.processSuccessfulPayment(productId);
        }
    }

    processSuccessfulPayment(productId) {
        const product = this.products[productId];
        if (!product) return;

        // Начисляем награды
        if (product.rewards.energy) {
            game.energy = Math.min(game.energy + product.rewards.energy, game.maxEnergy);
        }
        if (product.rewards.gems) {
            game.gems += product.rewards.gems;
        }

        game.updateUI();
        this.showSuccessMessage(productId);
        
        // Вибрация в Telegram
        if (this.tg?.HapticFeedback) {
            this.tg.HapticFeedback.impactOccurred('heavy');
        }
    }

    showSuccessMessage(productId) {
        const messages = {
            en: "Purchase successful!",
            ru: "Покупка успешна!"
        };
        
        alert(messages[i18n.currentLang]);
    }

    showShop() {
        const shopModal = document.getElementById('shopModal');
        const shopItems = document.getElementById('shopItems');
        
        shopItems.innerHTML = '';
        
        Object.values(this.products).forEach(product => {
            const item = document.createElement('div');
            item.className = 'shop-item';
            item.innerHTML = `
                <h3>${product.title[i18n.currentLang]}</h3>
                <p>${product.description[i18n.currentLang]}</p>
                <div class="price">${product.price / 100} ₽</div>
            `;
            item.onclick = () => this.buyProduct(product.id);
            shopItems.appendChild(item);
        });
        
        shopModal.style.display = 'block';
    }
}

const paymentSystem = new PaymentSystem();