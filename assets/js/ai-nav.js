/**
 * FS Business Hub — AI Smart Navigation Widget
 * Powered by Google Gemini API (via PHP backend)
 */

(function () {
    'use strict';

    // ── Config ────────────────────────────────────────────────
    const API_ENDPOINT = 'ai-nav.php';
    const WHATSAPP_NUM = '971000000000';
    const TYPING_DELAY = 600;   // ms before showing typing indicator
    const MAX_HISTORY = 20;    // max chat bubbles

    const QUICK_COMMANDS = [
        { label: '🛂 Visa Services', query: 'Visa services dikhao' },
        { label: '🏢 Business Setup', query: 'Business setup ke baare mein batao' },
        { label: '📦 Packages & Pricing', query: 'Packages aur pricing dikhao' },
        { label: '💬 WhatsApp Contact', query: 'WhatsApp par contact karna hai' },
        { label: '⭐ Reviews', query: 'Client reviews dikhao' },
        { label: '📞 Contact Form', query: 'Contact form dikhao' },
    ];

    // ── Inject HTML ───────────────────────────────────────────
    function injectHTML() {
        const html = `
        <!-- AI Nav Widget -->
        <div id="ai-nav-widget" aria-label="AI Navigation Assistant">

            <!-- Trigger Button -->
            <button id="ai-nav-trigger" aria-label="Open AI Guide" title="AI Guide">
                <span class="ai-trigger-icon">✨</span>
                <span class="ai-trigger-label">AI Guide</span>
                <span class="ai-notification-dot"></span>
            </button>

            <!-- Chat Panel -->
            <div id="ai-nav-panel" role="dialog" aria-modal="true" aria-label="AI Navigation Chat">
                <!-- Header -->
                <div class="ai-panel-header">
                    <div class="ai-header-info">
                        <div class="ai-avatar">🤖</div>
                        <div>
                            <div class="ai-name">FS AI Guide</div>
                            <div class="ai-status"><span class="ai-status-dot"></span>Online</div>
                        </div>
                    </div>
                    <button id="ai-panel-close" aria-label="Close AI Guide">✕</button>
                </div>

                <!-- Messages -->
                <div class="ai-messages" id="ai-messages-container">
                    <div class="ai-message ai-bot-message">
                        <div class="ai-bubble">
                            👋 <strong>Assalam o Alaikum!</strong> Main FS Business Hub ka AI Guide hun.<br><br>
                            Aap koi bhi service ke baare mein pooch sakte hain — main detail mein jawab dunga aur us section par bhi le jaonga! 🚀<br><br>
                            <em>✅ Visa | 🏢 Business | 🌟 Golden Visa | 💼 PRO Services</em><br>
                            <em>(English, Urdu, Hindi, Arabic — sab chalega!)</em>
                        </div>
                        <div class="ai-time">${getTime()}</div>
                    </div>
                </div>

                <!-- Quick Commands -->
                <div class="ai-quick-commands" id="ai-quick-commands">
                    ${QUICK_COMMANDS.map(c =>
            `<button class="ai-quick-btn" data-query="${c.query}">${c.label}</button>`
        ).join('')}
                </div>

                <!-- Input -->
                <div class="ai-input-area">
                    <input
                        type="text"
                        id="ai-nav-input"
                        placeholder="Kuch bhi poochein... (e.g. visa chahiye)"
                        autocomplete="off"
                        maxlength="200"
                    />
                    <button id="ai-send-btn" aria-label="Send">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                        </svg>
                    </button>
                </div>
                <div class="ai-footer-note">Powered by Google Gemini AI</div>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
    }

    // ── Helpers ───────────────────────────────────────────────
    function getTime() {
        return new Date().toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' });
    }

    function scrollToSection(sectionId) {
        const el = document.querySelector(sectionId);
        if (!el) return;
        const headerH = document.querySelector('header')?.offsetHeight || 80;
        const top = el.getBoundingClientRect().top + window.scrollY - headerH - 10;
        window.scrollTo({ top, behavior: 'smooth' });
        // Highlight effect
        el.classList.add('ai-section-highlight');
        setTimeout(() => el.classList.remove('ai-section-highlight'), 2000);
    }

    function addMessage(text, type = 'bot', time = true) {
        const container = document.getElementById('ai-messages-container');
        const div = document.createElement('div');
        div.className = `ai-message ai-${type}-message`;
        div.innerHTML = `
            <div class="ai-bubble">${text}</div>
            ${time ? `<div class="ai-time">${getTime()}</div>` : ''}
        `;
        container.appendChild(div);
        // Limit history
        const msgs = container.querySelectorAll('.ai-message');
        if (msgs.length > MAX_HISTORY) msgs[0].remove();
        container.scrollTop = container.scrollHeight;
    }

    // ── Detailed Answer Bubble (formatted info card) ──────────
    function addDetailedAnswer(text) {
        const container = document.getElementById('ai-messages-container');
        const div = document.createElement('div');
        div.className = 'ai-message ai-bot-message';

        // Convert bullet lines (starting with -) to styled HTML
        const formatted = text
            .split('\n')
            .map(line => {
                const trimmed = line.trim();
                if (!trimmed) return '';
                // Bullet point lines
                if (trimmed.startsWith('-') || trimmed.startsWith('•')) {
                    return `<div class="ai-detail-bullet">${trimmed.replace(/^[-•]\s*/, '')}</div>`;
                }
                // Bold headings (text ending with :)
                if (trimmed.endsWith(':') && trimmed.length < 50) {
                    return `<div class="ai-detail-heading">${trimmed}</div>`;
                }
                return `<div class="ai-detail-line">${trimmed}</div>`;
            })
            .filter(Boolean)
            .join('');

        div.innerHTML = `
            <div class="ai-bubble ai-detail-bubble">${formatted}</div>
            <div class="ai-time">${getTime()}</div>
        `;
        container.appendChild(div);
        // Limit history
        const msgs = container.querySelectorAll('.ai-message');
        if (msgs.length > MAX_HISTORY) msgs[0].remove();
        container.scrollTop = container.scrollHeight;
    }

    function showTyping() {
        const container = document.getElementById('ai-messages-container');
        const div = document.createElement('div');
        div.className = 'ai-message ai-bot-message ai-typing-msg';
        div.innerHTML = `<div class="ai-bubble ai-typing-indicator"><span></span><span></span><span></span></div>`;
        container.appendChild(div);
        container.scrollTop = container.scrollHeight;
        return div;
    }

    function removeTyping(el) {
        el?.remove();
    }

    function setLoading(isLoading) {
        const btn = document.getElementById('ai-send-btn');
        const input = document.getElementById('ai-nav-input');
        btn.disabled = isLoading;
        input.disabled = isLoading;
        btn.style.opacity = isLoading ? '0.5' : '1';
    }

    function hideQuickCommands() {
        document.getElementById('ai-quick-commands').style.display = 'none';
    }

    // ── Core: Send message to PHP ─────────────────────────────
    async function sendMessage(userText) {
        if (!userText.trim()) return;

        hideQuickCommands();
        addMessage(userText, 'user');

        const input = document.getElementById('ai-nav-input');
        input.value = '';
        setLoading(true);

        let typingEl;
        const typingTimer = setTimeout(() => {
            typingEl = showTyping();
        }, TYPING_DELAY);

        try {
            const res = await fetch(API_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userText }),
            });

            clearTimeout(typingTimer);
            removeTyping(typingEl);

            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();

            if (data.error) {
                addMessage(`⚠️ Error: ${data.error}`, 'bot');
                return;
            }

            // 1️⃣ Show short navigation confirmation message
            addMessage(data.message || 'Le ja raha hun!', 'bot');

            // 2️⃣ Show detailed answer (if available) in a separate info bubble
            if (data.detailed_answer && data.detailed_answer.trim()) {
                setTimeout(() => {
                    addDetailedAnswer(data.detailed_answer);
                }, 350);
            }

            // 3️⃣ Perform navigation action
            setTimeout(() => {
                if (data.action === 'whatsapp') {
                    window.open(`https://wa.me/${WHATSAPP_NUM}?text=Hello, I need help!`, '_blank');
                } else if (data.action === 'navigate' && data.section) {
                    if (window.innerWidth < 768) togglePanel(false);
                    scrollToSection(data.section);
                }
            }, 700);

        } catch (err) {
            clearTimeout(typingTimer);
            removeTyping(typingEl);
            addMessage('⚠️ Kuch masla aaya. Please thodi der baad try karein.', 'bot');
            console.error('AI Nav Error:', err);
        } finally {
            setLoading(false);
            input.focus();
        }
    }

    // ── Panel toggle ──────────────────────────────────────────
    let panelOpen = false;

    function togglePanel(force) {
        panelOpen = (force !== undefined) ? force : !panelOpen;
        const panel = document.getElementById('ai-nav-panel');
        const trigger = document.getElementById('ai-nav-trigger');
        const dot = trigger.querySelector('.ai-notification-dot');

        panel.classList.toggle('ai-panel-open', panelOpen);
        trigger.classList.toggle('ai-trigger-active', panelOpen);
        if (dot) dot.style.display = panelOpen ? 'none' : 'block';

        if (panelOpen) {
            setTimeout(() => document.getElementById('ai-nav-input')?.focus(), 300);
        }
    }

    // ── Init ──────────────────────────────────────────────────
    function init() {
        injectHTML();

        // Trigger button
        document.getElementById('ai-nav-trigger').addEventListener('click', () => togglePanel());

        // Close button
        document.getElementById('ai-panel-close').addEventListener('click', () => togglePanel(false));

        // Send button
        document.getElementById('ai-send-btn').addEventListener('click', () => {
            const v = document.getElementById('ai-nav-input').value.trim();
            if (v) sendMessage(v);
        });

        // Enter key
        document.getElementById('ai-nav-input').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const v = e.target.value.trim();
                if (v) sendMessage(v);
            }
        });

        // Quick command buttons
        document.getElementById('ai-quick-commands').addEventListener('click', (e) => {
            const btn = e.target.closest('.ai-quick-btn');
            if (btn) sendMessage(btn.dataset.query);
        });

        // Close on outside click (desktop)
        document.addEventListener('click', (e) => {
            const widget = document.getElementById('ai-nav-widget');
            if (panelOpen && widget && !widget.contains(e.target)) togglePanel(false);
        });

        // Show notification dot after 3s to attract attention
        setTimeout(() => {
            const dot = document.querySelector('.ai-notification-dot');
            if (dot && !panelOpen) dot.style.display = 'block';
        }, 3000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
