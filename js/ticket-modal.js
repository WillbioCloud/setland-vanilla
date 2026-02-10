// js/ticket-modal.js

class TicketModal {
    constructor() {
        this.isOpen = false;
        this.step = 1;
        this.tickets = { adult: 1, child: 0, senior: 0 };
        this.prices = { adult: 89.90, child: 44.90, senior: 44.90 };
        this.paymentMethod = 'pix';
        
        // Renderiza o HTML do modal (escondido inicialmente)
        this.render();
        
        // Elementos DOM
        this.overlay = document.getElementById('ticket-modal-overlay');
        this.modal = document.getElementById('ticket-modal-content');
        this.totalEl = document.getElementById('ticket-total');
        
        // Bindings
        this.bindEvents();
        
        // Expor função global para abrir o modal
        window.openTicketModal = () => this.open();
        
        // Ouve mudanças de tema para atualizar visual
        window.addEventListener('themeChange', () => this.updateThemeStyles());
    }

    render() {
        // Se já existe, não recria
        if (document.getElementById('ticket-modal-overlay')) return;

        const html = `
            <div id="ticket-modal-overlay" class="ticket-modal-overlay">
                <div id="ticket-modal-content" class="ticket-modal">
                    
                    <div class="modal-visual-col" id="modal-visual">
                        <div class="modal-visual-overlay">
                            <h3 class="text-3xl font-bold text-white mb-2" id="modal-theme-title">Aventura Épica</h3>
                            <p class="text-white/80 text-sm">Sua jornada através do tempo começa aqui.</p>
                            <div class="mt-4 flex gap-2">
                                <span class="bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs text-white">Seguro</span>
                                <span class="bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs text-white">Instantâneo</span>
                            </div>
                        </div>
                    </div>

                    <div class="modal-form-col">
                        <div class="modal-header">
                            <div>
                                <h2 class="text-xl font-bold text-white">Passaporte Setland</h2>
                                <div class="step-indicator">
                                    <div class="step-dot active" id="dot-1"></div>
                                    <div class="step-dot" id="dot-2"></div>
                                    <div class="step-dot" id="dot-3"></div>
                                </div>
                            </div>
                            <button class="text-slate-400 hover:text-white" onclick="document.getElementById('ticket-modal-overlay').classList.remove('active')">
                                <i data-lucide="x"></i>
                            </button>
                        </div>

                        <div class="modal-body">
                            
                            <div id="step-1" class="step-content active">
                                <div class="form-group">
                                    <label class="block text-sm font-bold text-slate-300 mb-2">Data da Visita</label>
                                    <input type="date" class="form-input" id="visit-date">
                                </div>

                                <h4 class="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 mt-6">Ingressos</h4>
                                
                                ${this.renderTicketRow('adult', 'Adulto', 'Inteira', this.prices.adult)}
                                ${this.renderTicketRow('child', 'Infantil', '06 a 12 anos', this.prices.child)}
                                ${this.renderTicketRow('senior', 'Sênior', 'Acima de 60 anos', this.prices.senior)}
                            </div>

                            <div id="step-2" class="step-content">
                                <h3 class="text-lg font-bold text-white mb-4">Seus Dados</h3>
                                <div class="space-y-4">
                                    <input type="text" placeholder="Nome Completo" class="form-input" id="input-name">
                                    <input type="email" placeholder="E-mail" class="form-input" id="input-email">
                                    <div class="grid grid-cols-2 gap-4">
                                        <input type="text" placeholder="CPF" class="form-input" id="input-cpf">
                                        <input type="tel" placeholder="Telefone" class="form-input" id="input-phone">
                                    </div>
                                </div>
                            </div>

                            <div id="step-3" class="step-content">
                                <h3 class="text-lg font-bold text-white mb-4">Pagamento</h3>
                                <div class="payment-option selected" onclick="ticketModal.setPayment('pix')" id="pay-pix">
                                    <i data-lucide="zap" class="text-accent"></i>
                                    <div class="flex-1">
                                        <span class="font-bold text-white block">PIX</span>
                                        <span class="text-xs text-slate-400">Aprovação imediata</span>
                                    </div>
                                    <div class="w-4 h-4 rounded-full border border-accent bg-accent"></div>
                                </div>
                                <div class="payment-option" onclick="ticketModal.setPayment('card')" id="pay-card">
                                    <i data-lucide="credit-card"></i>
                                    <div class="flex-1">
                                        <span class="font-bold text-white block">Cartão de Crédito</span>
                                        <span class="text-xs text-slate-400">Até 3x sem juros</span>
                                    </div>
                                    <div class="w-4 h-4 rounded-full border border-slate-500"></div>
                                </div>

                                <div class="mt-6 bg-slate-800/50 p-4 rounded-lg">
                                    <div class="flex justify-between mb-2 text-sm text-slate-400">
                                        <span>Subtotal</span>
                                        <span id="checkout-subtotal">R$ 0,00</span>
                                    </div>
                                    <div class="flex justify-between text-lg font-bold text-white pt-2 border-t border-slate-700">
                                        <span>Total</span>
                                        <span id="checkout-total" class="text-accent">R$ 0,00</span>
                                    </div>
                                </div>
                            </div>

                            <div id="step-success" class="step-content text-center py-10">
                                <div class="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
                                    <i data-lucide="check-circle" style="width: 40px; height: 40px;"></i>
                                </div>
                                <h3 class="text-2xl font-bold text-white mb-2">Pedido Confirmado!</h3>
                                <p class="text-slate-400 mb-8">Enviamos os ingressos para seu e-mail.</p>
                                <button class="btn-ticket w-full" onclick="document.getElementById('ticket-modal-overlay').classList.remove('active')">Fechar</button>
                            </div>

                        </div>

                        <div class="modal-footer" id="modal-footer-controls">
                            <div class="text-sm">
                                <span class="text-slate-400 block">Total</span>
                                <span class="text-xl font-bold text-accent" id="footer-total">R$ 89,90</span>
                            </div>
                            <div class="flex gap-3">
                                <button class="btn-outline px-4 py-2 text-sm" id="btn-back" style="display:none">Voltar</button>
                                <button class="btn-ticket px-6 py-2" id="btn-next">Continuar</button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', html);
        
        // Referência global para métodos onclick
        window.ticketModal = this;
        this.updateThemeStyles();
        lucide.createIcons();
    }

    renderTicketRow(type, label, subLabel, price) {
        return `
            <div class="ticket-control-row">
                <div>
                    <div class="font-bold text-white">${label}</div>
                    <div class="text-xs text-slate-400">${subLabel}</div>
                    <div class="text-accent font-mono text-sm mt-1">R$ ${price.toFixed(2).replace('.', ',')}</div>
                </div>
                <div class="flex items-center gap-3">
                    <button class="qty-btn" onclick="ticketModal.updateTicket('${type}', -1)">-</button>
                    <span class="font-bold text-white w-6 text-center" id="qty-${type}">${this.tickets[type]}</span>
                    <button class="qty-btn" onclick="ticketModal.updateTicket('${type}', 1)">+</button>
                </div>
            </div>
        `;
    }

    bindEvents() {
        document.getElementById('btn-next').addEventListener('click', () => this.nextStep());
        document.getElementById('btn-back').addEventListener('click', () => this.prevStep());
        
        // Data mínima = hoje
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('visit-date').value = today;
        document.getElementById('visit-date').min = today;
    }

    open() {
        this.step = 1;
        this.updateUI();
        document.getElementById('ticket-modal-overlay').classList.add('active');
    }

    updateTicket(type, change) {
        const newVal = this.tickets[type] + change;
        if (newVal < 0) return;
        
        this.tickets[type] = newVal;
        document.getElementById(`qty-${type}`).innerText = newVal;
        this.updateTotal();
    }

    updateTotal() {
        const total = (this.tickets.adult * this.prices.adult) + 
                      (this.tickets.child * this.prices.child) + 
                      (this.tickets.senior * this.prices.senior);
        
        const formatted = `R$ ${total.toFixed(2).replace('.', ',')}`;
        document.getElementById('footer-total').innerText = formatted;
        document.getElementById('checkout-subtotal').innerText = formatted;
        document.getElementById('checkout-total').innerText = formatted;
    }

    setPayment(method) {
        this.paymentMethod = method;
        document.querySelectorAll('.payment-option').forEach(el => el.classList.remove('selected', 'border-accent'));
        const selected = document.getElementById(`pay-${method}`);
        selected.classList.add('selected', 'border-accent');
        
        // Atualiza ícone de seleção
        selected.querySelector('.rounded-full').className = 'w-4 h-4 rounded-full border border-accent bg-accent';
        const other = method === 'pix' ? 'card' : 'pix';
        document.getElementById(`pay-${other}`).querySelector('.rounded-full').className = 'w-4 h-4 rounded-full border border-slate-500';
    }

    nextStep() {
        if (this.step === 3) {
            this.finish();
            return;
        }
        
        // Validação simples
        if (this.step === 1) {
            const totalTickets = this.tickets.adult + this.tickets.child + this.tickets.senior;
            if (totalTickets === 0) return alert('Selecione pelo menos um ingresso.');
        }
        if (this.step === 2) {
            const name = document.getElementById('input-name').value;
            if (!name) return alert('Por favor, preencha seu nome.');
        }

        this.step++;
        this.updateUI();
    }

    prevStep() {
        if (this.step > 1) {
            this.step--;
            this.updateUI();
        }
    }

    finish() {
        const btn = document.getElementById('btn-next');
        btn.innerHTML = 'Processando...';
        btn.disabled = true;

        // Simula API
        setTimeout(() => {
            document.querySelectorAll('.step-content').forEach(el => el.classList.remove('active'));
            document.getElementById('step-success').classList.add('active');
            document.getElementById('modal-footer-controls').style.display = 'none';
            btn.innerHTML = 'Confirmar Pagamento';
            btn.disabled = false;
        }, 1500);
    }

    updateUI() {
        // Mostra o step correto
        document.querySelectorAll('.step-content').forEach(el => el.classList.remove('active'));
        document.getElementById(`step-${this.step}`).classList.add('active');

        // Atualiza dots
        for (let i = 1; i <= 3; i++) {
            const dot = document.getElementById(`dot-${i}`);
            dot.classList.toggle('active', i <= this.step);
            dot.style.opacity = i <= this.step ? '1' : '0.3';
        }

        // Botões de Navegação
        const backBtn = document.getElementById('btn-back');
        const nextBtn = document.getElementById('btn-next');
        
        backBtn.style.display = this.step === 1 ? 'none' : 'block';
        nextBtn.innerText = this.step === 3 ? 'Confirmar Pagamento' : 'Continuar';
        
        // Título dinâmico do tema
        this.updateThemeStyles();
    }

    updateThemeStyles() {
        const theme = document.body.getAttribute('data-theme') || 'default';
        const visual = document.getElementById('modal-visual');
        const title = document.getElementById('modal-theme-title');
        
        const assets = {
            default: { img: './assets/castelo-bg.webp', text: 'Aventura Épica' },
            medieval: { img: './assets/castelo-bg.webp', text: 'Jornada Real' },
            glacial: { img: './assets/fundo-castelo.webp', text: 'Expedição Polar' },
            futuristic: { img: './assets/Robo.webp', text: 'Acesso ao Sistema' }
        };

        const current = assets[theme];
        visual.style.backgroundImage = `url(${current.img})`;
        title.innerText = current.text;
    }
}

// Inicializa
document.addEventListener('DOMContentLoaded', () => new TicketModal());