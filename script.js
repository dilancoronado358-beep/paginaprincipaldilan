document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    // ===== NAVBAR SCROLL STATE =====
    if (navbar) {
        const onScroll = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 12);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // ===== HAMBURGER MENU =====
    const closeMobileMenu = () => {
        if (!hamburger || !mobileMenu) return;
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.toggle('open');
            hamburger.classList.toggle('open', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }

    // ===== SMOOTH SCROLLING =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                closeMobileMenu();
                const navOffset = navbar ? navbar.offsetHeight + 16 : 80;
                const top = target.getBoundingClientRect().top + window.scrollY - navOffset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ===== NAVBAR DROPDOWNS (CLICK SUPPORT FOR TOUCH / ACCESSIBILITY) =====
    document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
        const trigger = dropdown.querySelector('.nav-dropdown-trigger');
        if (!trigger) return;
        trigger.addEventListener('click', e => {
            e.preventDefault();
            const willOpen = !dropdown.classList.contains('open');
            document.querySelectorAll('.nav-dropdown.open').forEach(other => {
                other.classList.remove('open');
                const otherTrigger = other.querySelector('.nav-dropdown-trigger');
                if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
            });
            dropdown.classList.toggle('open', willOpen);
            trigger.setAttribute('aria-expanded', String(willOpen));
        });
    });

    document.addEventListener('click', e => {
        document.querySelectorAll('.nav-dropdown.open').forEach(dropdown => {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('open');
                const trigger = dropdown.querySelector('.nav-dropdown-trigger');
                if (trigger) trigger.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // ===== SCROLL REVEAL =====
    const revealElements = document.querySelectorAll('.fade-in');
    if (revealElements.length > 0 && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        revealElements.forEach(el => observer.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('visible'));
    }

    // ===== FAQ ACCORDION =====
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;
        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            faqItems.forEach(other => other.classList.remove('open'));
            if (!isOpen) {
                item.classList.add('open');
            }
        });
    });

    // ===== INSTITUTIONAL COOKIE GOVERNANCE BANNER =====
    const cookieBanner = document.getElementById('cookie-banner');

    if (cookieBanner) {
        cookieBanner.innerHTML = `
            <div class="cookie-content">
                <div class="cookie-info">
                    <span class="cookie-kicker">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                        </svg>
                        <span>Gobernanza de datos y privacidad</span>
                    </span>
                    <strong class="cookie-title">Aviso sobre Uso de Cookies Corporativas</strong>
                    <p>Empleamos cookies técnicas esenciales y de medición operativa para garantizar la seguridad de sesión, la estabilidad del servicio y el cumplimiento normativo. Consulte nuestra <a href="privacidad.html">Política de Privacidad</a> y <a href="terminos.html">Términos de Servicio</a>.</p>
                </div>
                <div class="cookie-actions">
                    <button id="cookie-essential" type="button" class="btn-cookie-secondary">Solo esenciales</button>
                    <button id="cookie-accept" type="button" class="btn-cookie-primary">Aceptar y continuar</button>
                </div>
            </div>
        `;

        const dismissCookies = level => {
            localStorage.setItem('cookiesAccepted', level);
            cookieBanner.classList.remove('visible');
            cookieBanner.addEventListener(
                'transitionend',
                () => {
                    cookieBanner.style.display = 'none';
                },
                { once: true }
            );
        };

        if (!localStorage.getItem('cookiesAccepted')) {
            setTimeout(() => {
                cookieBanner.classList.add('visible');
            }, 650);
        } else {
            cookieBanner.style.display = 'none';
        }

        const acceptBtn = document.getElementById('cookie-accept');
        const essentialBtn = document.getElementById('cookie-essential');
        if (acceptBtn) acceptBtn.addEventListener('click', () => dismissCookies('all'));
        if (essentialBtn) essentialBtn.addEventListener('click', () => dismissCookies('essential'));
    }

    // ===== CORPORATE SYSTEM ACCESS MODAL =====
    initSystemsModal(closeMobileMenu);

    // ===== ENSING CORPORATE CHATBOT =====
    initEnsingChatbot();
});

function initSystemsModal(onBeforeOpen) {
    const backdrop = document.createElement('div');
    backdrop.className = 'systems-modal-backdrop';
    backdrop.id = 'systems-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'Seleccionar sistema para ingresar');
    backdrop.innerHTML = `
        <div class="systems-modal">
            <div class="systems-modal-header">
                <div>
                    <span class="eyebrow" style="margin-bottom: 0.45rem;">Portal de clientes</span>
                    <h3>Acceder a sistemas Ensing</h3>
                    <p>Seleccione la plataforma correspondiente a su operación:</p>
                </div>
                <button type="button" class="ensing-chat-close" id="systems-modal-close" aria-label="Cerrar selector">×</button>
            </div>
            <div class="systems-modal-body">
                <a href="https://turnero.ensing.lat/" target="_blank" rel="noopener noreferrer" class="system-access-card">
                    <div class="system-access-left">
                        <div class="solution-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="12" y1="9" x2="12" y2="17"></line>
                                <line x1="8" y1="13" x2="16" y2="13"></line>
                            </svg>
                        </div>
                        <div class="system-access-info">
                            <strong>Turnero para Clínicas</strong>
                            <span>Gestión de turnos, salas de espera y atención médica</span>
                        </div>
                    </div>
                    <span class="system-access-go">Ingresar ↗</span>
                </a>

                <a href="https://market.ensing.lat/" target="_blank" rel="noopener noreferrer" class="system-access-card">
                    <div class="system-access-left">
                        <div class="solution-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                                <polyline points="9 22 9 12 15 12 15 22"></polyline>
                            </svg>
                        </div>
                        <div class="system-access-info">
                            <strong>Sistema para Markets y Minimarkets</strong>
                            <span>Punto de venta (POS), inventario y cierres de caja</span>
                        </div>
                    </div>
                    <span class="system-access-go">Ingresar ↗</span>
                </a>

                <a href="https://crm.ensing.lat/" target="_blank" rel="noopener noreferrer" class="system-access-card">
                    <div class="system-access-left">
                        <div class="solution-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                                <rect x="3" y="3" width="7" height="7"></rect>
                                <rect x="14" y="3" width="7" height="7"></rect>
                                <rect x="14" y="14" width="7" height="7"></rect>
                                <rect x="3" y="14" width="7" height="7"></rect>
                            </svg>
                        </div>
                        <div class="system-access-info">
                            <strong>CRM · Aseguradoras, Brokers y Tiendas de Ropa</strong>
                            <span>Cartera, pólizas, ventas, embudos y atención omnicanal</span>
                        </div>
                    </div>
                    <span class="system-access-go">Ingresar ↗</span>
                </a>
            </div>
        </div>
    `;

    document.body.appendChild(backdrop);

    const closeModal = () => backdrop.classList.remove('open');
    const openModal = () => backdrop.classList.add('open');

    backdrop.querySelector('#systems-modal-close').addEventListener('click', closeModal);
    backdrop.addEventListener('click', e => {
        if (e.target === backdrop) closeModal();
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && backdrop.classList.contains('open')) {
            closeModal();
        }
    });

    document.querySelectorAll('[data-open-systems]').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            if (typeof onBeforeOpen === 'function') onBeforeOpen();
            openModal();
        });
    });
}

/* ==========================================================================
   ENSING CONVERSATIONAL NLU ENGINE (Multi-Intent + Context + Synonym Expansion)
   ========================================================================== */

