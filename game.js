class CinemaTycoonGame {
    constructor() {
        this.initializeGame();
        this.bindEvents();
        this.renderUI();
    }

    initializeGame() {
        this.gameState = {
            money: 50000,
            day: 1,
            satisfaction: 75,
            totalCustomers: 0,
            totalIncome: 0,
            totalExpenses: 0,
            isPaused: false,
            
            auditoriums: [
                { id: 1, name: '1号厅', seats: 50, quality: 'standard' }
            ],
            
            schedules: [],
            
            inventory: {
                'popcorn_small': { quantity: 20, name: '小份爆米花', price: 15, cost: 5 },
                'popcorn_large': { quantity: 15, name: '大份爆米花', price: 25, cost: 10 },
                'cola_small': { quantity: 30, name: '小杯可乐', price: 10, cost: 3 },
                'cola_large': { quantity: 20, name: '大杯可乐', price: 18, cost: 6 },
                'hotdog': { quantity: 15, name: '热狗', price: 12, cost: 4 },
                'ice_cream': { quantity: 10, name: '冰淇淋', price: 20, cost: 8 }
            },
            
            shopItems: {
                'popcorn_small': { name: '小份爆米花', price: 15, cost: 5, purchasePrice: 50 },
                'popcorn_large': { name: '大份爆米花', price: 25, cost: 10, purchasePrice: 100 },
                'cola_small': { name: '小杯可乐', price: 10, cost: 3, purchasePrice: 30 },
                'cola_large': { name: '大杯可乐', price: 18, cost: 6, purchasePrice: 60 },
                'hotdog': { name: '热狗', price: 12, cost: 4, purchasePrice: 40 },
                'ice_cream': { name: '冰淇淋', price: 20, cost: 8, purchasePrice: 80 }
            },
            
            availableMovies: [
                { id: 'movie_1', title: '星际迷途', genre: '科幻', duration: 120, basePrice: 50, popularity: 85, rating: 8.5 },
                { id: 'movie_2', title: '夏日恋歌', genre: '爱情', duration: 105, basePrice: 45, popularity: 70, rating: 7.2 },
                { id: 'movie_3', title: '暗夜追踪', genre: '动作', duration: 115, basePrice: 55, popularity: 90, rating: 8.8 },
                { id: 'movie_4', title: '欢乐家族', genre: '喜剧', duration: 95, basePrice: 40, popularity: 65, rating: 6.9 },
                { id: 'movie_5', title: '古堡惊魂', genre: '恐怖', duration: 110, basePrice: 48, popularity: 75, rating: 7.5 },
                { id: 'movie_6', title: '历史风云', genre: '历史', duration: 135, basePrice: 52, popularity: 60, rating: 8.2 }
            ],
            
            selectedMovie: null,
            
            purchaseCart: {},
            
            upgrades: {
                auditoriums: [
                    { 
                        id: 'add_auditorium_2', 
                        name: '新建2号厅', 
                        description: '增加一个新的放映厅，可容纳50名观众',
                        cost: 30000,
                        effect: { type: 'add_auditorium', seats: 50 },
                        purchased: false
                    },
                    { 
                        id: 'add_auditorium_3', 
                        name: '新建3号厅', 
                        description: '增加一个新的放映厅，可容纳50名观众',
                        cost: 40000,
                        effect: { type: 'add_auditorium', seats: 50 },
                        purchased: false,
                        requires: 'add_auditorium_2'
                    },
                    { 
                        id: 'upgrade_seats_1', 
                        name: '升级1号厅座位', 
                        description: '将1号厅升级为豪华座椅，提升顾客满意度',
                        cost: 15000,
                        effect: { type: 'upgrade_auditorium', auditoriumId: 1, quality: 'luxury', satisfactionBonus: 5 },
                        purchased: false
                    }
                ],
                facilities: [
                    { 
                        id: 'upgrade_screen', 
                        name: '升级放映设备', 
                        description: '安装4K激光放映机，提升观影体验',
                        cost: 25000,
                        effect: { type: 'satisfaction', bonus: 8 },
                        purchased: false
                    },
                    { 
                        id: 'upgrade_sound', 
                        name: '升级音响系统', 
                        description: '安装杜比全景声系统，提升音效体验',
                        cost: 20000,
                        effect: { type: 'satisfaction', bonus: 6 },
                        purchased: false
                    },
                    { 
                        id: 'upgrade_lobby', 
                        name: '翻新大厅', 
                        description: '重新装修大厅，提升整体形象',
                        cost: 15000,
                        effect: { type: 'satisfaction', bonus: 5 },
                        purchased: false
                    },
                    { 
                        id: 'add_parking', 
                        name: '扩建停车场', 
                        description: '增加停车位，吸引更多驾车顾客',
                        cost: 10000,
                        effect: { type: 'customer', bonus: 10 },
                        purchased: false
                    }
                ],
                services: [
                    { 
                        id: 'hire_staff', 
                        name: '雇佣更多员工', 
                        description: '增加服务人员，减少等待时间',
                        cost: 5000,
                        effect: { type: 'satisfaction', bonus: 4 },
                        purchased: false
                    },
                    { 
                        id: 'upgrade_lighting', 
                        name: '升级照明系统', 
                        description: '安装节能照明，提升环境舒适度',
                        cost: 8000,
                        effect: { type: 'satisfaction', bonus: 3 },
                        purchased: false
                    },
                    { 
                        id: 'add_wifi', 
                        name: '提供免费WiFi', 
                        description: '为顾客提供免费高速WiFi',
                        cost: 3000,
                        effect: { type: 'satisfaction', bonus: 2 },
                        purchased: false
                    }
                ]
            },
            
            movieStats: {},
            productStats: {},
            
            dailySummary: {
                customers: 0,
                boxOffice: 0,
                productIncome: 0,
                expenses: 0
            }
        };
    }

    bindEvents() {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.closest('.nav-btn').dataset.tab));
        });

        document.getElementById('next-day-btn').addEventListener('click', () => this.nextDay());
        document.getElementById('pause-btn').addEventListener('click', () => this.togglePause());
        document.getElementById('close-summary-btn').addEventListener('click', () => this.closeDaySummary());

        document.getElementById('add-schedule-btn').addEventListener('click', () => this.addSchedule());
        document.getElementById('confirm-purchase-btn').addEventListener('click', () => this.confirmPurchase());
    }

    switchTab(tabName) {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === `${tabName}-tab`);
        });
        
        if (tabName === 'stats') {
            this.renderStats();
        } else if (tabName === 'upgrade') {
            this.renderUpgrades();
        }
    }

    renderUI() {
        this.updateDisplay();
        this.renderAuditoriums();
        this.renderTodayMovies();
        this.renderAvailableMovies();
        this.renderScheduleList();
        this.renderInventory();
        this.renderShop();
        this.renderUpgrades();
        this.renderRealtimeIncome();
        this.renderTicketOffice();
    }

    getExpectedStats() {
        let expectedCustomers = 0;
        let expectedRevenue = 0;
        let detailedStats = [];

        this.gameState.schedules.forEach(schedule => {
            const movie = this.gameState.availableMovies.find(m => m.id === schedule.movieId);
            const auditorium = this.gameState.auditoriums.find(a => a.id === schedule.auditoriumId);
            
            const baseAttendance = (movie.popularity / 100) * (this.gameState.satisfaction / 100);
            const expectedAttendance = Math.floor(auditorium.seats * baseAttendance * 0.7);
            const expectedBoxOffice = expectedAttendance * movie.basePrice;
            
            expectedCustomers += expectedAttendance;
            expectedRevenue += expectedBoxOffice;

            detailedStats.push({
                movieTitle: movie.title,
                time: schedule.time,
                auditorium: auditorium.name,
                moviePrice: movie.basePrice,
                expectedCustomers: expectedAttendance,
                expectedBoxOffice: expectedBoxOffice,
                popularity: movie.popularity
            });
        });

        const expectedProductIncome = Math.floor(expectedCustomers * 0.6 * 12);

        return { 
            expectedCustomers, 
            expectedRevenue, 
            expectedProductIncome,
            detailedStats 
        };
    }

    updateDisplay() {
        const expected = this.getExpectedStats();
        
        document.getElementById('money-display').textContent = `¥${this.formatNumber(this.gameState.money)}`;
        document.getElementById('satisfaction-display').textContent = `${Math.round(this.gameState.satisfaction)}%`;
        
        const customersEl = document.getElementById('customers-display');
        if (this.gameState.schedules.length > 0) {
            customersEl.textContent = `预计 ${expected.expectedCustomers} 人`;
            customersEl.title = `预计票房：¥${this.formatNumber(expected.expectedRevenue)}`;
        } else {
            customersEl.textContent = this.gameState.dailySummary.customers > 0 ? 
                this.gameState.dailySummary.customers : '待排片';
        }
        
        document.getElementById('day-display').textContent = `第 ${this.gameState.day} 天`;
    }

    formatNumber(num) {
        return num.toLocaleString('zh-CN');
    }

    renderRealtimeIncome() {
        const expected = this.getExpectedStats();
        
        const boxOfficeEl = document.getElementById('realtime-box-office');
        const productIncomeEl = document.getElementById('realtime-product-income');
        const totalIncomeEl = document.getElementById('realtime-total-income');
        const breakdownEl = document.getElementById('income-breakdown-list');

        if (this.gameState.schedules.length === 0) {
            boxOfficeEl.textContent = '¥0';
            productIncomeEl.textContent = '¥0';
            totalIncomeEl.textContent = '¥0';
            breakdownEl.innerHTML = '<p class="empty-hint">排片后显示详细收入预测</p>';
            return;
        }

        const totalIncome = expected.expectedRevenue + expected.expectedProductIncome;
        
        boxOfficeEl.textContent = `¥${this.formatNumber(expected.expectedRevenue)}`;
        productIncomeEl.textContent = `¥${this.formatNumber(expected.expectedProductIncome)}`;
        totalIncomeEl.textContent = `¥${this.formatNumber(totalIncome)}`;

        breakdownEl.innerHTML = '';
        
        expected.detailedStats.forEach((stat, index) => {
            const item = document.createElement('div');
            item.className = 'breakdown-item';
            item.style.animationDelay = `${index * 0.1}s`;
            
            const progressWidth = Math.min(100, (stat.popularity / 100) * 100);
            
            item.innerHTML = `
                <div class="breakdown-header">
                    <span class="breakdown-movie">${stat.movieTitle}</span>
                    <span class="breakdown-time">${stat.time} | ${stat.auditorium}</span>
                </div>
                <div class="breakdown-details">
                    <div class="detail-row">
                        <span class="detail-label">票价</span>
                        <span class="detail-value">¥${stat.moviePrice}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">预计观众</span>
                        <span class="detail-value">${stat.expectedCustomers}人</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">预计票房</span>
                        <span class="detail-value highlight">¥${this.formatNumber(stat.expectedBoxOffice)}</span>
                    </div>
                </div>
                <div class="popularity-bar">
                    <span class="bar-label">人气指数</span>
                    <div class="bar-container">
                        <div class="bar-fill" style="width: ${progressWidth}%"></div>
                    </div>
                    <span class="bar-value">${stat.popularity}%</span>
                </div>
            `;
            breakdownEl.appendChild(item);
        });
    }

    renderTicketOffice() {
        const expected = this.getExpectedStats();
        
        const ticketsSoldEl = document.getElementById('tickets-sold');
        const queueLengthEl = document.getElementById('queue-length');
        const queuePeopleEl = document.getElementById('queue-people');

        if (ticketsSoldEl) {
            ticketsSoldEl.textContent = expected.expectedCustomers;
        }

        const queueLength = Math.min(8, Math.floor(expected.expectedCustomers * 0.15));
        if (queueLengthEl) {
            queueLengthEl.textContent = queueLength;
        }

        if (queuePeopleEl) {
            queuePeopleEl.innerHTML = '';
            
            for (let i = 0; i < queueLength; i++) {
                const person = document.createElement('div');
                person.className = `queue-person ${i === 0 ? 'front' : ''}`;
                person.style.animationDelay = `${i * 0.15}s`;
                
                const personEmojis = ['👨', '👩', '👴', '👵', '🧑', '👧', '👦', '🧔'];
                const randomEmoji = personEmojis[Math.floor(Math.random() * personEmojis.length)];
                
                person.innerHTML = `
                    <span class="person-emoji">${randomEmoji}</span>
                    <span class="person-bubble">🎟️</span>
                `;
                
                queuePeopleEl.appendChild(person);
            }
        }

        if (this.gameState.schedules.length > 0) {
            const firstSchedule = this.gameState.schedules[0];
            const movie = this.gameState.availableMovies.find(m => m.id === firstSchedule.movieId);
            
            const previewTitleEl = document.querySelector('.preview-title');
            const previewPriceEl = document.querySelector('.preview-price');
            
            if (previewTitleEl && movie) {
                previewTitleEl.textContent = movie.title;
            }
            if (previewPriceEl && movie) {
                previewPriceEl.textContent = `¥${movie.basePrice}`;
            }
        }
    }

    renderAuditoriums() {
        const list = document.getElementById('auditoriums-list');
        list.innerHTML = '';
        
        this.gameState.auditoriums.forEach(auditorium => {
            const isScheduled = this.gameState.schedules.some(s => s.auditoriumId === auditorium.id);
            const statusClass = isScheduled ? 'scheduled' : 'available';
            const statusText = isScheduled ? '排片中' : '空闲';
            
            const item = document.createElement('div');
            item.className = 'auditorium-item';
            item.innerHTML = `
                <span class="auditorium-name">${auditorium.name}</span>
                <span class="auditorium-seats">${auditorium.seats}座</span>
                <span class="auditorium-status ${statusClass}">${statusText}</span>
            `;
            list.appendChild(item);
        });

        const select = document.getElementById('auditorium-select');
        select.innerHTML = '';
        this.gameState.auditoriums.forEach(auditorium => {
            const option = document.createElement('option');
            option.value = auditorium.id;
            option.textContent = `${auditorium.name} (${auditorium.seats}座)`;
            select.appendChild(option);
        });
    }

    renderTodayMovies() {
        const list = document.getElementById('today-movies');
        list.innerHTML = '';
        
        if (this.gameState.schedules.length === 0) {
            list.innerHTML = '<p class="empty-hint">暂无排片，去排片页面安排吧！</p>';
            return;
        }

        this.gameState.schedules.forEach(schedule => {
            const movie = this.gameState.availableMovies.find(m => m.id === schedule.movieId);
            const auditorium = this.gameState.auditoriums.find(a => a.id === schedule.auditoriumId);
            
            const item = document.createElement('div');
            item.className = 'movie-item small';
            item.innerHTML = `
                <div class="movie-info">
                    <span class="movie-title">${movie.title}</span>
                    <span class="movie-time">${schedule.time}</span>
                </div>
                <div class="movie-meta">
                    <span>${auditorium.name}</span>
                    <span>¥${movie.basePrice}</span>
                </div>
            `;
            list.appendChild(item);
        });
    }

    renderAvailableMovies() {
        const grid = document.getElementById('available-movies');
        grid.innerHTML = '';

        this.gameState.availableMovies.forEach(movie => {
            const card = document.createElement('div');
            card.className = `movie-card ${this.gameState.selectedMovie === movie.id ? 'selected' : ''}`;
            card.dataset.movieId = movie.id;
            card.innerHTML = `
                <div class="movie-poster">
                    <span class="genre-badge">${movie.genre}</span>
                </div>
                <div class="movie-details">
                    <h3 class="movie-title">${movie.title}</h3>
                    <div class="movie-meta">
                        <span class="meta-item">⏱️ ${movie.duration}分钟</span>
                        <span class="meta-item">💰 ¥${movie.basePrice}</span>
                        <span class="meta-item rating">⭐ ${movie.rating}</span>
                    </div>
                    <div class="movie-stats">
                        <div class="stat-bar">
                            <span>人气</span>
                            <div class="bar">
                                <div class="bar-fill" style="width: ${movie.popularity}%"></div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            card.addEventListener('click', () => this.selectMovie(movie.id));
            grid.appendChild(card);
        });
    }

    selectMovie(movieId) {
        this.gameState.selectedMovie = movieId;
        this.renderAvailableMovies();
        
        const preview = document.getElementById('selected-movie-preview');
        const movie = this.gameState.availableMovies.find(m => m.id === movieId);
        
        if (movie) {
            preview.innerHTML = `
                <div class="selected-movie-info">
                    <h4>${movie.title}</h4>
                    <p><strong>类型：</strong>${movie.genre}</p>
                    <p><strong>时长：</strong>${movie.duration}分钟</p>
                    <p><strong>票价：</strong>¥${movie.basePrice}</p>
                    <p><strong>评分：</strong>⭐ ${movie.rating}</p>
                    <p><strong>人气：</strong>${movie.popularity}%</p>
                </div>
            `;
        }
    }

    addSchedule() {
        if (!this.gameState.selectedMovie) {
            this.showNotification('请先选择一部电影！', 'warning');
            return;
        }

        const auditoriumId = parseInt(document.getElementById('auditorium-select').value);
        const time = document.getElementById('time-select').value;

        const conflict = this.gameState.schedules.some(s => 
            s.auditoriumId === auditoriumId && s.time === time
        );

        if (conflict) {
            this.showNotification('该时段该影厅已有排片！', 'warning');
            return;
        }

        this.gameState.schedules.push({
            id: Date.now(),
            movieId: this.gameState.selectedMovie,
            auditoriumId: auditoriumId,
            time: time
        });

        this.showNotification('排片成功！', 'success');
        this.renderScheduleList();
        this.renderTodayMovies();
        this.renderAuditoriums();
        this.updateDisplay();
        this.renderRealtimeIncome();
        this.renderTicketOffice();
    }

    renderScheduleList() {
        const list = document.getElementById('scheduled-movies');
        list.innerHTML = '';

        if (this.gameState.schedules.length === 0) {
            list.innerHTML = '<p class="empty-hint">暂无排片</p>';
            return;
        }

        const sortedSchedules = [...this.gameState.schedules].sort((a, b) => {
            if (a.auditoriumId !== b.auditoriumId) return a.auditoriumId - b.auditoriumId;
            return a.time.localeCompare(b.time);
        });

        sortedSchedules.forEach(schedule => {
            const movie = this.gameState.availableMovies.find(m => m.id === schedule.movieId);
            const auditorium = this.gameState.auditoriums.find(a => a.id === schedule.auditoriumId);

            const item = document.createElement('div');
            item.className = 'scheduled-item';
            item.innerHTML = `
                <div class="scheduled-info">
                    <span class="scheduled-time">${schedule.time}</span>
                    <span class="scheduled-title">${movie.title}</span>
                    <span class="scheduled-auditorium">${auditorium.name}</span>
                </div>
                <button class="remove-schedule-btn" data-id="${schedule.id}">✕</button>
            `;

            item.querySelector('.remove-schedule-btn').addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                this.removeSchedule(id);
            });

            list.appendChild(item);
        });
    }

    removeSchedule(scheduleId) {
        this.gameState.schedules = this.gameState.schedules.filter(s => s.id !== scheduleId);
        this.showNotification('已取消排片', 'info');
        this.renderScheduleList();
        this.renderTodayMovies();
        this.renderAuditoriums();
        this.updateDisplay();
        this.renderRealtimeIncome();
        this.renderTicketOffice();
    }

    renderInventory() {
        const grid = document.getElementById('inventory-list');
        grid.innerHTML = '';

        Object.entries(this.gameState.inventory).forEach(([id, item]) => {
            const card = document.createElement('div');
            card.className = `inventory-item ${item.quantity < 10 ? 'low-stock' : ''}`;
            card.innerHTML = `
                <div class="item-icon">${this.getItemIcon(id)}</div>
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <span class="item-price">售价：¥${item.price}</span>
                </div>
                <div class="item-stock">
                    <span class="stock-label">库存</span>
                    <span class="stock-value">${item.quantity}</span>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    getItemIcon(itemId) {
        const icons = {
            'popcorn_small': '🍿',
            'popcorn_large': '🍿',
            'cola_small': '🥤',
            'cola_large': '🥤',
            'hotdog': '🌭',
            'ice_cream': '🍦'
        };
        return icons[itemId] || '📦';
    }

    renderShop() {
        const grid = document.getElementById('shop-items');
        grid.innerHTML = '';

        Object.entries(this.gameState.shopItems).forEach(([id, item]) => {
            const inCart = this.gameState.purchaseCart[id] || 0;
            
            const card = document.createElement('div');
            card.className = 'shop-item';
            card.innerHTML = `
                <div class="item-icon">${this.getItemIcon(id)}</div>
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <span class="item-purchase-price">采购价：¥${item.purchasePrice}</span>
                </div>
                <div class="item-controls">
                    <button class="qty-btn minus" data-id="${id}">-</button>
                    <span class="qty-display">${inCart}</span>
                    <button class="qty-btn plus" data-id="${id}">+</button>
                </div>
            `;

            card.querySelectorAll('.qty-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const itemId = e.target.dataset.id;
                    const isPlus = e.target.classList.contains('plus');
                    this.updateCart(itemId, isPlus);
                });
            });

            grid.appendChild(card);
        });

        this.updatePurchaseTotal();
    }

    updateCart(itemId, isPlus) {
        if (!this.gameState.purchaseCart[itemId]) {
            this.gameState.purchaseCart[itemId] = 0;
        }

        if (isPlus) {
            this.gameState.purchaseCart[itemId]++;
        } else {
            if (this.gameState.purchaseCart[itemId] > 0) {
                this.gameState.purchaseCart[itemId]--;
            }
        }

        this.renderShop();
    }

    updatePurchaseTotal() {
        let total = 0;
        Object.entries(this.gameState.purchaseCart).forEach(([id, quantity]) => {
            if (quantity > 0) {
                total += this.gameState.shopItems[id].purchasePrice * quantity;
            }
        });
        document.getElementById('purchase-total').textContent = `¥${this.formatNumber(total)}`;
    }

    confirmPurchase() {
        let total = 0;
        const purchases = [];

        Object.entries(this.gameState.purchaseCart).forEach(([id, quantity]) => {
            if (quantity > 0) {
                const item = this.gameState.shopItems[id];
                const cost = item.purchasePrice * quantity;
                total += cost;
                purchases.push({ id, quantity, item });
            }
        });

        if (total === 0) {
            this.showNotification('购物车为空！', 'warning');
            return;
        }

        if (total > this.gameState.money) {
            this.showNotification('资金不足！', 'error');
            return;
        }

        this.gameState.money -= total;
        this.gameState.totalExpenses += total;
        this.gameState.dailySummary.expenses += total;

        purchases.forEach(purchase => {
            if (!this.gameState.inventory[purchase.id]) {
                this.gameState.inventory[purchase.id] = {
                    quantity: 0,
                    name: purchase.item.name,
                    price: purchase.item.price,
                    cost: purchase.item.cost
                };
            }
            this.gameState.inventory[purchase.id].quantity += purchase.quantity * 10;
        });

        this.gameState.purchaseCart = {};
        this.showNotification(`采购成功！花费 ¥${this.formatNumber(total)}`, 'success');
        this.updateDisplay();
        this.renderInventory();
        this.renderShop();
    }

    renderUpgrades() {
        this.renderUpgradeCategory('auditorium-upgrades', this.gameState.upgrades.auditoriums);
        this.renderUpgradeCategory('facility-upgrades', this.gameState.upgrades.facilities);
        this.renderUpgradeCategory('service-upgrades', this.gameState.upgrades.services);
    }

    renderUpgradeCategory(containerId, upgrades) {
        const container = document.getElementById(containerId);
        container.innerHTML = '';

        upgrades.forEach(upgrade => {
            const canAfford = this.gameState.money >= upgrade.cost;
            const isPurchased = upgrade.purchased;
            const isLocked = upgrade.requires && !this.gameState.upgrades.auditoriums.find(u => u.id === upgrade.requires)?.purchased;

            let statusClass = '';
            if (isPurchased) statusClass = 'purchased';
            else if (isLocked) statusClass = 'locked';
            else if (!canAfford) statusClass = 'unaffordable';

            const card = document.createElement('div');
            card.className = `upgrade-card ${statusClass}`;
            card.innerHTML = `
                <div class="upgrade-header">
                    <h4>${upgrade.name}</h4>
                    <span class="upgrade-cost">${isPurchased ? '已购买' : `¥${this.formatNumber(upgrade.cost)}`}</span>
                </div>
                <p class="upgrade-description">${upgrade.description}</p>
                ${!isPurchased && !isLocked ? `
                    <button class="upgrade-btn" data-id="${upgrade.id}" ${!canAfford ? 'disabled' : ''}>
                        ${canAfford ? '购买' : '资金不足'}
                    </button>
                ` : ''}
                ${isLocked ? '<span class="locked-hint">需要先购买前置升级</span>' : ''}
            `;

            const btn = card.querySelector('.upgrade-btn');
            if (btn) {
                btn.addEventListener('click', () => this.purchaseUpgrade(upgrade.id));
            }

            container.appendChild(card);
        });
    }

    purchaseUpgrade(upgradeId) {
        let upgrade = null;
        
        for (const category of Object.values(this.gameState.upgrades)) {
            upgrade = category.find(u => u.id === upgradeId);
            if (upgrade) break;
        }

        if (!upgrade || upgrade.purchased) return;

        if (this.gameState.money < upgrade.cost) {
            this.showNotification('资金不足！', 'error');
            return;
        }

        if (upgrade.requires) {
            const required = this.gameState.upgrades.auditoriums.find(u => u.id === upgrade.requires);
            if (required && !required.purchased) {
                this.showNotification('需要先购买前置升级！', 'error');
                return;
            }
        }

        this.gameState.money -= upgrade.cost;
        this.gameState.totalExpenses += upgrade.cost;
        this.gameState.dailySummary.expenses += upgrade.cost;
        upgrade.purchased = true;

        this.applyUpgradeEffect(upgrade.effect);

        this.showNotification(`升级成功：${upgrade.name}`, 'success');
        this.updateDisplay();
        this.renderUpgrades();
        this.renderAuditoriums();
    }

    applyUpgradeEffect(effect) {
        switch (effect.type) {
            case 'add_auditorium':
                const newId = this.gameState.auditoriums.length + 1;
                this.gameState.auditoriums.push({
                    id: newId,
                    name: `${newId}号厅`,
                    seats: effect.seats,
                    quality: 'standard'
                });
                break;
            case 'upgrade_auditorium':
                const auditorium = this.gameState.auditoriums.find(a => a.id === effect.auditoriumId);
                if (auditorium) {
                    auditorium.quality = effect.quality;
                }
                if (effect.satisfactionBonus) {
                    this.gameState.satisfaction = Math.min(100, this.gameState.satisfaction + effect.satisfactionBonus);
                }
                break;
            case 'satisfaction':
                this.gameState.satisfaction = Math.min(100, this.gameState.satisfaction + effect.bonus);
                break;
        }
    }

    nextDay() {
        this.simulateDay();
        this.showDaySummary();
    }

    simulateDay() {
        this.gameState.dailySummary = {
            customers: 0,
            boxOffice: 0,
            productIncome: 0,
            expenses: 2000
        };

        this.gameState.totalExpenses += 2000;

        this.gameState.schedules.forEach(schedule => {
            const movie = this.gameState.availableMovies.find(m => m.id === schedule.movieId);
            const auditorium = this.gameState.auditoriums.find(a => a.id === schedule.auditoriumId);

            const baseAttendance = (movie.popularity / 100) * (this.gameState.satisfaction / 100);
            const attendanceFactor = 0.5 + (Math.random() * 0.5);
            const attendanceRate = Math.min(1, baseAttendance * attendanceFactor);

            const customers = Math.floor(auditorium.seats * attendanceRate);
            const boxOffice = customers * movie.basePrice;

            this.gameState.dailySummary.customers += customers;
            this.gameState.dailySummary.boxOffice += boxOffice;
            this.gameState.totalCustomers += customers;
            this.gameState.totalIncome += boxOffice;

            if (!this.gameState.movieStats[movie.id]) {
                this.gameState.movieStats[movie.id] = {
                    title: movie.title,
                    totalCustomers: 0,
                    totalRevenue: 0,
                    screenings: 0
                };
            }
            this.gameState.movieStats[movie.id].totalCustomers += customers;
            this.gameState.movieStats[movie.id].totalRevenue += boxOffice;
            this.gameState.movieStats[movie.id].screenings++;

            const productPurchaseRate = 0.6;
            const purchasingCustomers = Math.floor(customers * productPurchaseRate);

            for (let i = 0; i < purchasingCustomers; i++) {
                const productSale = this.simulateProductSale();
                if (productSale) {
                    this.gameState.dailySummary.productIncome += productSale.revenue;
                    this.gameState.totalIncome += productSale.revenue;
                }
            }
        });

        const dailyProfit = this.gameState.dailySummary.boxOffice + 
                           this.gameState.dailySummary.productIncome - 
                           this.gameState.dailySummary.expenses;

        this.gameState.money += dailyProfit;

        this.updateSatisfaction();

        this.gameState.schedules = [];

        this.gameState.day++;
    }

    simulateProductSale() {
        const availableProducts = Object.entries(this.gameState.inventory)
            .filter(([_, item]) => item.quantity > 0);

        if (availableProducts.length === 0) return null;

        const [productId, product] = availableProducts[Math.floor(Math.random() * availableProducts.length)];
        
        product.quantity--;
        
        if (!this.gameState.productStats[productId]) {
            this.gameState.productStats[productId] = {
                name: product.name,
                totalSold: 0,
                totalRevenue: 0
            };
        }
        this.gameState.productStats[productId].totalSold++;
        this.gameState.productStats[productId].totalRevenue += product.price;

        return {
            productId,
            revenue: product.price
        };
    }

    updateSatisfaction() {
        if (this.gameState.dailySummary.customers === 0) {
            this.gameState.satisfaction = Math.max(50, this.gameState.satisfaction - 2);
            return;
        }

        let satisfactionChange = 0;

        const attendanceRate = this.gameState.schedules.length > 0 ? 
            this.gameState.dailySummary.customers / (this.gameState.schedules.length * 50) : 0;

        if (attendanceRate > 0.8) {
            satisfactionChange += 2;
        } else if (attendanceRate < 0.3) {
            satisfactionChange -= 3;
        }

        const lowStockItems = Object.values(this.gameState.inventory).filter(i => i.quantity < 5).length;
        if (lowStockItems > 0) {
            satisfactionChange -= lowStockItems;
        }

        this.gameState.satisfaction = Math.max(0, Math.min(100, this.gameState.satisfaction + satisfactionChange));
    }

    showDaySummary() {
        const summary = this.gameState.dailySummary;
        const profit = summary.boxOffice + summary.productIncome - summary.expenses;

        document.getElementById('summary-customers').textContent = summary.customers;
        document.getElementById('summary-box-office').textContent = `¥${this.formatNumber(summary.boxOffice)}`;
        document.getElementById('summary-product-income').textContent = `¥${this.formatNumber(summary.productIncome)}`;
        document.getElementById('summary-expenses').textContent = `¥${this.formatNumber(summary.expenses)}`;
        document.getElementById('summary-profit').textContent = `¥${this.formatNumber(profit)}`;
        document.getElementById('summary-profit').className = profit >= 0 ? 'positive' : 'negative';
        document.getElementById('summary-satisfaction').textContent = `${Math.round(this.gameState.satisfaction)}%`;

        document.getElementById('day-summary-modal').classList.add('active');
    }

    closeDaySummary() {
        document.getElementById('day-summary-modal').classList.remove('active');
        this.renderUI();
    }

    togglePause() {
        this.gameState.isPaused = !this.gameState.isPaused;
        const btn = document.getElementById('pause-btn');
        btn.innerHTML = this.gameState.isPaused ? 
            '<span>▶️</span><span>继续游戏</span>' : 
            '<span>⏸️</span><span>暂停游戏</span>';
    }

    renderStats() {
        const netProfit = this.gameState.totalIncome - this.gameState.totalExpenses;
        
        document.getElementById('total-income').textContent = `¥${this.formatNumber(this.gameState.totalIncome)}`;
        document.getElementById('total-expenses').textContent = `¥${this.formatNumber(this.gameState.totalExpenses)}`;
        document.getElementById('net-profit').textContent = `¥${this.formatNumber(netProfit)}`;
        document.getElementById('net-profit').className = netProfit >= 0 ? 'positive' : 'negative';
        document.getElementById('total-customers').textContent = this.formatNumber(this.gameState.totalCustomers);

        this.renderMovieStats();
        this.renderProductStats();
    }

    renderMovieStats() {
        const container = document.getElementById('movie-stats');
        
        if (Object.keys(this.gameState.movieStats).length === 0) {
            container.innerHTML = '<p class="empty-hint">暂无电影统计数据</p>';
            return;
        }

        let html = `
            <table>
                <thead>
                    <tr>
                        <th>电影名称</th>
                        <th>放映场次</th>
                        <th>观影人数</th>
                        <th>票房收入</th>
                    </tr>
                </thead>
                <tbody>
        `;

        Object.values(this.gameState.movieStats).forEach(stat => {
            html += `
                <tr>
                    <td>${stat.title}</td>
                    <td>${stat.screenings}</td>
                    <td>${this.formatNumber(stat.totalCustomers)}</td>
                    <td>¥${this.formatNumber(stat.totalRevenue)}</td>
                </tr>
            `;
        });

        html += '</tbody></table>';
        container.innerHTML = html;
    }

    renderProductStats() {
        const container = document.getElementById('product-stats');
        
        if (Object.keys(this.gameState.productStats).length === 0) {
            container.innerHTML = '<p class="empty-hint">暂无商品销售数据</p>';
            return;
        }

        let html = `
            <table>
                <thead>
                    <tr>
                        <th>商品名称</th>
                        <th>销售数量</th>
                        <th>销售收入</th>
                    </tr>
                </thead>
                <tbody>
        `;

        Object.values(this.gameState.productStats).forEach(stat => {
            html += `
                <tr>
                    <td>${stat.name}</td>
                    <td>${this.formatNumber(stat.totalSold)}</td>
                    <td>¥${this.formatNumber(stat.totalRevenue)}</td>
                </tr>
            `;
        });

        html += '</tbody></table>';
        container.innerHTML = html;
    }

    showNotification(message, type = 'info') {
        const container = document.getElementById('notification-container');
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;

        container.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('fade-out');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new CinemaTycoonGame();
});