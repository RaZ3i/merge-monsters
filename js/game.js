// js/game.js
class MergeGame {
    constructor() {
        this.gridSize = 5;
        this.grid = [];
        this.energy = 100;
        this.maxEnergy = 100;
        this.gems = 10;
        this.score = 0;
        this.level = 1;
        this.energyCost = 5; // энергия за ход
        this.init();
    }

    init() {
        this.createGrid();
        this.spawnInitialMonsters();
        this.updateUI();
    }

    createGrid() {
        const gridElement = document.getElementById('grid');
        gridElement.innerHTML = '';
        this.grid = [];

        for (let y = 0; y < this.gridSize; y++) {
            this.grid[y] = [];
            for (let x = 0; x < this.gridSize; x++) {
                const cell = document.createElement('div');
                cell.className = 'grid-cell';
                cell.dataset.x = x;
                cell.dataset.y = y;
                cell.addEventListener('click', () => this.cellClick(x, y));
                gridElement.appendChild(cell);
                this.grid[y][x] = null;
            }
        }
    }

    spawnInitialMonsters() {
        // Спауним несколько начальных монстров
        for (let i = 0; i < 3; i++) {
            this.spawnRandomMonster();
        }
    }

    spawnRandomMonster() {
        const emptyCells = this.getEmptyCells();
        if (emptyCells.length === 0) return false;

        const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        const monster = {
            type: 1,
            level: 1,
            element: this.createMonsterElement(1)
        };

        this.grid[randomCell.y][randomCell.x] = monster;
        const cellElement = document.querySelector(`[data-x="${randomCell.x}"][data-y="${randomCell.y}"]`);
        cellElement.appendChild(monster.element);

        return true;
    }

    cellClick(x, y) {
        if (this.energy < this.energyCost) {
            this.showEnergyModal();
            return;
        }

        const cell = this.grid[y][x];
        if (cell) {
            // Уже есть монстр - пытаемся улучшить
            this.tryMerge(x, y);
        } else {
            // Пустая клетка - создаем нового монстра
            this.createMonster(x, y);
        }

        this.energy -= this.energyCost;
        this.updateUI();
    }

    createMonster(x, y) {
        const monster = {
            type: 1,
            level: 1,
            element: this.createMonsterElement(1)
        };

        this.grid[y][x] = monster;
        const cellElement = document.querySelector(`[data-x="${x}"][data-y="${y}"]`);
        cellElement.appendChild(monster.element);
    }

    tryMerge(x, y) {
        const currentMonster = this.grid[y][x];
        const adjacentMonsters = this.getAdjacentMonsters(x, y);

        // Ищем монстров того же уровня для слияния
        const sameLevelMonsters = adjacentMonsters.filter(monster => 
            monster.level === currentMonster.level
        );

        if (sameLevelMonsters.length >= 2) {
            // Слияние возможно!
            this.mergeMonsters(currentMonster, sameLevelMonsters);
            this.score += currentMonster.level * 10;
        }
    }

    mergeMonsters(baseMonster, monstersToMerge) {
        baseMonster.level++;
        baseMonster.type = Math.min(baseMonster.type + 1, 5);
        
        // Обновляем внешний вид
        baseMonster.element.remove();
        baseMonster.element = this.createMonsterElement(baseMonster.type);
        
        // Удаляем слитых монстров
        monstersToMerge.forEach(monster => {
            monster.element.remove();
        });

        this.gems += baseMonster.level; // Награда за слияние
    }

    createMonsterElement(type) {
        const element = document.createElement('div');
        element.className = `monster monster-${type}`;
        element.textContent = this.getMonsterEmoji(type);
        element.draggable = true;
        
        element.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', `${type}`);
        });

        return element;
    }

    getMonsterEmoji(type) {
        const emojis = ['🐣', '🐥', '🐔', '🦅', '🐲'];
        return emojis[type - 1] || '❓';
    }

    getEmptyCells() {
        const empty = [];
        for (let y = 0; y < this.gridSize; y++) {
            for (let x = 0; x < this.gridSize; x++) {
                if (!this.grid[y][x]) {
                    empty.push({ x, y });
                }
            }
        }
        return empty;
    }

    getAdjacentMonsters(x, y) {
        const adjacent = [];
        const directions = [[0,1], [1,0], [0,-1], [-1,0]]; // Вверх, право, низ, лево

        directions.forEach(([dx, dy]) => {
            const newX = x + dx;
            const newY = y + dy;
            
            if (newX >= 0 && newX < this.gridSize && newY >= 0 && newY < this.gridSize) {
                const monster = this.grid[newY][newX];
                if (monster) {
                    adjacent.push(monster);
                }
            }
        });

        return adjacent;
    }

    showEnergyModal() {
        document.getElementById('energyModal').style.display = 'block';
    }

    updateUI() {
        document.getElementById('energyValue').textContent = this.energy;
        document.getElementById('gemsValue').textContent = this.gems;
        
        // Обновляем заполнение энергии
        const energyFill = document.querySelector('.energy-fill');
        energyFill.style.width = `${(this.energy / this.maxEnergy) * 100}%`;
    }
}