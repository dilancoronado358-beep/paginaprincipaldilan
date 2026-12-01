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

    // ===== COOKIE CONSENT BANNER =====
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('cookie-accept');

    if (cookieBanner && !localStorage.getItem('cookiesAccepted')) {
        setTimeout(() => {
            cookieBanner.classList.add('visible');
        }, 700);
    }

    if (acceptBtn && cookieBanner) {
        acceptBtn.addEventListener('click', () => {
            localStorage.setItem('cookiesAccepted', 'true');
            cookieBanner.classList.remove('visible');
            cookieBanner.addEventListener(
                'transitionend',
                () => {
                    cookieBanner.style.display = 'none';
                },
                { once: true }
            );
        });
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

function initEnsingChatbot() {
    const SYMBOL_URL = 'favicon-192x192.png';

    const chatState = {
        userName: null,
        lastTopic: null,
        turns: 0
    };

    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const namePrefix = () => (chatState.userName ? `${chatState.userName}, ` : '');

    const TOPIC_META = {
        seguros: {
            label: 'Aseguradoras y Brokers',
            href: 'producto-aseguradoras.html'
        },
        minimarket: {
            label: 'Minimarkets y Markets',
            href: 'producto-minimarkets.html'
        },
        cobranza: {
            label: 'Gestión de Cobranza',
            href: 'producto-cobranza.html'
        },
        crm: {
            label: 'CRM Corporativo',
            href: 'producto-crm.html'
        }
    };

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
            <button type="button" class="chat-chip" data-query="Aseguradoras y Brokers">Aseguradoras y Brokers</button>
            <button type="button" class="chat-chip" data-query="Minimarkets y Markets">Minimarkets y Markets</button>
            <button type="button" class="chat-chip" data-query="Gestión de Cobranza">Cobranza</button>
            <button type="button" class="chat-chip" data-query="CRM Corporativo">CRM</button>
            <button type="button" class="chat-chip" data-query="Quiero agendar una demostración">Agendar demo</button>
        </div>
        <form class="ensing-chat-form" id="ensing-chat-form">
            <input type="text" class="ensing-chat-input" id="ensing-chat-input"
                placeholder="Escriba su consulta aquí..." autocomplete="off" required>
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

    const normalize = str =>
        str
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();

    const extractName = raw => {
        const match = raw.match(/(?:me llamo|mi nombre es|soy)\s+([A-ZÁÉÍÓÚÑa-záéíóúñ]{2,20})/i);
        if (!match) return null;
        const candidate = match[1];
        const blacklist = ['de', 'un', 'una', 'el', 'la', 'cliente', 'gerente', 'dueno', 'dueño', 'asesor', 'broker', 'nuevo', 'nueva', 'interesado', 'interesada'];
        if (blacklist.includes(normalize(candidate))) return null;
        return candidate.charAt(0).toUpperCase() + candidate.slice(1).toLowerCase();
    };

    const getBotReply = rawText => {
        const q = normalize(rawText);
        chatState.turns += 1;

        // Detect and remember user's name
        const detectedName = extractName(rawText);
        if (detectedName) {
            chatState.userName = detectedName;
            if (q.split(/\s+/).length <= 5 && !/(seguro|broker|minimarket|market|cobranza|crm|precio|demo)/.test(q)) {
                return {
                    text: `Mucho gusto, ${chatState.userName}. Cuénteme, ¿qué tipo de empresa o proceso desea optimizar hoy? Trabajamos con aseguradoras y brokers, minimarkets/markets, cobranza y CRM corporativo.`,
                    links: [
                        { label: 'Explorar Sectores →', href: 'sectores.html' },
                        { label: 'Agendar demostración', href: 'calendario.html' }
                    ]
                };
            }
        }

        // 0. Direct System Access / Login / Turnero Clínicas / Tienda de Ropa
        if (/(acceder|ingresar|entrar|login|iniciar sesion|portal|enlace de acceso)/.test(q)) {
            return {
                text: `${namePrefix()}seleccione el sistema al que desea ingresar directamente:`,
                links: [
                    { label: 'Turnero Clínicas ↗', href: 'https://turnero.ensing.lat/', external: true },
                    { label: 'Markets y Minimarkets ↗', href: 'https://market.ensing.lat/', external: true },
                    { label: 'CRM Seguros / Tiendas de Ropa ↗', href: 'https://crm.ensing.lat/', external: true }
                ]
            };
        }

        if (/(turnero|clinica|consultorio|hospital|medico|paciente|turno)/.test(q)) {
            return {
                text: `${namePrefix()}contamos con nuestro sistema de Turnero para Clínicas para gestionar turnos, salas de espera y atención de pacientes de forma ordenada. Puede ingresar al portal o agendar una demostración.`,
                links: [
                    { label: 'Ingresar a Turnero Clínicas ↗', href: 'https://turnero.ensing.lat/', external: true },
                    { label: 'Solicitar demostración', href: 'calendario.html' }
                ]
            };
        }

        if (/(tienda de ropa|ropa|boutique|moda|prendas)/.test(q)) {
            chatState.lastTopic = 'crm';
            return {
                text: `${namePrefix()}nuestro CRM también está optimizado para tiendas de ropa y comercios, permitiendo gestionar clientes, pedidos por WhatsApp/Instagram, catálogo comercial y fidelización.`,
                links: [
                    { label: 'Ingresar al CRM ↗', href: 'https://crm.ensing.lat/', external: true },
                    { label: 'Agendar demostración', href: 'calendario.html' }
                ]
            };
        }

        // 1. Specific sub-topics inside Aseguradoras y Brokers
        if (/(siniestro|reclamo|indemnizacion)/.test(q)) {
            chatState.lastTopic = 'seguros';
            return {
                text: `${namePrefix()}en el módulo de Aseguradoras y Brokers puede registrar y dar seguimiento a cada siniestro por estado, responsable, documentación adjunta y tiempos de respuesta (SLA), manteniendo informado al asegurado en todo momento.`,
                links: [
                    { label: 'Ver sistema Seguros →', href: 'producto-aseguradoras.html' },
                    { label: 'Solicitar demo', href: 'calendario.html' }
                ]
            };
        }

        if (/(renovacion|vence|vencimiento|vigencia|poliza|anexo|endoso|comision)/.test(q)) {
            chatState.lastTopic = 'seguros';
            return {
                text: `${namePrefix()}el sistema gestiona el ciclo completo de pólizas, vigencias, anexos y comisiones por productor. Además envía alertas automáticas de renovación a 30, 15 y 5 días por WhatsApp y correo para evitar fugas de cartera.`,
                links: [
                    { label: 'Ver Aseguradoras y Brokers →', href: 'producto-aseguradoras.html' },
                    { label: 'Agendar demostración', href: 'calendario.html' }
                ]
            };
        }

        if (/(aseguradora|seguro|broker|corredor|corredora|ramo)/.test(q)) {
            chatState.lastTopic = 'seguros';
            return {
                text: `${namePrefix()}nuestro sistema para Aseguradoras y Brokers centraliza asegurados, pólizas, renovaciones automáticas, siniestros y comisiones. Está diseñado para corredores y empresas de seguros que buscan retención superior al 94% y trazabilidad total.`,
                links: [
                    { label: 'Abrir hoja Seguros →', href: 'producto-aseguradoras.html' },
                    { label: 'Agendar demo de 30 min', href: 'calendario.html' }
                ]
            };
        }

        // 2. Specific sub-topics inside Minimarkets y Markets
        if (/(factur|sri|comprobante|boleta|ticket|iva|impuesto)/.test(q)) {
            chatState.lastTopic = 'minimarket';
            return {
                text: `${namePrefix()}el sistema para Minimarkets y Markets permite emisión ágil de comprobantes desde el punto de venta (POS), sincronizado automáticamente con el inventario y el arqueo de caja de cada turno.`,
                links: [
                    { label: 'Ver Minimarkets y Markets →', href: 'producto-minimarkets.html' },
                    { label: 'Solicitar demo', href: 'calendario.html' }
                ]
            };
        }

        if (/(inventario|stock|kardex|merma|proveedor|bodega|producto|codigo de barras|lector)/.test(q)) {
            chatState.lastTopic = 'minimarket';
            return {
                text: `${namePrefix()}con nuestro módulo de Minimarkets y Markets cada venta descuenta inventario en tiempo real, genera alertas de stock mínimo por SKU, controla compras a proveedores y reduce mermas.`,
                links: [
                    { label: 'Ver Minimarkets y Markets →', href: 'producto-minimarkets.html' },
                    { label: 'Agendar demostración', href: 'calendario.html' }
                ]
            };
        }

        if (/(minimarket|market|tienda|pos|punto de venta|caja|arqueo|retail|supermercado|despensa|local|sucursal)/.test(q)) {
            chatState.lastTopic = 'minimarket';
            return {
                text: `${namePrefix()}el sistema para Minimarkets y Markets integra punto de venta (POS) multi-caja, control de inventario en tiempo real, facturación, compras a proveedores y cierres de caja auditables, tanto para un local como para cadenas con varias sucursales.`,
                links: [
                    { label: 'Abrir hoja Minimarkets →', href: 'producto-minimarkets.html' },
                    { label: 'Agendar demo', href: 'calendario.html' }
                ]
            };
        }

        // 3. Gestión de Cobranza
        if (/(cobranza|cobro|cobrar|cartera|mora|moroso|deuda|deudor|cuota|acuerdo de pago|promesa|recuperacion|cuentas por cobrar)/.test(q)) {
            chatState.lastTopic = 'cobranza';
            return {
                text: `${namePrefix()}nuestro sistema de Gestión de Cobranza automatiza recordatorios preventivos y de mora por WhatsApp y correo, segmenta la cartera por antigüedad (0–30, 31–60, +60 días), registra acuerdos de pago auditables y mide la efectividad por gestor.`,
                links: [
                    { label: 'Abrir hoja Cobranza →', href: 'producto-cobranza.html' },
                    { label: 'Agendar demostración', href: 'calendario.html' }
                ]
            };
        }

        // 4. CRM Corporativo
        if (/(crm|venta|vender|lead|prospecto|embudo|funnel|pipeline|chatbot|email marketing|correo masivo|comercial|omnicanal)/.test(q)) {
            chatState.lastTopic = 'crm';
            return {
                text: `${namePrefix()}el CRM Corporativo de Ensing centraliza su embudo de ventas, bandeja omnicanal (WhatsApp, Meta y web), chatbots de calificación, email marketing, calendarios y reportes gerenciales para reducir tiempos de respuesta a menos de 2 minutos.`,
                links: [
                    { label: 'Abrir hoja CRM →', href: 'producto-crm.html' },
                    { label: 'Agendar demo', href: 'calendario.html' }
                ]
            };
        }

        // 5. Precios / Cotizaciones / Planes (context-aware)
        if (/(precio|costo|cuesta|valor|plan|planes|cotiz|tarifa|mensual|anual|inversion|presupuesto|gratis|prueba|demo gratis|descuento)/.test(q)) {
            const topicText = chatState.lastTopic
                ? `para el sistema de ${TOPIC_META[chatState.lastTopic].label} `
                : '';
            return {
                text: `${namePrefix()}la inversión ${topicText}se cotiza de acuerdo con los módulos seleccionados, cantidad de usuarios y número de sucursales. En una sesión ejecutiva de 30 minutos evaluamos su operación y le entregamos una propuesta formal a medida.`,
                links: [
                    { label: 'Agendar evaluación y cotización →', href: 'calendario.html' }
                ]
            };
        }

        // 6. Integraciones / API / Canales
        if (/(integracion|integrar|conectar|api|webhook|whatsapp|meta|facebook|instagram|google|calendly|contabilidad|erp|excel)/.test(q)) {
            return {
                text: `${namePrefix()}contamos con conectores nativos para WhatsApp Business, Meta (Facebook e Instagram), Google Workspace, Calendly y POS, además de API REST y webhooks para enlazar sistemas contables o migrar bases desde Excel.`,
                links: [
                    { label: 'Ver Arquitectura e Integraciones →', href: 'arquitectura.html' },
                    { label: 'Consultar integración', href: 'calendario.html' }
                ]
            };
        }

        // 7. Seguridad / Nube / Privacidad / Roles
        if (/(seguridad|seguro|cifrado|ssl|nube|cloud|servidor|respaldo|backup|rol|permiso|usuario|auditoria|privacidad|datos|gobernanza)/.test(q)) {
            return {
                text: `${namePrefix()}toda nuestra infraestructura opera en la nube con cifrado SSL/TLS, respaldos automáticos periódicos, control granular de permisos por cargo/sucursal y bitácora auditable de cada operación.`,
                links: [
                    { label: 'Ver Gobernanza y Seguridad →', href: 'gobernanza.html' },
                    { label: 'Política de Privacidad', href: 'privacidad.html' }
                ]
            };
        }

        // 8. Implementación / Tiempos / Capacitación / Migración
        if (/(implementa|tiempo|demora|tarda|cuanto toma|migra|capacitacion|entrenamiento|metodologia|fase|instala|arranca)/.test(q)) {
            return {
                text: `${namePrefix()}la implementación se ejecuta en 3 fases: Diagnóstico en la semana 1, configuración e integraciones en las semanas 2 y 3, y capacitación formal con acompañamiento continuo, todo sin detener su operación diaria.`,
                links: [
                    { label: 'Ver Metodología →', href: 'metodologia.html' },
                    { label: 'Planificar despliegue', href: 'calendario.html' }
                ]
            };
        }

        // 9. Requisitos técnicos / Dispositivos
        if (/(computadora|pc|celular|telefono|movil|tablet|internet|equipo|requisito|instalar|navegador|descargar)/.test(q)) {
            return {
                text: `${namePrefix()}al ser una plataforma en la nube, funciona desde cualquier computadora, tablet o celular con conexión a internet y navegador moderno, sin necesidad de servidores propios ni instalaciones complejas.`,
                links: [
                    { label: 'Ver Especificaciones →', href: 'gobernanza.html' }
                ]
            };
        }

        // 10. Soporte / Horarios / Idioma / Asesor humano
        if (/(soporte|ayuda tecnica|asesor|humano|persona|hablar con alguien|llamar|telefono|numero|horario|espanol|atencion)/.test(q)) {
            return {
                text: `${namePrefix()}todo nuestro equipo de implementación y soporte técnico atiende directamente en español. Puede agendar una reunión ejecutiva en el horario que prefiera o escribir directamente a nuestro canal de soporte.`,
                links: [
                    { label: 'Agendar reunión con asesor →', href: 'calendario.html' },
                    { label: 'Soporte WhatsApp', href: 'https://wa.me/593969930639', external: true }
                ]
            };
        }

        // 11. Agendar demostración / Cita / Reunión
        if (/(agendar|demo|demostracion|reunion|llamada|cita|zoom|meet|calendario|reservar|ver el sistema)/.test(q)) {
            return {
                text: `${namePrefix()}con gusto. Puede elegir la fecha y hora que mejor se adapten a su agenda en nuestro calendario en línea; la sesión ejecutiva dura 30 minutos y revisamos el sistema en vivo.`,
                links: [
                    { label: 'Abrir calendario de citas →', href: 'calendario.html' }
                ]
            };
        }

        // 12. Quién es Ensing / Empresa / Ubicación / Qué ofrecen
        if (/(que es ensing|quienes son|que hacen|que ofrecen|que sistemas|productos|servicios|donde estan|ubicacion|pais|ecuador|latam)/.test(q)) {
            return {
                text: `${namePrefix()}Ensing desarrolla e implementa infraestructura tecnológica empresarial en Ecuador y Latinoamérica. Ofrecemos cuatro soluciones principales: Aseguradoras y Brokers, Minimarkets y Markets (POS), Gestión de Cobranza y CRM Corporativo.`,
                links: [
                    { label: 'Ver todos los Sectores →', href: 'sectores.html' },
                    { label: 'Agendar demostración', href: 'calendario.html' }
                ]
            };
        }

        // 13. Identidad del asistente
        if (/(quien eres|eres un bot|eres humano|eres ia|inteligencia artificial|como funcionas)/.test(q)) {
            return {
                text: `Soy el asistente virtual corporativo de Ensing. Estoy aquí para orientarle al instante sobre nuestros sistemas, tiempos de implementación e integraciones, y conectarle con un asesor humano cuando lo desee.`,
                links: [
                    { label: 'Hablar con un asesor →', href: 'calendario.html' }
                ]
            };
        }

        // 14. Saludos y cortesía
        if (/(buenos dias|buen dia)/.test(q)) {
            return {
                text: `Buenos días${chatState.userName ? ', ' + chatState.userName : ''}. ¿En qué podemos apoyar hoy a su empresa? Podemos revisar soluciones para aseguradoras y brokers, minimarkets, cobranza o CRM.`,
                links: [{ label: 'Explorar Sectores →', href: 'sectores.html' }]
            };
        }

        if (/(buenas tardes)/.test(q)) {
            return {
                text: `Buenas tardes${chatState.userName ? ', ' + chatState.userName : ''}. Con gusto le asesoro sobre nuestros sistemas empresariales. ¿Qué área desea optimizar en su organización?`,
                links: [{ label: 'Explorar Sectores →', href: 'sectores.html' }]
            };
        }

        if (/(buenas noches)/.test(q)) {
            return {
                text: `Buenas noches${chatState.userName ? ', ' + chatState.userName : ''}. Estoy disponible 24/7 para resolver sus dudas o ayudarle a reservar una demostración para mañana.`,
                links: [{ label: 'Agendar demostración →', href: 'calendario.html' }]
            };
        }

        if (/^(hola|hey|buenas|saludos|que tal|como estas|como esta|todo bien|aloha)\b/.test(q)) {
            return {
                text: pick([
                    `Hola${chatState.userName ? ', ' + chatState.userName : ''}, bienvenido a Ensing. ¿Sobre qué sistema le gustaría recibir información hoy?`,
                    `Hola${chatState.userName ? ', ' + chatState.userName : ''}, es un gusto saludarle. ¿Busca una solución para aseguradoras/brokers, minimarkets, cobranza o CRM comercial?`
                ]),
                links: [
                    { label: 'Ver Sectores →', href: 'sectores.html' },
                    { label: 'Agendar demo', href: 'calendario.html' }
                ]
            };
        }

        // 15. Agradecimientos y despedidas
        if (/(gracias|muchas gracias|te agradezco|excelente|perfecto|genial|entendido|claro que si|super|buenisimo)/.test(q)) {
            return {
                text: pick([
                    `Con mucho gusto${chatState.userName ? ', ' + chatState.userName : ''}. Si desea ver la plataforma en vivo o tiene otra consulta, aquí sigo disponible.`,
                    `Es un placer ayudarle${chatState.userName ? ', ' + chatState.userName : ''}. Cuando guste puede agendar una sesión de 30 minutos con nuestro equipo.`
                ]),
                links: [{ label: 'Solicitar demostración →', href: 'calendario.html' }]
            };
        }

        if (/(adios|chao|hasta luego|nos vemos|bye|me voy|eso es todo|nada mas)/.test(q)) {
            return {
                text: `Hasta pronto${chatState.userName ? ', ' + chatState.userName : ''}. Gracias por visitar Ensing; quedamos a su disposición cuando desee evaluar nuestros sistemas.`,
                links: []
            };
        }

        // 16. Respuestas afirmativas cortas con contexto
        if (/^(si|sii|claro|dale|por favor|me interesa|quiero|ok|okay|listo|de acuerdo|ver mas)$/.test(q)) {
            if (chatState.lastTopic && TOPIC_META[chatState.lastTopic]) {
                const t = TOPIC_META[chatState.lastTopic];
                return {
                    text: `Perfecto${chatState.userName ? ', ' + chatState.userName : ''}. Puede revisar el detalle completo de ${t.label} o agendar directamente una demostración en vivo.`,
                    links: [
                        { label: `Abrir ${t.label} →`, href: t.href },
                        { label: 'Agendar demostración', href: 'calendario.html' }
                    ]
                };
            }
            return {
                text: `Excelente. Indíqueme qué área le interesa más (Aseguradoras y Brokers, Minimarkets y Markets, Cobranza o CRM) o agende directamente una demostración ejecutiva.`,
                links: [
                    { label: 'Ver Sectores →', href: 'sectores.html' },
                    { label: 'Agendar demo', href: 'calendario.html' }
                ]
            };
        }

        // 17. Respuestas negativas o exploración sin compromiso
        if (/(solo estoy viendo|solo miro|despues|luego|no gracias|todavia no|no se|tengo duda)/.test(q)) {
            return {
                text: `Sin problema${chatState.userName ? ', ' + chatState.userName : ''}, tómese su tiempo para explorar la plataforma. Si en algún momento surge una duda sobre módulos, integraciones o tiempos, puede escribirme aquí mismo.`,
                links: [
                    { label: 'Preguntas frecuentes →', href: 'faq.html' }
                ]
            };
        }

        // 18. Fallback humano e inteligente
        return {
            text: `${namePrefix()}comprendo su consulta. Para darle una respuesta exacta aplicada a la realidad de su empresa, puede indicarme si se trata de aseguradoras/brokers, minimarkets, cobranza o CRM, o bien programar una sesión directa de 30 minutos con un especialista.`,
            links: [
                { label: 'Agendar demostración →', href: 'calendario.html' },
                { label: 'Preguntas frecuentes', href: 'faq.html' },
                { label: 'Asesor por WhatsApp', href: 'https://wa.me/593969930639', external: true }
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

        const delay = Math.min(750, Math.max(320, clean.length * 14));
        setTimeout(() => {
            typingEl.remove();
            const reply = getBotReply(clean);
            appendMessage('bot', reply.text, reply.links);
        }, delay);
    };

    // Initial welcome message
    appendMessage(
        'bot',
        'Hola, bienvenido a Ensing. Soy su asistente virtual corporativo. Puedo orientarle sobre sistemas para aseguradoras y brokers, minimarkets y markets, cobranza, CRM, integraciones o agendar una demostración. ¿En qué le puedo ayudar?'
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
