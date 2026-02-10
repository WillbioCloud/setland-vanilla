// js/chat.js

// ATENÇÃO: Em produção, nunca exponha sua API Key no front-end.
// Use um servidor proxy para esconder a chave.
const API_KEY = "SUA_API_KEY_AQUI"; 

export function initChat() {
    // 1. Injeta o HTML do Chat no final do body
    const chatHTML = `
        <div id="gemini-chat-root">
            <button id="chat-toggle" class="chat-btn">
                <i data-lucide="message-circle"></i>
            </button>

            <div id="chat-window" class="chat-window">
                <div class="chat-header">
                    <div class="flex items-center gap-3">
                        <div class="bot-avatar"><i data-lucide="bot"></i></div>
                        <div>
                            <h3>SetBot</h3>
                            <span class="status-dot"></span> <small>Online</small>
                        </div>
                    </div>
                    <button id="chat-close"><i data-lucide="x"></i></button>
                </div>
                
                <div id="chat-messages" class="chat-messages">
                    <div class="msg bot">
                        Olá! Sou o assistente virtual do SetLand. Pergunte sobre ingressos, atrações ou horários! 🎢
                    </div>
                </div>

                <form id="chat-form" class="chat-input-area">
                    <input type="text" id="chat-input" placeholder="Digite sua dúvida..." autocomplete="off">
                    <button type="submit"><i data-lucide="send"></i></button>
                </form>
            </div>
        </div>
    `;

    // Verifica se já existe para não duplicar
    if (!document.getElementById('gemini-chat-root')) {
        document.body.insertAdjacentHTML('beforeend', chatHTML);
        lucide.createIcons();
        setupChatEvents();
    }
}

function setupChatEvents() {
    const toggle = document.getElementById('chat-toggle');
    const close = document.getElementById('chat-close');
    const window = document.getElementById('chat-window');
    const form = document.getElementById('chat-form');
    const input = document.getElementById('chat-input');
    const messages = document.getElementById('chat-messages');

    // Toggle
    const toggleChat = () => window.classList.toggle('active');
    toggle.addEventListener('click', toggleChat);
    close.addEventListener('click', toggleChat);

    // Enviar Mensagem
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;

        // Adiciona msg usuário
        appendMessage('user', text);
        input.value = '';
        
        // Loading
        const loadingId = appendMessage('bot', 'Digitando...', true);

        try {
            // Chamada à API (Simulação se não tiver chave)
            let reply;
            if (API_KEY === "SUA_API_KEY_AQUI") {
                await new Promise(r => setTimeout(r, 1000));
                reply = "⚠️ Configure sua API Key no arquivo js/chat.js para eu funcionar de verdade!";
            } else {
                reply = await callGeminiAPI(text);
            }

            // Remove loading e adiciona resposta
            document.getElementById(loadingId).remove();
            appendMessage('bot', reply);

        } catch (error) {
            document.getElementById(loadingId).remove();
            appendMessage('bot', "Desculpe, tive um erro de conexão.");
        }
    });

    function appendMessage(sender, text, isLoading = false) {
        const div = document.createElement('div');
        div.className = `msg ${sender} ${isLoading ? 'loading' : ''}`;
        div.id = isLoading ? 'loading-msg' : `msg-${Date.now()}`;
        div.innerText = text;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
        return div.id;
    }
}

async function callGeminiAPI(prompt) {
    const systemPrompt = `Você é o SetBot, guia do parque Setland (Medieval, Glacial, Futurista). Responda de forma curta e divertida. Preço: R$ 89,90.`;
    
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`;
    
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts: [{ text: systemPrompt + "\nUsuário: " + prompt }] }]
        })
    });

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
}