function initEnsingChatbot() {
    const SYMBOL_URL = 'favicon-192x192.png';
    const WA_PHONE_DISPLAY = '+593 99 043 0890';
    const WA_URL = 'https://wa.me/593990430890?text=Hola%20quiero%20sacar%20una%20cita';

    const chatState = {
        userName: null,
        lastTopic: null,
        lastIntentId: null,
        turns: 0
    };

    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const namePrefix = () => (chatState.userName ? `${chatState.userName}, ` : '');

    const TOPIC_META = {
        seguros: {
            label: 'Aseguradoras y Brokers',
            href: 'producto-aseguradoras.html',
            portal: 'https://crm.ensing.lat/',
            shortDesc: 'gestión de pólizas, vigencias, renovaciones automáticas, siniestros y comisiones'
        },
        minimarket: {
            label: 'Minimarkets y Markets',
            href: 'producto-minimarkets.html',
            portal: 'https://market.ensing.lat/',
            shortDesc: 'punto de venta (POS) multi-caja, control de inventario en tiempo real, facturación y cierres de caja'
        },
        cobranza: {
            label: 'Gestión de Cobranza',
            href: 'producto-cobranza.html',
            portal: 'https://crm.ensing.lat/',
            shortDesc: 'control de cartera preventiva y vencida, avisos multicanal por WhatsApp/correo y acuerdos de pago'
        },
        crm: {
            label: 'CRM Corporativo',
            href: 'producto-crm.html',
            portal: 'https://crm.ensing.lat/',
            shortDesc: 'pipeline de ventas, bandeja omnicanal, chatbots 24/7, email marketing y analítica comercial'
        },
        clinica: {
            label: 'Turnero para Clínicas',
            href: 'calendario.html',
            portal: 'https://turnero.ensing.lat/',
            shortDesc: 'gestión ordenada de turnos, salas de espera, recepción y llamado de pacientes por especialidad'
        },
        ropa: {
            label: 'CRM para Tiendas de Ropa y Boutiques',
            href: 'producto-crm.html',
            portal: 'https://crm.ensing.lat/',
            shortDesc: 'atención de pedidos por WhatsApp e Instagram, historial de clientes, catálogo comercial y fidelización'
        }
    };

    const WA_BUTTON = { label: 'Sacar cita por WhatsApp ↗', href: WA_URL, external: true };
    const CAL_BUTTON = { label: 'Calendario en línea →', href: 'calendario.html' };

    // Circular Launcher Button
    const launcher = document.createElement('button');
    launcher.type = 'button';
    launcher.className = 'ensing-chat-launcher';
    launcher.title = 'Asistente Ensing';
    launcher.setAttribute('aria-label', 'Abrir asistente virtual de Ensing');
    launcher.setAttribute('aria-expanded', 'false');
    launcher.innerHTML = `
        <img src="${SYMBOL_URL}" alt="Ensing">
        <span class="ensing-chat-launcher-dot" aria-hidden="true"></span>
    `;

    // Chat Panel
    const panel = document.createElement('section');
    panel.className = 'ensing-chat-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Asistente virtual de Ensing');
    panel.innerHTML = `
        <div class="ensing-chat-header">
            <div class="ensing-chat-brand">
                <img src="${SYMBOL_URL}" alt="Ensing">
                <div>
                    <strong>Asistente Ensing</strong>
                    <span>Atención empresarial · En línea</span>
                </div>
            </div>
            <button type="button" class="ensing-chat-close" aria-label="Cerrar asistente">×</button>
        </div>
        <div class="ensing-chat-messages" id="ensing-chat-messages"></div>
        <div class="ensing-chat-quick" id="ensing-chat-quick">
            <button type="button" class="chat-chip" data-query="Aseguradoras y Brokers">Seguros y Brokers</button>
            <button type="button" class="chat-chip" data-query="Minimarkets y Markets">Minimarkets</button>
            <button type="button" class="chat-chip" data-query="Turnero para clínicas">Clínicas</button>
            <button type="button" class="chat-chip" data-query="Tiendas de ropa">Tiendas de Ropa</button>
            <button type="button" class="chat-chip" data-query="Gestión de Cobranza">Cobranza</button>
            <button type="button" class="chat-chip" data-query="Contacto por WhatsApp">WhatsApp</button>
        </div>
        <form class="ensing-chat-form" id="ensing-chat-form">
            <input type="text" class="ensing-chat-input" id="ensing-chat-input"
                placeholder="Escriba cualquier pregunta aquí..." autocomplete="off" required>
            <button type="submit" class="ensing-chat-send">Enviar</button>
        </form>
    `;

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    const messagesEl = panel.querySelector('#ensing-chat-messages');
    const closeBtn = panel.querySelector('.ensing-chat-close');
    const form = panel.querySelector('#ensing-chat-form');
    const input = panel.querySelector('#ensing-chat-input');
    const quickChips = panel.querySelectorAll('.chat-chip');

    const appendMessage = (sender, text, links = []) => {
        const msg = document.createElement('div');
        msg.className = `chat-msg ${sender}`;
        msg.textContent = text;

        if (links.length > 0) {
            const linksWrap = document.createElement('div');
            linksWrap.className = 'chat-msg-links';
            links.forEach(item => {
                const a = document.createElement('a');
                a.className = 'chat-msg-link';
                a.href = item.href;
                a.textContent = item.label;
                if (item.external) {
                    a.target = '_blank';
                    a.rel = 'noopener noreferrer';
                }
                linksWrap.appendChild(a);
            });
            msg.appendChild(linksWrap);
        }

        messagesEl.appendChild(msg);
        messagesEl.scrollTop = messagesEl.scrollHeight;
        return msg;
    };

    // Deep normalizer: accents, repeated letters, chat shorthand, typos & synonyms
    const normalize = str => {
        let s = str
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[¿?¡!.,;:()"\[\]]/g, ' ')
            .replace(/([a-z])\1{2,}/g, '$1$1') // holaaa -> holaa -> normalized below
            .replace(/\s+/g, ' ')
            .trim();

        const replacements = [
            [/\bhol+a+\b/g, 'hola'],
            [/\bsi+\b/g, 'si'],
            [/\b(xq|xk|pq|porq)\b/g, 'porque'],
            [/\b(q|ke|k)\b/g, 'que'],
            [/\b(wsp|wasap|whatsap|whasap|whats|wa|watsap)\b/g, 'whatsapp'],
            [/\b(telf|tlf|tel|cel|celu|nro|num)\b/g, 'telefono'],
            [/\b(info|informacion)\b/g, 'informacion'],
            [/\b(cmr)\b/g, 'crm'],
            [/\b(pdv)\b/g, 'pos'],
            [/\b(mini\s*market|minimarker|micromercado|micro\s*mercado|abarrotes|despensa|comisariato|supermercado|tienda\s+de\s+barrio|viveres)\b/g, 'minimarket'],
            [/\b(corredora|corredor|productor\s+de\s+seguros|agente\s+de\s+seguros|agencia\s+de\s+seguros|brokers?)\b/g, 'broker'],
            [/\b(consultorio|centro\s+medico|policlinico|hospital|dispensario|odontolog\w*|dental|dentista|laboratorio\s+clinico)\b/g, 'clinica'],
            [/\b(tinda|tienda\s+de\s+ropa|almacen\s+de\s+ropa|boutique|moda|indumentaria|calzado|zapateria|prendas)\b/g, 'ropa'],
            [/\b(porfa|pls|plis|xfavor|xfa)\b/g, 'por favor'],
            [/\b(cuanto\s+vale|que\s+vale|a\s+como|que\s+precio|que\s+costo)\b/g, 'cuanto cuesta']
        ];

        replacements.forEach(([regex, rep]) => {
            s = s.replace(regex, rep);
        });

        return s.trim();
    };

    const extractName = raw => {
        const match = raw.match(/(?:me llamo|mi nombre es|mi nombre|soy|le saluda|te saluda|habla)\s+([A-ZÁÉÍÓÚÑa-záéíóúñ]{2,20})/i);
        if (!match) return null;
        const candidate = match[1];
        const norm = candidate.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        const blacklist = [
            'de', 'del', 'un', 'una', 'el', 'la', 'los', 'las', 'cliente', 'gerente', 'dueno',
            'asesor', 'broker', 'nuevo', 'nueva', 'interesado', 'interesada', 'doctor', 'doctora',
            'medico', 'contador', 'contadora', 'administrador', 'propietario', 'socio', 'ecuador', 'quito', 'guayaquil'
        ];
        if (blacklist.includes(norm)) return null;
        return candidate.charAt(0).toUpperCase() + candidate.slice(1).toLowerCase();
    };

    const detectTopicInQuery = q => {
        if (/(turnero|clinica|paciente|sala de espera|especialidad medica|cita medica|turno medico)/.test(q)) return 'clinica';
        if (/(ropa|talla|coleccion|vestido|camisa|pantalon)/.test(q)) return 'ropa';
        if (/(aseguradora|seguro|broker|poliza|siniestro|renovacion|endoso|anexo|prima|ramo|asegurado)/.test(q)) return 'seguros';
        if (/(minimarket|market|pos|punto de venta|arqueo|kardex|merma|codigo de barras|balanza|cajero|abarrote)/.test(q)) return 'minimarket';
        if (/(cobranza|cobro|cobrar|cartera|mora|moroso|deuda|deudor|acuerdo de pago|promesa de pago|recuperacion|cuentas por cobrar)/.test(q)) return 'cobranza';
        if (/(crm|lead|prospecto|embudo|funnel|pipeline|omnicanal|email marketing|landing)/.test(q)) return 'crm';
        return null;
    };

    // Weighted Knowledge Base: Each rule scores points based on matching terms and phrases
    const INTENTS = [
        // --- PORTAL & LOGIN ACCESS ---
        {
            id: 'login_access',
            patterns: [
                [/\b(acceder|ingresar|entrar|login|iniciar sesion|abrir sistema|portal de clientes|link de acceso|enlace del sistema|mi cuenta)\b/, 12],
                [/\b(donde entro|donde ingreso|como ingreso|como accedo)\b/, 14]
            ],
            reply: () => ({
                text: `${namePrefix()}aquí tiene los enlaces directos para ingresar a nuestras plataformas en línea:`,
                links: [
                    { label: 'Turnero Clínicas ↗', href: 'https://turnero.ensing.lat/', external: true },
                    { label: 'Markets y Minimarkets ↗', href: 'https://market.ensing.lat/', external: true },
                    { label: 'CRM Seguros / Tiendas de Ropa ↗', href: 'https://crm.ensing.lat/', external: true }
                ]
            })
        },
        {
            id: 'password_support',
            patterns: [
                [/\b(olvide mi contrasena|clave|no puedo entrar|no puedo ingresar|usuario bloqueado|error al entrar|recuperar contrasena|resetear)\b/, 16]
            ],
            reply: () => ({
                text: `${namePrefix()}si ya es cliente de Ensing y requiere restablecer su contraseña o asistencia con su usuario, escríbanos ahora mismo a soporte técnico por WhatsApp al ${WA_PHONE_DISPLAY} y le ayudamos de inmediato.`,
                links: [
                    { label: `Soporte WhatsApp ${WA_PHONE_DISPLAY} ↗`, href: WA_URL, external: true }
                ]
            })
        },

        // --- DIRECT WHATSAPP & APPOINTMENT BOOKING ---
        {
            id: 'whatsapp_contact',
            patterns: [
                [/\b(numero de whatsapp|su whatsapp|tu whatsapp|contacto por whatsapp|escribir por whatsapp|hablar por whatsapp|chat de whatsapp|pasa tu numero|dame tu numero|cual es su numero|a que numero)\b/, 18],
                [/\b(hablar con un asesor|hablar con alguien|atencion humana|ejecutivo comercial|asesor humano|persona real|comunicarme con ustedes|contactarlos|contactarme)\b/, 15],
                [/\b(whatsapp)\b/, 6],
                [/\b(telefono|contacto|llamar|escribir)\b/, 6]
            ],
            exclude: /\b(integrar whatsapp|integracion con whatsapp|conectar whatsapp|api de whatsapp|bandeja)\b/,
            reply: () => ({
                text: `${namePrefix()}puede escribirnos directamente por WhatsApp al ${WA_PHONE_DISPLAY}. Al pulsar el botón de abajo se abrirá el chat listo con el mensaje para sacar su cita con un especialista en español:`,
                links: [WA_BUTTON, CAL_BUTTON]
            })
        },
        {
            id: 'schedule_appointment',
            patterns: [
                [/\b(sacar una cita|sacar cita|agendar cita|agendar una demostracion|agendar demo|solicitar demostracion|quiero una demo|reservar cita|programar reunion|videollamada|reunion por zoom|google meet|ver el sistema en vivo)\b/, 17],
                [/\b(agendar|demostracion|demo|cita|reunion|calendario)\b/, 9]
            ],
            reply: () => {
                const topicNote = chatState.lastTopic ? ` para revisar ${TOPIC_META[chatState.lastTopic].label}` : '';
                return {
                    text: `${namePrefix()}con mucho gusto. Puede sacar su cita${topicNote} escribiéndonos directo por WhatsApp al ${WA_PHONE_DISPLAY} o eligiendo el día y hora en nuestro calendario en línea (sesión de 30 minutos):`,
                    links: [WA_BUTTON, CAL_BUTTON]
                };
            }
        },

        // --- TURNERO PARA CLÍNICAS ---
        {
            id: 'clinicas_tv_voz',
            topic: 'clinica',
            patterns: [
                [/\b(pantalla|pantallas|televisor|tv|smart tv|voz|altavoz|llamado por voz|ticket impreso|impresora de turnos|kiosco|totem|ventanilla|consultorios)\b/, 16]
            ],
            reply: () => ({
                text: `${namePrefix()}el Turnero para Clínicas permite proyectar los turnos en pantallas o Smart TV en su sala de espera con alerta visual y sonora, gestionar múltiples consultorios o ventanillas y medir tiempos de espera en recepción.`,
                links: [
                    { label: 'Ingresar a Turnero Clínicas ↗', href: 'https://turnero.ensing.lat/', external: true },
                    WA_BUTTON
                ]
            })
        },
        {
            id: 'clinicas_turnero',
            topic: 'clinica',
            patterns: [
                [/\b(turnero|clinica|sala de espera|llamado de pacientes|turnos medicos|atencion de pacientes|pantalla de turnos|recepcion medica)\b/, 14],
                [/\b(medicos|doctores|pacientes|especialidades|historia|consulta medica)\b/, 9]
            ],
            reply: q => {
                if (/(precio|cuanto cuesta|costo|plan|mensual|cotiz)/.test(q)) {
                    return {
                        text: `${namePrefix()}el Turnero para Clínicas se cotiza según el número de consultorios/ventanillas y sedes médicas. Puede escribirnos por WhatsApp al ${WA_PHONE_DISPLAY} para recibir su cotización y una demostración rápida.`,
                        links: [
                            WA_BUTTON,
                            { label: 'Ver portal Turnero ↗', href: 'https://turnero.ensing.lat/', external: true }
                        ]
                    };
                }
                return {
                    text: `${namePrefix()}nuestro sistema de Turnero para Clínicas organiza la recepción, emisión de turnos por especialidad o prioridad, pantallas de llamado en sala de espera y métricas de tiempos de atención para clínicas, consultorios, centros odontológicos y laboratorios.`,
                    links: [
                        { label: 'Ingresar a Turnero Clínicas ↗', href: 'https://turnero.ensing.lat/', external: true },
                        WA_BUTTON,
                        CAL_BUTTON
                    ]
                };
            }
        },

        // --- TIENDAS DE ROPA & BOUTIQUES ---
        {
            id: 'ropa_envios_catalogo',
            topic: 'ropa',
            patterns: [
                [/\b(envios|domicilio|servientrega|courier|motorizado|catalogo|instagram shopping|pedidos por instagram|separados|abonos)\b/, 15]
            ],
            reply: () => ({
                text: `${namePrefix()}en Tiendas de Ropa y Boutiques puede gestionar pedidos recibidos por Instagram y WhatsApp, controlar abonos/separados, coordinar estados de envío a domicilio y enviar campañas a clientas frecuentes cuando llega nueva mercadería.`,
                links: [
                    { label: 'Ingresar al CRM ↗', href: 'https://crm.ensing.lat/', external: true },
                    WA_BUTTON
                ]
            })
        },
        {
            id: 'tiendas_ropa',
            topic: 'ropa',
            patterns: [
                [/\b(ropa|talla|colores|coleccion|vestidos|camisas|calzado|zapatos|accesorios|moda)\b/, 14]
            ],
            reply: q => {
                if (/(precio|cuanto cuesta|costo|plan|cotiz)/.test(q)) {
                    return {
                        text: `${namePrefix()}nuestro CRM para Tiendas de Ropa y Boutiques se adapta a la cantidad de asesores y locales que maneje. Escríbanos al ${WA_PHONE_DISPLAY} para darle una cotización exacta y mostrarle el sistema en vivo.`,
                        links: [WA_BUTTON, { label: 'Ingresar al CRM ↗', href: 'https://crm.ensing.lat/', external: true }]
                    };
                }
                return {
                    text: `${namePrefix()}para Tiendas de Ropa, Boutiques y Calzado ofrecemos nuestro CRM comercial omnicanal: centraliza mensajes de WhatsApp, Instagram y Facebook, registra pedidos, historial de compras por cliente, campañas de nuevas colecciones y fidelización.`,
                    links: [
                        { label: 'Ingresar al CRM ↗', href: 'https://crm.ensing.lat/', external: true },
                        { label: 'Ver detalle CRM →', href: 'producto-crm.html' },
                        WA_BUTTON
                    ]
                };
            }
        },

        // --- ASEGURADORAS Y BROKERS (SUB-INTENTS + GENERAL) ---
        {
            id: 'seguros_siniestros',
            topic: 'seguros',
            patterns: [
                [/\b(siniestro|siniestros|reclamo|reclamos|indemnizacion|choque|asistencia|liquidacion de siniestro|taller)\b/, 15]
            ],
            reply: () => ({
                text: `${namePrefix()}en el módulo de Aseguradoras y Brokers puede abrir y controlar cada siniestro paso a paso: documentos adjuntos, aseguradora, estado del trámite, alertas de SLA y notificaciones automáticas al asegurado.`,
                links: [
                    { label: 'Ver sistema Seguros →', href: 'producto-aseguradoras.html' },
                    WA_BUTTON
                ]
            })
        },
        {
            id: 'seguros_polizas_renovaciones',
            topic: 'seguros',
            patterns: [
                [/\b(poliza|polizas|renovacion|renovaciones|vencimiento de poliza|endoso|endosos|anexo|anexos|prima|comisiones de seguros|ramo|ramos|asegurados)\b/, 15]
            ],
            reply: () => ({
                text: `${namePrefix()}el sistema administra pólizas multirramo (vehículos, salud, vida, fianzas, incendio, responsabilidad civil), anexos, vigencias y comisiones por broker o subagente. Además dispara avisos automáticos a 30, 15 y 5 días antes de cada renovación por WhatsApp y correo.`,
                links: [
                    { label: 'Ver Aseguradoras y Brokers →', href: 'producto-aseguradoras.html' },
                    { label: 'Ingresar al CRM Seguros ↗', href: 'https://crm.ensing.lat/', external: true },
                    WA_BUTTON
                ]
            })
        },
        {
            id: 'seguros_general',
            topic: 'seguros',
            patterns: [
                [/\b(aseguradora|aseguradoras|seguro|seguros|broker)\b/, 12]
            ],
            reply: q => {
                if (/(precio|cuanto cuesta|costo|plan|cotiz)/.test(q)) {
                    return {
                        text: `${namePrefix()}la inversión del sistema para Aseguradoras y Brokers depende del número de ejecutivos/productores y módulos requeridos. Escríbanos al ${WA_PHONE_DISPLAY} para sacar una cita y cotizarlo a medida.`,
                        links: [WA_BUTTON, { label: 'Ver sistema Seguros →', href: 'producto-aseguradoras.html' }]
                    };
                }
                return {
                    text: `${namePrefix()}nuestro sistema para Aseguradoras y Brokers centraliza cartera de clientes, pólizas, renovaciones automáticas (+94% de retención), siniestros, comisiones y atención omnicanal en un solo entorno.`,
                    links: [
                        { label: 'Ver Aseguradoras y Brokers →', href: 'producto-aseguradoras.html' },
                        { label: 'Ingresar al CRM ↗', href: 'https://crm.ensing.lat/', external: true },
                        WA_BUTTON
                    ]
                };
            }
        },

        // --- MINIMARKETS Y MARKETS (SUB-INTENTS + GENERAL) ---
        {
            id: 'minimarket_pagos_promos_fiado',
            topic: 'minimarket',
            patterns: [
                [/\b(deuna|payphone|qr|transferencia en caja|pagos mixtos|fiado|credito directo|cuenta corriente|por mayor|mayorista y minorista|combos|promociones|descuentos en caja|etiquetas)\b/, 16]
            ],
            reply: () => ({
                text: `${namePrefix()}el sistema de Markets y Minimarkets soporta cobros mixtos (efectivo, tarjeta, transferencia, Deuna/QR), precios al por menor y por mayor, promociones/combos y control de cuentas por cobrar (crédito a clientes) sin descuadrar su caja.`,
                links: [
                    { label: 'Ver Minimarkets y Markets →', href: 'producto-minimarkets.html' },
                    { label: 'Ingresar a Market ↗', href: 'https://market.ensing.lat/', external: true },
                    WA_BUTTON
                ]
            })
        },
        {
            id: 'multi_sucursal_empleados',
            patterns: [
                [/\b(varias sucursales|multiples sucursales|varios locales|franquicia|cadenas|transferencia entre bodegas|bodegas|control de empleados|vendedores|cajeros|comisiones de vendedores|turnos de trabajo)\b/, 15]
            ],
            reply: () => ({
                text: `${namePrefix()}sí, nuestras plataformas son multi-sucursal y multi-usuario: puede controlar varios locales o bodegas desde una sola cuenta gerencial, auditar qué hizo cada empleado/cajero y medir ventas o comisiones individuales.`,
                links: [
                    { label: 'Ver Gobernanza y Roles →', href: 'gobernanza.html' },
                    WA_BUTTON
                ]
            })
        },
        {
            id: 'minimarket_facturacion_sri',
            topic: 'minimarket',
            patterns: [
                [/\b(sri|facturacion electronica|factura electronica|comprobantes electronicos|firma electronica|ruc|consumidor final|nota de credito|retencion|iva)\b/, 16]
            ],
            reply: () => ({
                text: `${namePrefix()}sí, nuestro sistema para Markets y Minimarkets agiliza la emisión de facturas y comprobantes en caja (con datos o consumidor final), descontando inventario automáticamente y cuadrando cada turno sin doble digitación.`,
                links: [
                    { label: 'Ver Minimarkets y Markets →', href: 'producto-minimarkets.html' },
                    { label: 'Ingresar a Sistema Market ↗', href: 'https://market.ensing.lat/', external: true },
                    WA_BUTTON
                ]
            })
        },
        {
            id: 'minimarket_inventario_caja',
            topic: 'minimarket',
            patterns: [
                [/\b(inventario|stock|kardex|merma|mermas|caducidad|lote|fecha de vencimiento|codigo de barras|lector|balanza|impresora termica|gaveta|arqueo|cierre de caja|cajero|proveedores)\b/, 14]
            ],
            reply: () => ({
                text: `${namePrefix()}el módulo de Minimarkets controla inventario en tiempo real por código de barras o peso, alerta productos con stock bajo o próximos a caducar, registra compras a proveedores y realiza arqueos/cierres de caja exactos en efectivo, tarjeta y transferencia.`,
                links: [
                    { label: 'Ver Minimarkets y Markets →', href: 'producto-minimarkets.html' },
                    WA_BUTTON
                ]
            })
        },
        {
            id: 'minimarket_general',
            topic: 'minimarket',
            patterns: [
                [/\b(minimarket|market|markets|pos|punto de venta|retail|caja registradora)\b/, 12]
            ],
            reply: q => {
                if (/(precio|cuanto cuesta|costo|plan|cotiz)/.test(q)) {
                    return {
                        text: `${namePrefix()}el sistema para Markets y Minimarkets se cotiza según el número de cajas y locales que opere. Escríbanos al ${WA_PHONE_DISPLAY} para sacar una cita de demostración y entregarle su cotización.`,
                        links: [WA_BUTTON, { label: 'Ver Minimarkets →', href: 'producto-minimarkets.html' }]
                    };
                }
                return {
                    text: `${namePrefix()}nuestro sistema para Markets y Minimarkets incluye Punto de Venta (POS) rápido, control de inventario y stock mínimo, compras a proveedores, facturación, cierres de turno y reportes de ganancia real para uno o varios locales.`,
                    links: [
                        { label: 'Ver Minimarkets y Markets →', href: 'producto-minimarkets.html' },
                        { label: 'Ingresar a Market ↗', href: 'https://market.ensing.lat/', external: true },
                        WA_BUTTON
                    ]
                };
            }
        },

        // --- GESTIÓN DE COBRANZA ---
        {
            id: 'cobranza_general',
            topic: 'cobranza',
            patterns: [
                [/\b(cobranza|cobranzas|cobro|cobrar|cartera vencida|mora|morosos|deudores|cuentas por cobrar|acuerdos de pago|promesas de pago|recuperacion de cartera|recordatorio de pago)\b/, 14]
            ],
            reply: q => {
                if (/(precio|cuanto cuesta|costo|plan|cotiz)/.test(q)) {
                    return {
                        text: `${namePrefix()}el sistema de Gestión de Cobranza se dimensiona según el volumen de cartera y número de gestores. Puede sacar una cita por WhatsApp al ${WA_PHONE_DISPLAY} para evaluarlo y cotizarlo sin compromiso.`,
                        links: [WA_BUTTON, { label: 'Ver sistema Cobranza →', href: 'producto-cobranza.html' }]
                    };
                }
                return {
                    text: `${namePrefix()}nuestro sistema de Gestión de Cobranza automatiza avisos preventivos y de mora por WhatsApp y correo, clasifica cartera por tramos (0–30, 31–60, +60 días), registra promesas de pago auditables y eleva la recuperación oportuna en más de un 38%.`,
                    links: [
                        { label: 'Ver Gestión de Cobranza →', href: 'producto-cobranza.html' },
                        WA_BUTTON,
                        CAL_BUTTON
                    ]
                };
            }
        },

        // --- CRM CORPORATIVO & AUTOMATIZACIÓN ---
        {
            id: 'crm_general',
            topic: 'crm',
            patterns: [
                [/\b(crm|pipeline|embudo|embudos|funnel|leads|prospectos|omnicanal|bandeja unificada|email marketing|automatizacion comercial|equipo de ventas|seguimiento de clientes|chatbot para mi empresa)\b/, 13]
            ],
            reply: q => {
                if (/(precio|cuanto cuesta|costo|plan|cotiz)/.test(q)) {
                    return {
                        text: `${namePrefix()}el CRM Corporativo se cotiza según la cantidad de usuarios comerciales y canales integrados. Escríbanos por WhatsApp al ${WA_PHONE_DISPLAY} para sacar su cita y armar su propuesta.`,
                        links: [WA_BUTTON, { label: 'Ver CRM Corporativo →', href: 'producto-crm.html' }]
                    };
                }
                return {
                    text: `${namePrefix()}el CRM Corporativo de Ensing centraliza oportunidades de venta, bandeja omnicanal (WhatsApp, Instagram, Facebook y web), chatbots de calificación 24/7, email marketing, agendas y reportes directivos en tiempo real.`,
                    links: [
                        { label: 'Ver CRM Corporativo →', href: 'producto-crm.html' },
                        { label: 'Ingresar al CRM ↗', href: 'https://crm.ensing.lat/', external: true },
                        WA_BUTTON
                    ]
                };
            }
        },

        // --- OTHER BUSINESS VERTICALS (Ferreterías, Farmacias, Inmobiliarias, etc.) ---
        {
            id: 'other_industries',
            patterns: [
                [/\b(ferreteria|farmacia|distribuidora|mayorista|repuestos|papeleria|licoreria|panaderia|restaurante|cafeteria)\b/, 13],
                [/\b(inmobiliaria|bienes raices|concesionario|vehiculos|colegio|instituto|academia|universidad|gimnasio|spa|peluqueria|estetica|agencia|constructora|logistica|transporte)\b/, 13]
            ],
            reply: q => {
                if (/(ferreteria|farmacia|distribuidora|mayorista|repuestos|papeleria|licoreria|panaderia)/.test(q)) {
                    chatState.lastTopic = 'minimarket';
                    return {
                        text: `${namePrefix()}sí, nuestro sistema de Punto de Venta (POS) e Inventario se adapta perfectamente a ferreterías, farmacias, distribuidoras y comercios minoristas/mayoristas, controlando miles de ítems, lotes, proveedores y facturación.`,
                        links: [
                            { label: 'Ver sistema POS e Inventario →', href: 'producto-minimarkets.html' },
                            WA_BUTTON
                        ]
                    };
                }
                chatState.lastTopic = 'crm';
                return {
                    text: `${namePrefix()}sí, implementamos nuestro CRM Corporativo, agendamiento, turnero y módulo de cobranza en inmobiliarias, instituciones educativas, concesionarios, gimnasios y empresas de servicios, adaptando las etapas y flujos a su giro de negocio.`,
                    links: [
                        { label: 'Ver CRM Corporativo →', href: 'producto-crm.html' },
                        WA_BUTTON
                    ]
                };
            }
        },

        // --- PRICING, PAYMENTS, CONTRACTS & OBJECTIONS ---
        {
            id: 'pricing_plans',
            patterns: [
                [/\b(cuanto cuesta|precio|precios|costo|costos|tarifa|tarifas|planes|mensualidad|anualidad|inversion|cotizacion|cotizar|presupuesto|paquetes)\b/, 13]
            ],
            reply: () => {
                const topicContext = chatState.lastTopic
                    ? ` para ${TOPIC_META[chatState.lastTopic].label}`
                    : '';
                return {
                    text: `${namePrefix()}manejamos planes escalables${topicContext} según los módulos que necesite, número de usuarios y sucursales, evitando que pague por funciones que no utiliza. En una breve cita evaluamos su negocio y le entregamos la cotización exacta.`,
                    links: [WA_BUTTON, CAL_BUTTON]
                };
            }
        },
        {
            id: 'payment_methods_billing',
            patterns: [
                [/\b(formas de pago|metodos de pago|como se paga|tarjeta de credito|transferencia bancaria|entregan factura|dan factura|pago mensual|pago anual|descuento)\b/, 14]
            ],
            reply: () => ({
                text: `${namePrefix()}aceptamos transferencias bancarias y pagos con tarjeta en modalidades mensuales o anuales (con condiciones preferenciales en planes anuales o multi-sucursal), emitiendo su respectiva factura corporativa.`,
                links: [WA_BUTTON, CAL_BUTTON]
            })
        },
        {
            id: 'free_trial_demo',
            patterns: [
                [/\b(prueba gratis|probar gratis|version gratuita|demo gratis|sin compromiso|puedo probarlo|ver como funciona)\b/, 14]
            ],
            reply: () => ({
                text: `${namePrefix()}ofrecemos una demostración guiada gratuita y sin compromiso donde verá el sistema operando en vivo con ejemplos reales de su sector y resolveremos todas sus dudas antes de tomar cualquier decisión.`,
                links: [WA_BUTTON, CAL_BUTTON]
            })
        },
        {
            id: 'contracts_permanence',
            patterns: [
                [/\b(contrato|permanencia|clausula|cancelar suscripcion|dar de baja|mis datos son mios|exportar mis datos|amarrado)\b/, 14]
            ],
            reply: () => ({
                text: `${namePrefix()}trabajamos con acuerdos transparentes: la información de sus clientes, ventas o pólizas es 100% propiedad de su empresa y puede exportarse cuando lo requiera. Todos los detalles se revisan claramente en su propuesta.`,
                links: [
                    WA_BUTTON,
                    { label: 'Términos de Servicio', href: 'terminos.html' }
                ]
            })
        },
        {
            id: 'objections_excel_time_hard',
            patterns: [
                [/\b(uso excel|lo llevo en excel|cuaderno|es muy caro|no tengo tiempo|es dificil|complicado de usar|mi personal no sabe|ya tengo otro sistema|cambiar de sistema|consultar con mi socio|pensarlo)\b/, 15]
            ],
            reply: q => {
                if (/(excel|cuaderno)/.test(q)) {
                    return {
                        text: `${namePrefix()}pasar de Excel o cuadernos a Ensing le ahorra más de 40 horas semanales, evita pérdidas de inventario, olvidos en renovaciones o cobros y le permite importar su base actual de Excel sin empezar desde cero.`,
                        links: [WA_BUTTON, CAL_BUTTON]
                    };
                }
                if (/(dificil|complicado|personal no sabe)/.test(q)) {
                    return {
                        text: `${namePrefix()}la interfaz de Ensing es sumamente intuitiva y práctica; además incluimos capacitación paso a paso en español para su equipo operativo (cajeros, asesores, recepcionistas) hasta que dominen el sistema.`,
                        links: [
                            { label: 'Ver Metodología →', href: 'metodologia.html' },
                            WA_BUTTON
                        ]
                    };
                }
                return {
                    text: `${namePrefix()}lo entendemos perfectamente. Si ya usa otro software o desea evaluarlo junto a sus socios, podemos agendar una demostración ejecutiva de 30 minutos para comparar beneficios concretos y migración ordenada sin compromiso.`,
                    links: [WA_BUTTON, CAL_BUTTON]
                };
            }
        },

        // --- IMPLEMENTATION, MIGRATION, HARDWARE, INTERNET & SECURITY ---
        {
            id: 'implementation_migration',
            patterns: [
                [/\b(cuanto tiempo toma|cuanto demora|cuanto tarda|implementacion|puesta en marcha|migrar datos|importar excel|subir productos|subir clientes|capacitacion|entrenamiento|metodologia|fases)\b/, 13]
            ],
            reply: () => ({
                text: `${namePrefix()}desplegamos el sistema en 3 fases sin frenar su negocio: Semana 1 diagnóstico y carga/migración de sus datos (Excel/CSV), Semanas 2–3 configuración e integraciones, y Fase 3 capacitación práctica con soporte continuo en español.`,
                links: [
                    { label: 'Ver Metodología →', href: 'metodologia.html' },
                    WA_BUTTON
                ]
            })
        },
        {
            id: 'hardware_devices_cloud',
            patterns: [
                [/\b(que equipos necesito|requisitos tecnicos|computadora|laptop|mac|tablet|ipad|android|iphone|impresora|lector|es en la nube|instalar programa|desde casa|de viaje|remoto)\b/, 13]
            ],
            reply: () => ({
                text: `${namePrefix()}nuestros sistemas operan 100% en la nube: funcionan en cualquier computadora (Windows/Mac), laptop, tablet o celular, y son compatibles con lectores de códigos de barras e impresoras térmicas estándar. Usted puede supervisar su negocio en tiempo real desde cualquier lugar.`,
                links: [
                    { label: 'Especificaciones B2B →', href: 'gobernanza.html' },
                    WA_BUTTON
                ]
            })
        },
        {
            id: 'internet_uptime_security',
            patterns: [
                [/\b(seguridad|cifrado|ssl|hackeo|respaldo|respaldos|backup|backups|se pierde la informacion|roles|permisos|auditoria|privacidad|proteccion de datos|gobernanza|si se va el internet|disponibilidad)\b/, 13]
            ],
            reply: () => ({
                text: `${namePrefix()}su información está protegida en servidores en la nube con cifrado SSL/TLS, respaldos automáticos continuos, bitácora auditable de movimientos y permisos estrictos por rol (por ejemplo, restringiendo anulaciones o descuentos no autorizados).`,
                links: [
                    { label: 'Ver Gobernanza y Seguridad →', href: 'gobernanza.html' },
                    { label: 'Política de Privacidad', href: 'privacidad.html' }
                ]
            })
        },
        {
            id: 'integrations_api',
            patterns: [
                [/\b(integracion|integraciones|integrar|conectar|api|webhook|webhooks|meta ads|facebook|instagram|google workspace|calendly|erp|sistema contable)\b/, 13]
            ],
            reply: () => ({
                text: `${namePrefix()}integramos de forma nativa WhatsApp Business, Meta (Facebook e Instagram), Google Workspace, Calendly y módulos POS, además de contar con API REST y webhooks para conectar sistemas contables o desarrollos propios.`,
                links: [
                    { label: 'Ver Arquitectura →', href: 'arquitectura.html' },
                    WA_BUTTON
                ]
            })
        },

        // --- COMPANY, LOCATION, HOURS & RECOMMENDATION ---
        {
            id: 'location_coverage_hours',
            patterns: [
                [/\b(donde estan|donde quedan|ubicacion|ubicaciones|direccion|direcciones|matriz|sucursal|sucursales|oficina|oficinas|quito|carolina|esmerald|guayaquil|esteros|25 de julio|san gabriel|carchi|garcia moreno|rocafuerte|sociedad obrera|ciudad|ecuador|pais|horario de atencion|horarios)\b/, 15]
            ],
            reply: q => {
                if (/(quito|carolina|esmerald|matriz)/.test(q) && !/(guayaquil|san gabriel)/.test(q)) {
                    return {
                        text: `${namePrefix()}nuestra Matriz Quito está ubicada frente al parque La Carolina, Edificio Esmerald, Piso 5, Oficinas 514 a 518. Puede agendar su visita o consulta al ${WA_PHONE_DISPLAY}.`,
                        links: [WA_BUTTON, CAL_BUTTON]
                    };
                }
                if (/(guayaquil|esteros|25 de julio|registro civil)/.test(q) && !/(quito|san gabriel)/.test(q)) {
                    return {
                        text: `${namePrefix()}nuestra Sucursal Guayaquil está ubicada en el sector Los Esteros, Avenida 25 de Julio, frente al Registro Civil. Puede coordinar su atención al ${WA_PHONE_DISPLAY}.`,
                        links: [WA_BUTTON, CAL_BUTTON]
                    };
                }
                if (/(san gabriel|carchi|garcia moreno|rocafuerte|sociedad obrera)/.test(q)) {
                    return {
                        text: `${namePrefix()}próximamente inauguraremos nuestra nueva sucursal en San Gabriel, Carchi, en la Calle García Moreno y Rocafuerte (frente a la Sociedad Obrera). Para más información escríbanos al ${WA_PHONE_DISPLAY}.`,
                        links: [WA_BUTTON, CAL_BUTTON]
                    };
                }
                return {
                    text: `${namePrefix()}nuestras ubicaciones oficiales en Ecuador son: 1) Matriz Quito: Edificio Esmerald, Piso 5, Oficinas 514 a 518 (frente al parque La Carolina). 2) Sucursal Guayaquil: Sector Los Esteros, Av. 25 de Julio (frente al Registro Civil). 3) Próxima apertura en San Gabriel, Carchi: Calle García Moreno y Rocafuerte (frente a la Sociedad Obrera).`,
                    links: [WA_BUTTON, CAL_BUTTON]
                };
            }
        },
        {
            id: 'telecom_materials',
            patterns: [
                [/\b(telecomunicaciones|materiales de telecomunicaciones|fibra optica|redes|cableado|equipos de telecom)\b/, 14]
            ],
            reply: () => ({
                text: `${namePrefix()}además de desarrollo de software y soluciones tecnológicas empresariales, en Ensing también ofrecemos materiales de telecomunicaciones con cobertura en Ecuador. Escríbanos al ${WA_PHONE_DISPLAY} para cotizar sus requerimientos.`,
                links: [WA_BUTTON, CAL_BUTTON]
            })
        },
        {
            id: 'about_ensing_recommend',
            patterns: [
                [/\b(que es ensing|quienes son|que hacen|que ofrecen|cuales son sus productos|todos los sistemas|que me recomiendas|cual me conviene|ayudame a elegir|tengo un negocio|tengo una empresa)\b/, 12]
            ],
            reply: () => ({
                text: `${namePrefix()}en Ensing desarrollamos e implementamos sistemas empresariales listos para operar: 1) Turnero para Clínicas, 2) Sistema POS e Inventario para Markets y Minimarkets, 3) Sistema para Aseguradoras y Brokers, 4) Gestión de Cobranza y 5) CRM para equipos comerciales y Tiendas de Ropa. ¿A qué se dedica su negocio?`,
                links: [
                    { label: 'Explorar Sectores →', href: 'sectores.html' },
                    WA_BUTTON
                ]
            })
        },
        {
            id: 'reports_export_accounting',
            patterns: [
                [/\b(exportar a excel|descargar excel|reportes en pdf|contador|contadora|declaracion|reportes de ventas|utilidad|ganancias|rentabilidad|estadisticas|dashboard|tablero)\b/, 14]
            ],
            reply: () => ({
                text: `${namePrefix()}todos nuestros sistemas incluyen paneles gerenciales en tiempo real y permiten exportar reportes detallados (ventas, impuestos, comisiones, cartera e inventario) listos para gerencia o para su contador.`,
                links: [
                    { label: 'Ver Arquitectura y Analítica →', href: 'arquitectura.html' },
                    WA_BUTTON
                ]
            })
        },
        {
            id: 'ads_tiktok_landing_ai',
            patterns: [
                [/\b(tiktok|anuncios|publicidad|campanas|landing page|paginas web|formularios web|captar clientes|respuestas automaticas|ia|automatizar whatsapp)\b/, 14]
            ],
            reply: () => ({
                text: `${namePrefix()}conectamos sus campañas de Facebook, Instagram, TikTok y páginas web directo al CRM de Ensing: apenas un prospecto escribe o llena un formulario, recibe respuesta automática inmediata y se asigna a un asesor.`,
                links: [
                    { label: 'Ver CRM y Automatización →', href: 'producto-crm.html' },
                    WA_BUTTON
                ]
            })
        },
        {
            id: 'capacity_limits_updates',
            patterns: [
                [/\b(cuantos productos soporta|limite de clientes|limite de polizas|ilimitado|actualizaciones|mantenimiento|cobran por actualizar|garantia|sla de soporte)\b/, 14]
            ],
            reply: () => ({
                text: `${namePrefix()}la infraestructura de Ensing está preparada para manejar miles de productos, clientes, turnos o pólizas con alta velocidad, e incluye actualizaciones continuas de seguridad y mejoras sin interrumpir su trabajo.`,
                links: [
                    { label: 'Ver Especificaciones →', href: 'gobernanza.html' },
                    WA_BUTTON
                ]
            })
        },
        {
            id: 'urgency_fast_start',
            patterns: [
                [/\b(urgente|lo necesito hoy|para esta semana|empezar ya|arrancar hoy|inmediato|lo antes posible|cuando podemos empezar)\b/, 16]
            ],
            reply: () => ({
                text: `${namePrefix()}podemos iniciar de inmediato. Escríbanos ahora mismo por WhatsApp al ${WA_PHONE_DISPLAY} para priorizar su diagnóstico hoy y habilitar su entorno operativo en el menor tiempo posible.`,
                links: [WA_BUTTON, CAL_BUTTON]
            })
        },
        {
            id: 'difference_comparison',
            patterns: [
                [/\b(diferencia entre|cual es la diferencia|comparar|versus|vs|mejor que otros|por que elegir ensing|ventajas de ensing)\b/, 15]
            ],
            reply: () => ({
                text: `${namePrefix()}a diferencia de softwares genéricos sin acompañamiento, Ensing le ofrece sistemas especializados por industria, soporte directo en español, implementación guiada y automatización conectada a WhatsApp y correo.`,
                links: [
                    { label: 'Explorar Sectores →', href: 'sectores.html' },
                    WA_BUTTON
                ]
            })
        },
        {
            id: 'alliances_jobs_other',
            patterns: [
                [/\b(alianza|ser distribuidor|revender|comision por referir|socio comercial|trabajar con ustedes|empleo|vacante|curriculum)\b/, 15]
            ],
            reply: () => ({
                text: `${namePrefix()}para propuestas de alianzas comerciales, referidos corporativos o contacto institucional, escríbanos directamente a nuestro canal oficial en WhatsApp al ${WA_PHONE_DISPLAY}.`,
                links: [WA_BUTTON]
            })
        },
        {
            id: 'bot_identity',
            patterns: [
                [/\b(quien eres|que eres|eres un bot|eres robot|eres humano|eres una persona|inteligencia artificial|eres ia|como te llamas)\b/, 15]
            ],
            reply: () => ({
                text: `Soy el Asistente Virtual Corporativo de Ensing. Puedo responder sus dudas técnicas y comerciales las 24 horas o comunicarle directamente con un asesor humano en WhatsApp al ${WA_PHONE_DISPLAY}.`,
                links: [WA_BUTTON, CAL_BUTTON]
            })
        }
    ];

    const getBotReply = rawText => {
        const q = normalize(rawText);
        chatState.turns += 1;

        // 1. Detect user's name if introduced
        const detectedName = extractName(rawText);
        if (detectedName) {
            chatState.userName = detectedName;
            const words = q.split(' ').length;
            if (words <= 5 && !detectTopicInQuery(q) && !/(precio|cuesta|demo|cita|whatsapp|acceder)/.test(q)) {
                return {
                    text: `Mucho gusto, ${chatState.userName}. Cuénteme, ¿a qué sector pertenece su negocio o qué sistema le gustaría conocer? (Clínicas, Minimarkets, Aseguradoras/Brokers, Tiendas de Ropa, Cobranza o CRM).`,
                    links: [
                        { label: 'Ver Sectores →', href: 'sectores.html' },
                        WA_BUTTON
                    ]
                };
            }
        }

        // 2. Track mentioned business topic in conversation state
        const mentionedTopic = detectTopicInQuery(q);
        if (mentionedTopic) {
            chatState.lastTopic = mentionedTopic;
        }

        // 3. Score all Knowledge Base intents
        let bestIntent = null;
        let bestScore = 0;

        for (const intent of INTENTS) {
            if (intent.exclude && intent.exclude.test(q)) continue;
            let score = 0;
            for (const [regex, weight] of intent.patterns) {
                if (regex.test(q)) {
                    score += weight;
                }
            }
            if (score > bestScore) {
                bestScore = score;
                bestIntent = intent;
            }
        }

        if (bestIntent && bestScore >= 6) {
            if (bestIntent.topic) chatState.lastTopic = bestIntent.topic;
            chatState.lastIntentId = bestIntent.id;
            return bestIntent.reply(q);
        }

        // 4. Natural Human Conversation: Greetings, Small Talk, Confirmations, Thanks, Goodbyes
        if (/(como estas|que tal estas|como te va|todo bien|hay alguien)/.test(q)) {
            return {
                text: `Todo excelente por aquí${chatState.userName ? ', ' + chatState.userName : ''}, listo para ayudarle. ¿Sobre qué sistema o proceso de su empresa desea consultar hoy?`,
                links: [{ label: 'Ver Sectores →', href: 'sectores.html' }, WA_BUTTON]
            };
        }

        if (/(buenos dias|buen dia)/.test(q)) {
            return {
                text: `Buenos días${chatState.userName ? ', ' + chatState.userName : ''}. Bienvenido a Ensing. ¿En qué podemos apoyar hoy a su empresa?`,
                links: [{ label: 'Explorar Sectores →', href: 'sectores.html' }, WA_BUTTON]
            };
        }

        if (/(buenas tardes|buena tarde)/.test(q)) {
            return {
                text: `Buenas tardes${chatState.userName ? ', ' + chatState.userName : ''}. Con gusto le asesoro sobre nuestros sistemas empresariales o le ayudo a sacar una cita.`,
                links: [WA_BUTTON, { label: 'Explorar Sectores →', href: 'sectores.html' }]
            };
        }

        if (/(buenas noches|buena noche)/.test(q)) {
            return {
                text: `Buenas noches${chatState.userName ? ', ' + chatState.userName : ''}. Estoy activo 24/7 para resolver cualquier consulta o dejar agendada su cita para mañana.`,
                links: [WA_BUTTON, CAL_BUTTON]
            };
        }

        if (/^(hola|hey|buenas|saludos|que tal|alo|aloha|epa)\b/.test(q)) {
            return {
                text: pick([
                    `Hola${chatState.userName ? ', ' + chatState.userName : ''}, bienvenido a Ensing. ¿Sobre qué sistema desea información hoy? (Clínicas, Minimarkets, Seguros/Brokers, Tiendas de Ropa, Cobranza o CRM).`,
                    `Hola${chatState.userName ? ', ' + chatState.userName : ''}, es un gusto saludarle. ¿Desea conocer alguno de nuestros sistemas o sacar una cita de demostración?`
                ]),
                links: [
                    { label: 'Ver Sectores →', href: 'sectores.html' },
                    WA_BUTTON
                ]
            };
        }

        if (/(gracias|muchas gracias|mil gracias|agradezco|excelente|perfecto|genial|entendido|super|buenisimo|chevere|bacan)/.test(q)) {
            return {
                text: pick([
                    `Con mucho gusto${chatState.userName ? ', ' + chatState.userName : ''}. Si desea sacar una cita por WhatsApp al ${WA_PHONE_DISPLAY} o tiene cualquier otra pregunta, aquí sigo atento.`,
                    `Para servirle${chatState.userName ? ', ' + chatState.userName : ''}. Cuando guste podemos coordinar una demostración en vivo de 30 minutos.`
                ]),
                links: [WA_BUTTON, CAL_BUTTON]
            };
        }

        if (/(adios|chao|chau|hasta luego|hasta pronto|nos vemos|bye|eso es todo|nada mas|que tengas buen dia)/.test(q)) {
            return {
                text: `Hasta pronto${chatState.userName ? ', ' + chatState.userName : ''}. Gracias por comunicarse con Ensing; recuerde que también puede escribirnos en cualquier momento al ${WA_PHONE_DISPLAY}.`,
                links: [WA_BUTTON]
            };
        }

        if (/^(si|claro|dale|por favor|me interesa|quiero|ok|okay|listo|de acuerdo|ver mas|cuentame mas|a ver|vamos)$/.test(q)) {
            if (chatState.lastTopic && TOPIC_META[chatState.lastTopic]) {
                const t = TOPIC_META[chatState.lastTopic];
                return {
                    text: `Perfecto${chatState.userName ? ', ' + chatState.userName : ''}. Con ${t.label} usted obtiene ${t.shortDesc}. Puede abrir el sistema/detalle o sacar directamente una cita por WhatsApp:`,
                    links: [
                        WA_BUTTON,
                        { label: `Ver ${t.label} →`, href: t.href },
                        { label: 'Ingresar al portal ↗', href: t.portal, external: true }
                    ]
                };
            }
            return {
                text: `Excelente${chatState.userName ? ', ' + chatState.userName : ''}. Puede sacar su cita directamente por WhatsApp al ${WA_PHONE_DISPLAY} o indicarme el giro de su negocio para orientarle paso a paso.`,
                links: [WA_BUTTON, CAL_BUTTON]
            };
        }

        if (/(solo estoy viendo|solo miro|despues|luego|no gracias|todavia no|no estoy seguro|tengo una duda|ayuda)/.test(q)) {
            return {
                text: `Con total tranquilidad${chatState.userName ? ', ' + chatState.userName : ''}. Puede escribirme cualquier duda puntual sobre funciones, equipos, precios o implementación y le respondo enseguida.`,
                links: [
                    { label: 'Preguntas frecuentes →', href: 'faq.html' },
                    WA_BUTTON
                ]
            };
        }

        // 5. Contextual Smart Fallback (never leaves the user without an intelligent path forward)
        if (chatState.lastTopic && TOPIC_META[chatState.lastTopic]) {
            const t = TOPIC_META[chatState.lastTopic];
            return {
                text: `${namePrefix()}respecto a ${t.label}, podemos revisar ese requerimiento específico en vivo con un especialista. Escríbanos con un clic por WhatsApp al ${WA_PHONE_DISPLAY} o agende su cita en el calendario:`,
                links: [
                    WA_BUTTON,
                    { label: `Ver hoja de ${t.label}`, href: t.href },
                    CAL_BUTTON
                ]
            };
        }

        return {
            text: `${namePrefix()}con gusto le ayudamos con esa consulta. Cuénteme a qué rubro pertenece su negocio (clínica, minimarket, aseguradora/broker, tienda de ropa, cobranza o ventas) o escríbanos directo por WhatsApp al ${WA_PHONE_DISPLAY} para atenderle personalmente:`,
            links: [
                WA_BUTTON,
                CAL_BUTTON,
                { label: 'Preguntas frecuentes', href: 'faq.html' }
            ]
        };
    };

    const handleUserQuery = text => {
        const clean = text.trim();
        if (!clean) return;
        appendMessage('user', clean);

        const typingEl = document.createElement('div');
        typingEl.className = 'chat-msg bot chat-typing';
        typingEl.textContent = 'Escribiendo...';
        messagesEl.appendChild(typingEl);
        messagesEl.scrollTop = messagesEl.scrollHeight;

        const delay = Math.min(700, Math.max(300, clean.length * 12));
        setTimeout(() => {
            typingEl.remove();
            const reply = getBotReply(clean);
            appendMessage('bot', reply.text, reply.links);
        }, delay);
    };

    // Initial welcome message
    appendMessage(
        'bot',
        `Hola, bienvenido a Ensing. Soy su asistente virtual corporativo. Puedo responder cualquier consulta sobre nuestros sistemas (Clínicas, Minimarkets, Aseguradoras y Brokers, Tiendas de Ropa, Cobranza y CRM), precios, equipos o ayudarle a sacar una cita al ${WA_PHONE_DISPLAY}. ¿En qué le puedo ayudar?`
    );

    const togglePanel = forceState => {
        const isOpen = typeof forceState === 'boolean' ? forceState : !panel.classList.contains('open');
        panel.classList.toggle('open', isOpen);
        launcher.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) {
            setTimeout(() => input.focus(), 180);
        }
    };

    launcher.addEventListener('click', () => togglePanel());
    closeBtn.addEventListener('click', () => togglePanel(false));

    quickChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const query = chip.getAttribute('data-query');
            if (query) handleUserQuery(query);
        });
    });

    form.addEventListener('submit', e => {
        e.preventDefault();
        const val = input.value;
        input.value = '';
        handleUserQuery(val);
    });
}
