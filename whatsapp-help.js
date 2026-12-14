/*
 * Shared floating WhatsApp HELP button for GAME ZONE..in.
 * Include this file from any page with:
 * <script src="whatsapp-help.js"></script>
 */
(function () {
    'use strict';

    const WHATSAPP_NUMBER = '918125250125'; // India country code + mobile number
    const DEFAULT_MESSAGE = 'I am interested in game zone..in... and need help..';
    const BUTTON_ID = 'gameZoneWhatsAppHelp';

    function addWhatsAppHelpButton() {
        if (document.getElementById(BUTTON_ID)) return;

        const link = document.createElement('a');
        link.id = BUTTON_ID;
        link.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(DEFAULT_MESSAGE);
        link.target = '_self';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', 'Get help on WhatsApp');
        link.title = 'Chat with GAME ZONE..in support on WhatsApp';
        link.innerHTML = '<span class="gz-whatsapp-icon" aria-hidden="true">✆</span><span>HELP</span>';

        const style = document.createElement('style');
        style.id = 'gameZoneWhatsAppHelpStyles';
        style.textContent = `
            #${BUTTON_ID} {
                position: relative;
                flex: 0 0 auto;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 7px;
                min-width: 82px;
                min-height: 38px;
                padding: 8px 13px;
                border: 1px solid rgba(255,255,255,.24);
                border-radius: 999px;
                background: linear-gradient(135deg, #20c76a, #087d43);
                color: #fff;
                font: 800 12px/1 Arial, Helvetica, sans-serif;
                letter-spacing: .4px;
                text-decoration: none;
                white-space: nowrap;
                box-shadow: 0 5px 16px rgba(0,0,0,.24), 0 0 0 0 rgba(32,199,106,.38);
                animation: gzHelpPulse 2.4s ease-out infinite;
                -webkit-tap-highlight-color: transparent;
                touch-action: manipulation;
                z-index: 2;
            }
            #${BUTTON_ID}:active { transform: scale(.96); }
            #${BUTTON_ID} .gz-whatsapp-icon {
                display: inline-grid;
                place-items: center;
                width: 18px;
                height: 18px;
                border: 1.6px solid currentColor;
                border-radius: 50%;
                font-size: 14px;
                line-height: 1;
            }
            .gz-brand-heading-row {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 12px;
                width: 100%;
            }
            .gz-brand-heading-row h1 { margin: 0; }
            .gz-home-help-slot {
                display: flex;
                align-items: center;
                justify-content: center;
                flex: 0 0 auto;
            }
            @keyframes gzHelpPulse {
                0% { box-shadow: 0 5px 16px rgba(0,0,0,.24), 0 0 0 0 rgba(32,199,106,.38); }
                70% { box-shadow: 0 5px 16px rgba(0,0,0,.24), 0 0 0 8px rgba(32,199,106,0); }
                100% { box-shadow: 0 5px 16px rgba(0,0,0,.24), 0 0 0 0 rgba(32,199,106,0); }
            }
            @media (max-width: 380px) {
                .gz-brand-heading-row { gap: 7px; }
                .gz-brand-heading-row h1 { font-size: 25px; }
                #${BUTTON_ID} { min-width: 72px; min-height: 35px; padding: 7px 10px; font-size: 11px; }
            }
            @media (prefers-reduced-motion: reduce) {
                #${BUTTON_ID} { animation: none; }
            }
        `;
        document.head.appendChild(style);

        // Login page: place HELP immediately to the right of GAME ZONE..in.
        const brandHeading = document.querySelector('.brand h1');
        if (brandHeading) {
            const row = document.createElement('div');
            row.className = 'gz-brand-heading-row';
            brandHeading.parentNode.insertBefore(row, brandHeading);
            row.appendChild(brandHeading);
            row.appendChild(link);
            return;
        }

        // Homepage: place HELP inside the existing top header beside the title/user block.
        const homeHeader = document.querySelector('.header');
        if (homeHeader) {
            const titleBlock = homeHeader.firstElementChild;
            const slot = document.createElement('div');
            slot.className = 'gz-home-help-slot';
            slot.appendChild(link);
            if (titleBlock && titleBlock.nextSibling) {
                homeHeader.insertBefore(slot, titleBlock.nextSibling);
            } else {
                homeHeader.appendChild(slot);
            }
            return;
        }

        // Fallback for any other page that includes this reusable script.
        link.style.position = 'fixed';
        link.style.top = 'max(14px, env(safe-area-inset-top))';
        link.style.right = 'max(14px, env(safe-area-inset-right))';
        link.style.zIndex = '2147483000';
        document.body.appendChild(link);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addWhatsAppHelpButton, { once: true });
    } else {
        addWhatsAppHelpButton();
    }
})();
