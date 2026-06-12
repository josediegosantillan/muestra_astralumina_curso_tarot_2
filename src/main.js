// =============================================================================
// ASTRALUMINA - MAIN JAVASCRIPT FILE
// Archivo JavaScript principal que combina toda la funcionalidad
// =============================================================================

// =============================================================================
// MOBILE NAVBAR FUNCTIONALITY
// =============================================================================
// function initMobileNavbar() {
//     const mobileMenuButton = document.getElementById('mobile-menu-button');
//     const mobileMenu = document.getElementById('mobile-menu');
    
//     if (mobileMenuButton && mobileMenu) {
//         mobileMenuButton.addEventListener('click', () => {
//             mobileMenu.classList.toggle('hidden');
//         });

//         // Close mobile menu when clicking outside
//         document.addEventListener('click', (e) => {
//             if (!mobileMenuButton.contains(e.target) && !mobileMenu.contains(e.target)) {
//                 mobileMenu.classList.add('hidden');
//             }
//         });
//     }
// }
// =============================================================================
// para el efecto de las estrellas y el fondo en donde la magia sucede
// =============================================================================

// Efectos visuales avanzados UX/UI
document.addEventListener('DOMContentLoaded', function() {

    // 0. Delegación de handlers inline eliminados (CSP: sin 'unsafe-inline')

    // Botones con data-href → navegación
    document.addEventListener('click', function(e) {
        const btn = e.target.closest('[data-href]');
        if (btn) {
            window.location.href = btn.getAttribute('data-href');
        }
    });

    // Imágenes con data-fallback → onerror vía JS
    document.querySelectorAll('img[data-fallback]').forEach(function(img) {
        img.addEventListener('error', function() {
            var fallback = this.getAttribute('data-fallback');
            if (fallback && this.src !== fallback) {
                this.src = fallback;
            }
        });
    });

    // 1. Animaciones de scroll optimizadas
    const observerOptions = {
        threshold: 0.15, // Aumentado para activar menos elementos
        rootMargin: '0px 0px -30px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Dejar de observar el elemento una vez que es visible (optimización)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observar elementos con un delay para no bloquear el hilo principal
    setTimeout(() => {
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });
    }, 100);
    
    // 3. Efecto parallax optimizado con throttling
    let ticking = false;
    let lastScrollY = 0;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        
        // Solo actualizar si el scroll cambió significativamente (throttling manual)
        if (Math.abs(scrolled - lastScrollY) < 5) {
            ticking = false;
            return;
        }
        
        lastScrollY = scrolled;
        const parallaxElements = document.querySelectorAll('.parallax-element');
        
        if (parallaxElements.length > 0) {
            parallaxElements.forEach(element => {
                const rate = scrolled * -0.05; // Reducido aún más para menos cálculos
                element.style.transform = `translate3d(0, ${rate}px, 0)`; // Uso de translate3d para aceleración por hardware
            });
        }
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    // 5. Efecto de typewriter para textos especiales
    function typewriterEffect(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    // Efecto parallax con throttling mejorado
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) return;
        
        scrollTimeout = setTimeout(() => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
            scrollTimeout = null;
        }, 16); // ~60fps
    }, { passive: true });
    
    // Optimización de memoria - limpiar observers antes de salir
    window.addEventListener('beforeunload', () => {
        document.querySelectorAll('.animate-on-scroll').forEach(element => {
            if (observer) observer.unobserve(element);
        });
    });
    
    // 7. Efecto de ondas al hacer clic
    function createRippleEffect(e) {
        const button = e.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.08);
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            animation: ripple 1s ease-out;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    // Añadir efecto de ondas a todos los botones
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', createRippleEffect);
    });

    // stars now implemented via CSS pseudo-elements for performance
    
});

// Estilo CSS para el efecto ripple
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        from {
            transform: scale(0);
            opacity: 1;
        }
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// =============================================================================
// CAROUSEL FUNCTIONALITY
// =============================================================================
// class SimpleCarousel {
//     constructor() {
//         this.currentSlide = 0;
//         this.totalSlides = document.querySelectorAll('#carousel-container > div').length;
//         this.container = document.getElementById('carousel-container');
//         this.prevBtn = document.getElementById('prevBtn');
//         this.nextBtn = document.getElementById('nextBtn');
        
//         if (this.container && this.prevBtn && this.nextBtn && this.totalSlides > 0) {
//             this.init();
//         }
//     }
    
//     init() {
//         // Event listeners para los botones
//         this.prevBtn.addEventListener('click', () => this.previousSlide());
//         this.nextBtn.addEventListener('click', () => this.nextSlide());
//     }
    
//     updateCarousel() {
//         const translateX = -this.currentSlide * 100;
//         this.container.style.transform = `translateX(${translateX}%)`;
//     }
    
//     nextSlide() {
//         this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
//         this.updateCarousel();
//     }
    
//     previousSlide() {
//         this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
//         this.updateCarousel();
//     }
// }

// =============================================================================
// RESERVATION MODAL FUNCTIONALITY
// =============================================================================
// function initReservationModal() {
//     // Crear el modal HTML dinámicamente
//     const modalHTML = `
//     <div id="reservaModal" class="fixed inset-0 bg-black bg-opacity-50 hidden items-center justify-center z-50">
//         <div class="bg-white rounded-2xl shadow-2xl max-w-sm w-full mx-4 overflow-hidden">
            
//             <!-- Header del Modal -->
//             <div class="bg-gradient-to-r from-primary-500 to-violet-500 px-6 py-4 flex items-center justify-between">
//                 <h2 class="text-white text-xl font-bold">Reservar</h2>
//                 <button id="closeModal" class="text-white hover:text-gray-200 transition-colors">
//                     <i class="fas fa-times text-xl"></i>
//                 </button>
//             </div>

//             <!-- Contenido del Modal -->
//             <div class="p-6">
                
//                 <!-- Selección de Fecha -->
//                 <div class="mb-6">
//                     <h3 class="text-gray-800 font-semibold mb-4">Selecciona la fecha</h3>
                    
//                     <!-- Navegación del Calendario -->
//                     <div class="flex items-center justify-between mb-4">
//                         <button id="prevMonth" class="p-2 hover:bg-gray-100 rounded-lg transition-colors">
//                             <i class="fas fa-chevron-left text-gray-600"></i>
//                         </button>
//                         <h4 id="currentMonth" class="font-semibold text-gray-800">Jul 2024</h4>
//                         <button id="nextMonth" class="p-2 hover:bg-gray-100 rounded-lg transition-colors">
//                             <i class="fas fa-chevron-right text-gray-600"></i>
//                         </button>
//                     </div>

//                     <!-- Días de la Semana -->
//                     <div class="grid grid-cols-7 gap-1 mb-2">
//                         <div class="text-center text-sm font-medium text-gray-500 py-2">S</div>
//                         <div class="text-center text-sm font-medium text-gray-500 py-2">M</div>
//                         <div class="text-center text-sm font-medium text-gray-500 py-2">T</div>
//                         <div class="text-center text-sm font-medium text-gray-500 py-2">W</div>
//                         <div class="text-center text-sm font-medium text-gray-500 py-2">T</div>
//                         <div class="text-center text-sm font-medium text-gray-500 py-2">F</div>
//                         <div class="text-center text-sm font-medium text-gray-500 py-2">S</div>
//                     </div>

//                     <!-- Calendario -->
//                     <div class="grid grid-cols-7 gap-1" id="calendar">
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">1</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">2</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">3</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">4</button>
//                         <button class="calendar-day selected bg-primary-500 text-white p-2 text-sm rounded-lg">5</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">6</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">7</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">8</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">9</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">10</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">11</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">12</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">13</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">14</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">15</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">16</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">17</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">18</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">19</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">20</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">21</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">22</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">23</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">24</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">25</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">26</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">27</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">28</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">29</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">30</button>
//                         <button class="calendar-day p-2 text-sm text-gray-800 hover:bg-primary-100 rounded-lg transition-colors">31</button>
//                     </div>
//                 </div>

//                 <!-- Selección de Hora -->
//                 <div class="mb-6">
//                     <h3 class="text-gray-800 font-semibold mb-4">Selecciona la hora</h3>
                    
//                     <div class="space-y-3">
//                         <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors cursor-pointer time-slot" data-time="10:00">
//                             <div class="text-gray-600 font-medium">10:00 AM</div>
//                             <div class="text-gray-500 text-sm">Juan</div>
//                         </div>

//                         <div class="flex items-center justify-between p-3 border-2 border-primary-500 bg-primary-50 rounded-lg cursor-pointer time-slot selected" data-time="11:00">
//                             <div class="text-primary-800 font-medium">11:00 AM</div>
//                             <div class="text-primary-600 text-sm font-medium">Sofia</div>
//                         </div>

//                         <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors cursor-pointer time-slot" data-time="12:00">
//                             <div class="text-gray-600 font-medium">12:00 PM</div>
//                             <div class="text-gray-500 text-sm">Maria</div>
//                         </div>
//                     </div>
//                 </div>

//                 <!-- Botón de Confirmación -->
//                 <button id="confirmarReserva" class="w-full bg-gradient-to-r from-primary-500 to-violet-500 hover:from-primary-600 hover:to-violet-600 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl">
//                     <i class="fas fa-check-circle mr-2"></i>
//                     Confirmar reserva
//                 </button>
//             </div>
//         </div>
//     </div>
//     `;

//     // Agregar el modal al body
//     document.body.insertAdjacentHTML('beforeend', modalHTML);

//     // Configurar event listeners
//     const modal = document.getElementById('reservaModal');
//     const closeBtn = document.getElementById('closeModal');
//     const confirmarBtn = document.getElementById('confirmarReserva');

//     // Función para abrir modal
//     window.openReservaModal = function() {
//         modal.classList.remove('hidden');
//         modal.classList.add('flex');
//         document.body.style.overflow = 'hidden';
//     };

//     // Función para cerrar modal
//     function closeModal() {
//         modal.classList.add('hidden');
//         modal.classList.remove('flex');
//         document.body.style.overflow = 'auto';
//     }

//     closeBtn.addEventListener('click', closeModal);

//     // Cerrar al hacer clic fuera del modal
//     modal.addEventListener('click', function(e) {
//         if (e.target === modal) {
//             closeModal();
//         }
//     });

//     // Selección de días del calendario
//     const calendarDays = document.querySelectorAll('.calendar-day');
//     calendarDays.forEach(day => {
//         day.addEventListener('click', function() {
//             calendarDays.forEach(d => {
//                 d.classList.remove('selected', 'bg-primary-500', 'text-white');
//                 d.classList.add('hover:bg-primary-100');
//             });
            
//             this.classList.add('selected', 'bg-primary-500', 'text-white');
//             this.classList.remove('hover:bg-primary-100');
//         });
//     });

//     // Selección de horarios
//     const timeSlots = document.querySelectorAll('.time-slot');
//     timeSlots.forEach(slot => {
//         slot.addEventListener('click', function() {
//             timeSlots.forEach(s => {
//                 s.classList.remove('selected', 'border-primary-500', 'bg-primary-50');
//                 s.classList.add('border-gray-200');
//                 s.querySelector('div:first-child').classList.remove('text-primary-800');
//                 s.querySelector('div:first-child').classList.add('text-gray-600');
//                 const specialist = s.querySelector('div:last-child');
//                 specialist.classList.remove('text-primary-600', 'font-medium');
//                 specialist.classList.add('text-gray-500');
//             });
            
//             this.classList.add('selected', 'border-primary-500', 'bg-primary-50');
//             this.classList.remove('border-gray-200');
//             this.querySelector('div:first-child').classList.add('text-primary-800');
//             this.querySelector('div:first-child').classList.remove('text-gray-600');
//             const specialist = this.querySelector('div:last-child');
//             specialist.classList.add('text-primary-600', 'font-medium');
//             specialist.classList.remove('text-gray-500');
//         });
//     });

//     // Confirmar reserva
//     confirmarBtn.addEventListener('click', function() {
//         const selectedDay = document.querySelector('.calendar-day.selected');
//         const selectedTime = document.querySelector('.time-slot.selected');
        
//         if (selectedDay && selectedTime) {
//             const day = selectedDay.textContent;
//             const time = selectedTime.dataset.time;
//             const specialist = selectedTime.querySelector('div:last-child').textContent;
            
//             alert(`¡Reserva confirmada! ✨\n\nFecha: ${day} Jul 2024\nHora: ${time}\nEspecialista: ${specialist}\n\nTe contactaremos pronto para confirmar los detalles.`);
//             closeModal();
//         } else {
//             alert('Por favor selecciona una fecha y hora');
//         }
//     });

//     // Agregar event listeners a todos los botones de reserva
//     const reservaButtons = document.querySelectorAll('[data-action="reservar"]');
//     reservaButtons.forEach(button => {
//         button.addEventListener('click', function(e) {
//             e.preventDefault();
//             window.openReservaModal();
//         });
//     });
// }

// ============================================================================
// CONTACT FORM FUNCTIONALITY
// ==========================================================================
// function initContactForm() {
//     const contactForm = document.getElementById('contactForm');
//     const messageContainer = document.getElementById('messageContainer');
    
//     if (!contactForm || !messageContainer) {
//         return; // Si no existen los elementos, no hacer nada
//     }

//     contactForm.addEventListener('submit', function(e) {
//         e.preventDefault(); // Evita el envío normal del formulario
        
//         const form = this;
//         const messageTitle = document.getElementById('messageTitle');
//         const messageText = document.getElementById('messageText');
//         const messageIcon = document.getElementById('messageIcon');
//         const successIcon = document.getElementById('successIcon');
//         const errorIcon = document.getElementById('errorIcon');
//         const sentData = document.getElementById('sentData');
//         const submitButton = form.querySelector('button[type="submit"]');
        
//         // Obtener los datos del formulario
//         const formData = new FormData(form);
//         const nombre = formData.get('entry.232402524');
//         const email = formData.get('entry.1697003648');
//         const mensaje = formData.get('entry.2140827887');
        
//         // Deshabilitar el botón de envío
//         submitButton.disabled = true;
//         submitButton.textContent = 'Enviando...';
        
//         // Enviar el formulario usando fetch
//         fetch(form.action, {
//             method: 'POST',
//             body: formData,
//             mode: 'no-cors' // Necesario para Google Forms
//         })
//         .then(() => {
//             // Configurar mensaje de éxito - Usando colores purple/violet coherentes
//             messageContainer.className = 'w-80 max-w-md mx-auto';
//             messageContainer.firstElementChild.className = 'p-6 rounded-xl border backdrop-blur-sm shadow-lg bg-purple-600/10 border-purple-500/30';
//             messageIcon.className = 'w-12 h-12 rounded-full flex items-center justify-center mr-3 bg-gradient-to-r from-purple-500 to-violet-600';
//             messageTitle.className = 'text-lg font-semibold text-purple-200';
//             messageTitle.textContent = '¡Mensaje Enviado!';
//             messageText.className = 'text-center mb-4 text-purple-200';
//             messageText.textContent = 'Tu consulta ha sido enviada exitosamente. Te contactaremos pronto a través del correo proporcionado.';
            
//             // Mostrar iconos apropiados
//             successIcon.classList.remove('hidden');
//             successIcon.className = 'w-6 h-6 text-white';
//             errorIcon.classList.add('hidden');
            
//             // Mostrar datos enviados
//             document.getElementById('sentName').textContent = nombre;
//             document.getElementById('sentEmail').textContent = email;
//             document.getElementById('sentMessage').textContent = mensaje.length > 100 ? mensaje.substring(0, 100) + '...' : mensaje;
//             sentData.classList.remove('hidden');
//             sentData.className = 'border-purple-500/20';
            
//             // Estilo del botón cerrar - colores purple coherentes
//             document.getElementById('closeMessage').className = 'mt-4 w-full py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 opacity-75 hover:opacity-100 bg-purple-600/20 text-purple-200 border border-purple-500/30 hover:bg-purple-600/30';
            
//             messageContainer.classList.remove('hidden');
            
//             // Ocultar el formulario con animación
//             contactForm.style.opacity = '0';
//             contactForm.style.transform = 'translateY(-20px)';
//             setTimeout(() => {
//                 contactForm.classList.add('hidden');
//             }, 300);
            
//             // Limpiar el formulario
//             form.reset();
//         })
//         .catch(() => {
//             // Configurar mensaje de error - Mejorando contraste
//             messageContainer.className = 'w-80 max-w-md mx-auto';
//             messageContainer.firstElementChild.className = 'p-6 rounded-xl border backdrop-blur-sm shadow-lg bg-red-600/15 border-red-500/40';
//             messageIcon.className = 'w-12 h-12 rounded-full flex items-center justify-center mr-3 bg-red-500';
//             messageTitle.className = 'text-lg font-semibold text-red-300';
//             messageTitle.textContent = 'Error al Enviar';
//             messageText.className = 'text-center mb-4 text-red-300';
//             messageText.textContent = 'Hubo un problema al enviar tu mensaje. Por favor, verifica tu conexión e intenta nuevamente.';
            
//             // Mostrar iconos apropiados
//             errorIcon.classList.remove('hidden');
//             errorIcon.className = 'w-6 h-6 text-white';
//             successIcon.classList.add('hidden');
            
//             // Ocultar datos enviados en caso de error
//             sentData.classList.add('hidden');
            
//             // Estilo del botón cerrar - error
//             document.getElementById('closeMessage').className = 'mt-4 w-full py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 opacity-75 hover:opacity-100 bg-red-600/20 text-red-300 border border-red-500/40 hover:bg-red-600/30';
            
//             messageContainer.classList.remove('hidden');
            
//             // Ocultar el formulario con animación (también en caso de error)
//             contactForm.style.opacity = '0';
//             contactForm.style.transform = 'translateY(-20px)';
//             setTimeout(() => {
//                 contactForm.classList.add('hidden');
//             }, 300);
//         })
//         .finally(() => {
//             // Rehabilitar el botón de envío
//             submitButton.disabled = false;
//             submitButton.textContent = 'Enviar Mensaje';
//         });
//     });
    
//     // Manejo del botón cerrar mensaje
//     const closeMessage = document.getElementById('closeMessage');
//     if (closeMessage) {
//         closeMessage.addEventListener('click', function() {
//             // Ocultar mensaje
//             messageContainer.classList.add('hidden');
            
//             // Mostrar formulario nuevamente con animación
//             contactForm.classList.remove('hidden');
//             setTimeout(() => {
//                 contactForm.style.opacity = '1';
//                 contactForm.style.transform = 'translateY(0)';
//             }, 50);
//         });
//     }
    
//     // Auto-ocultar mensaje después de 10 segundos
//     function autoHideMessage() {
//         setTimeout(() => {
//             if (!messageContainer.classList.contains('hidden')) {
//                 // Ocultar mensaje
//                 messageContainer.classList.add('hidden');
                
//                 // Mostrar formulario nuevamente con animación
//                 contactForm.classList.remove('hidden');
//                 setTimeout(() => {
//                     contactForm.style.opacity = '1';
//                     contactForm.style.transform = 'translateY(0)';
//                 }, 50);
//             }
//         }, 10000);
//     }
    
//     // Activar auto-ocultar cuando se muestre un mensaje
//     const observar = new MutationObserver((mutations) => {
//         mutations.forEach((mutation) => {
//             if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
//                 if (!messageContainer.classList.contains('hidden')) {
//                     autoHideMessage();
//                 }
//             }
//         });
//     });
    
//     observar.observe(messageContainer, {
//         attributes: true,
//         attributeFilter: ['class']
//     });
// }

// =============================================================================
// INITIALIZATION
// =============================================================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize mobile navbar
    // initMobileNavbar();
    
    // Initialize carousel (only if elements exist)
    // const carouselContainer = document.getElementById('carousel-container');
    // if (carouselContainer) {
    //     new SimpleCarousel();
    // }
    
    // Initialize reservation modal
    // initReservationModal();
    
    // Initialize contact form
    // initContactForm();

    // Initialize generic modals (centralized modal handling)
    if (typeof initModals === 'function') initModals();
    
    // Header UX: scrollspy + shrink-on-scroll
    try {
        initHeaderUX();
    } catch (e) {
        console.warn('Header UX init warning:', e);
    }

    // Daily posts: list + admin form
    try {
        initDailyPosts();
    } catch (e) {
        console.warn('Daily posts init warning:', e);
    }

    // Chat widget flotante (home, desktop)
    try {
        initChatWidget();
    } catch (e) {
        console.warn('Chat widget init warning:', e);
    }

    console.log('🌟 AstraLumina JavaScript initialized successfully!');
});

// =============================================================================
// GENERIC MODAL HANDLER
// =============================================================================
function initModals() {
    // Openers: elements with data-modal-open="modalId"
    document.querySelectorAll('[data-modal-open]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modalId = btn.getAttribute('data-modal-open');
            const modal = document.getElementById(modalId);
            if (modal) {
                // show
                modal.classList.remove('hidden');
                modal.classList.add('flex');
                // animate overlay and dialog
                modal.classList.add('overlay-show');
                const dialog = modal.querySelector('.modal-dialog');
                if (dialog) {
                    dialog.classList.remove('modal-hide');
                    dialog.classList.add('modal-show');
                }
                // lock body scroll when first modal opens
                if (document.querySelectorAll('.site-modal:not(.hidden)').length === 0) {
                    document.body.style.overflow = 'hidden';
                }

                // Manage focus: focus first autofocus element, or modal container
                const auto = modal.querySelector('[data-autofocus]') || modal.querySelector('button, a, [tabindex], input, textarea');
                if (auto) auto.focus();
                else modal.focus();
                // Setup basic focus trap by remembering first and last tabbables
                const tabbables = Array.from(modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'));
                if (tabbables.length) {
                    modal._firstTabbable = tabbables[0];
                    modal._lastTabbable = tabbables[tabbables.length - 1];
                }
            }
        });
    });

    // Closers: elements with data-modal-close attribute
    document.querySelectorAll('[data-modal-close]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // find nearest modal ancestor
            const modal = btn.closest('.site-modal');
            if (modal) {
                const dialog = modal.querySelector('.modal-dialog');
                // remove overlay after dialog hide completes
                const finishHide = () => {
                    modal.classList.remove('overlay-show');
                    modal.classList.add('hidden');
                    modal.classList.remove('flex');
                };
                if (dialog) {
                    dialog.classList.remove('modal-show');
                    dialog.classList.add('modal-hide');
                    dialog.addEventListener('animationend', function handler() {
                        dialog.removeEventListener('animationend', handler);
                        finishHide();
                    });
                } else {
                    finishHide();
                }
                // restore body scroll only if no other visible modals
                if (document.querySelectorAll('.site-modal:not(.hidden)').length === 0) {
                    document.body.style.overflow = 'auto';
                }
                // restore focus to the element that opened the modal if available
                const openerId = modal.getAttribute('data-opened-by');
                if (openerId) {
                    const opener = document.getElementById(openerId) || document.querySelector('[data-modal-open="' + openerId + '"]');
                    if (opener) opener.focus();
                }
                // cleanup stored tabbables
                delete modal._firstTabbable;
                delete modal._lastTabbable;
            }
        });
    });

    // Click outside to close
    document.querySelectorAll('.site-modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                const dialog = modal.querySelector('.modal-dialog');
                if (dialog) {
                    dialog.classList.remove('modal-show');
                    dialog.classList.add('modal-hide');
                    dialog.addEventListener('animationend', function handler() {
                        dialog.removeEventListener('animationend', handler);
                        modal.classList.remove('overlay-show');
                        modal.classList.add('hidden');
                        modal.classList.remove('flex');
                    });
                } else {
                    modal.classList.remove('overlay-show');
                    modal.classList.add('hidden');
                    modal.classList.remove('flex');
                }
                if (document.querySelectorAll('.site-modal:not(.hidden)').length === 0) {
                    document.body.style.overflow = 'auto';
                }
                delete modal._firstTabbable;
                delete modal._lastTabbable;
            }
        });
    });

    // Escape key closes any open modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.site-modal:not(.hidden)').forEach(modal => {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            });
            document.body.style.overflow = 'auto';
        }
    });

    // Basic focus trap: keep tabbing inside open modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            const openModal = document.querySelector('.site-modal:not(.hidden)');
            if (!openModal) return;
            const first = openModal._firstTabbable;
            const last = openModal._lastTabbable;
            if (!first || !last) return;
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });
}

// =============================================================================
// HEADER UX: ScrollSpy + Shrink on Scroll
// =============================================================================
function initHeaderUX() {
    const header = document.querySelector('.site-header');
    const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
    const targetIds = [...new Set(navLinks.map(l => l.getAttribute('data-target')).filter(Boolean))];
    const targets = targetIds.map(id => document.getElementById(id)).filter(Boolean);

    // Seguridad: si no hay header o targets, salir sin fallar
    if (!header || targets.length === 0) return;

    // Shrink al hacer scroll
    const shrinkThreshold = 10;
    const onScroll = () => {
        if (window.scrollY > shrinkThreshold) header.classList.add('shrink');
        else header.classList.remove('shrink');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const applyActiveState = (targetId) => {
        navLinks.forEach(l => {
            l.classList.remove('active');
            l.removeAttribute('aria-current');
        });

        navLinks
            .filter(l => l.getAttribute('data-target') === targetId)
            .forEach(l => {
                l.classList.add('active');
                l.setAttribute('aria-current', 'page');
            });
    };

    // ScrollSpy con IntersectionObserver
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const id = entry.target.id;
            if (!id) return;
            if (entry.isIntersecting) applyActiveState(id);
        });
    }, { rootMargin: '-50% 0px -40% 0px', threshold: 0.01 });

    targets.forEach(section => observer.observe(section));

    // Click suave a secciones (mejor enfoque que cambiar comportamiento global)
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const id = link.getAttribute('data-target');
            const el = document.getElementById(id);
            if (!el) return;
            e.preventDefault();
            applyActiveState(id);
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // Cerrar posibles menus moviles si existieran en otra vista
        });
    });
}

// =============================================================================
// DIARIO SECTION (JSON by date)
// =============================================================================
function initDailyPosts() {
    const diarioRoot = document.querySelector('[data-diario-root]');
    if (!diarioRoot) return;

    const primarySourceUrl = diarioRoot.getAttribute('data-source') || './diario/posts.json';
    const fallbackSourceValue = diarioRoot.getAttribute('data-fallback-source') || '';
    const mode = (diarioRoot.getAttribute('data-diario-mode') || 'home').toLowerCase();
    const statusEl = document.getElementById('diario-status');
    const todayEl = document.getElementById('diario-hoy');
    const latestEl = document.getElementById('diario-ultima');
    const archiveEl = document.getElementById('diario-archivo');
    const refreshBtn = document.getElementById('diario-refresh');

    if (mode === 'home' && !todayEl) return;
    if (mode === 'archivo' && !latestEl && !archiveEl) return;

    const setStatus = (message, isError = false) => {
        if (!statusEl) return;
        statusEl.textContent = message;
        statusEl.classList.remove('text-magenta-200', 'text-red-300');
        statusEl.classList.add(isError ? 'text-red-300' : 'text-magenta-200');
    };

    const parseSourceList = (value) => {
        return String(value || '')
            .split(/[,\n;]/)
            .map(part => part.trim())
            .filter(Boolean);
    };

    const sourceUrls = (() => {
        const urls = [];
        const pushUnique = (url) => {
            const clean = String(url || '').trim();
            if (!clean || urls.includes(clean)) return;
            urls.push(clean);
        };

        pushUnique(primarySourceUrl);
        parseSourceList(fallbackSourceValue).forEach(pushUnique);

        // Fallbacks defensivos para no dejar la home sin "ultima publicacion".
        pushUnique('./api/publicaciones.php?limit=30');
        pushUnique('./api/data/publicaciones.json');

        return urls;
    })();

    const normalizeDate = (value) => {
        const raw = String(value || '').trim();
        if (!raw) return '';

        if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;

        const slash = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
        if (slash) {
            const dd = slash[1].padStart(2, '0');
            const mm = slash[2].padStart(2, '0');
            const yyyy = slash[3];
            return `${yyyy}-${mm}-${dd}`;
        }

        const d = new Date(raw);
        if (Number.isNaN(d.getTime())) return '';
        const local = new Date(d.getTime() - (d.getTimezoneOffset() * 60000));
        return local.toISOString().slice(0, 10);
    };

    const formatDate = (value) => {
        const d = new Date(`${value}T00:00:00`);
        if (Number.isNaN(d.getTime())) return value;
        return d.toLocaleDateString('es-AR', {
            weekday: 'long',
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });
    };

    const normalizeTags = (tags) => {
        if (Array.isArray(tags)) {
            return tags
                .map(t => String(t || '').trim())
                .filter(Boolean);
        }

        const raw = String(tags || '').trim();
        if (!raw) return [];

        const parts = (raw.includes('#') && !/[|,]/.test(raw))
            ? raw.split(/\s+/)
            : raw.split(/[|,]/);

        return parts
            .map(t => t.trim())
            .filter(Boolean);
    };

    const pickFirstText = (source, keys) => {
        if (!source || typeof source !== 'object' || !Array.isArray(keys)) return '';
        for (let i = 0; i < keys.length; i++) {
            const key = keys[i];
            if (!key || !Object.prototype.hasOwnProperty.call(source, key)) continue;
            const value = String(source[key] || '').trim();
            if (value) return value;
        }
        return '';
    };

    const resolvePostUrl = (entry) => {
        const directUrl = String(entry.url || '').trim();
        if (directUrl) return directUrl;

        const slug = String(entry.slug || '').trim();
        if (slug) {
            return `./diario/${encodeURIComponent(slug)}.html`;
        }

        const date = normalizeDate(entry.date || entry.publishedDate);
        if (!date) return '';
        const inPags = window.location.pathname.includes('/pags/');
        const detailBase = inPags ? './publicacion.html' : './pags/publicacion.html';
        return `${detailBase}?date=${encodeURIComponent(date)}`;
    };

    const resolveImageSrc = (value) => {
        const raw = String(value || '').trim();
        if (!raw) return '';
        if (/^(https?:|data:|blob:|\/)/i.test(raw)) return raw;
        const inPags = window.location.pathname.includes('/pags/');
        if (raw.startsWith('./')) return inPags ? `../${raw.slice(2)}` : raw;
        if (raw.startsWith('images/')) return inPags ? `../${raw}` : `./${raw}`;
        return raw;
    };

    const normalizeEntry = (entry) => {
        if (!entry || typeof entry !== 'object') return null;

        const date = normalizeDate(pickFirstText(entry, ['date', 'publishedDate', 'fecha', 'Fecha']));
        const title = pickFirstText(entry, ['title', 'titulo', 'Titulo']);
        const theme = pickFirstText(entry, ['theme', 'tema', 'Tema', 'baseText', 'textoBase']);
        const content = pickFirstText(entry, ['content', 'excerpt', 'summary', 'description', 'baseText', 'theme', 'tema']);

        if (!date || !title) return null;

        return {
            date,
            title,
            content,
            theme,
            excerpt: pickFirstText(entry, ['excerpt', 'summary', 'description']),
            cta_text: pickFirstText(entry, ['cta_text', 'ctaText']),
            cta_url: pickFirstText(entry, ['cta_url', 'ctaUrl', 'url']),
            tags: normalizeTags(entry.tags || entry.hashtags),
            image: resolveImageSrc(
                pickFirstText(entry, ['image', 'imagen', 'thumb', 'firstImage']) ||
                String(Array.isArray(entry.images) ? entry.images[0] : '').trim()
            ),
            url: resolvePostUrl(entry)
        };
    };

    const renderTags = (tags) => {
        if (!tags || tags.length === 0) return '';
        return `
            <div class="flex flex-wrap gap-2 mt-3">
                ${tags.map(tag => `<span class="px-2 py-1 rounded-full text-xs text-magenta-100 bg-magenta-500/20 border border-magenta-400/30">${escapeHtml(tag)}</span>`).join('')}
            </div>
        `;
    };

    const resolveUiUrl = (value) => {
        let url = String(value || '').trim();
        if (!url) return '';

        const inPags = window.location.pathname.includes('/pags/');
        if (inPags && url.startsWith('#')) {
            url = `../index.html${url}`;
        } else if (inPags && url.startsWith('pags/')) {
            url = `../${url}`;
        } else if (!inPags && url.startsWith('pags/')) {
            url = `./${url}`;
        }

        return url;
    };

    const isExternalUrl = (url) => {
        try {
            const parsed = new URL(url, window.location.href);
            return parsed.origin !== window.location.origin;
        } catch (error) {
            return /^https?:\/\//i.test(url);
        }
    };

    const truncateText = (value, maxLen = 190) => {
        const raw = String(value || '').replace(/\s+/g, ' ').trim();
        if (!raw) return '';
        if (raw.length <= maxLen) return raw;
        return `${raw.slice(0, maxLen - 3)}...`;
    };

    const renderCard = (post, isToday = false) => {
        const imageHtml = post.image
            ? `<img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.title)}" class="w-full h-44 object-cover rounded-xl border border-gray-700/50 mb-3" loading="lazy">`
            : '';

        const themeHtml = post.theme
            ? `<p class="text-xs uppercase tracking-wide text-magenta-200 mb-2">${escapeHtml(post.theme)}</p>`
            : '';
        const contentHtml = post.content
            ? `<p class="text-sm text-gray-300 leading-relaxed">${escapeHtml(post.content).replace(/\n/g, '<br>')}</p>`
            : '';

        let ctaHtml = '';
        let ctaText = post.cta_text;
        let ctaUrl = post.cta_url;
        if ((!ctaText || !ctaUrl) && post.url) {
            ctaText = 'Ver publicacion';
            ctaUrl = post.url;
        }

        ctaUrl = resolveUiUrl(ctaUrl);

        if (ctaText && ctaUrl) {
            const safeUrl = escapeHtml(ctaUrl);
            const isExternal = isExternalUrl(ctaUrl);
            const targetAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
            ctaHtml = `<a href="${safeUrl}"${targetAttrs} class="inline-flex items-center gap-2 mt-3 px-3 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-magenta-600 to-magenta-700 hover:from-magenta-700 hover:to-magenta-800 transition">${escapeHtml(ctaText)}</a>`;
        }

        return `
            <article class="rounded-xl border ${isToday ? 'border-magenta-400/50 bg-gray-900/70' : 'border-gray-700 bg-gray-900/50'} p-4">
                <p class="text-xs uppercase tracking-wide ${isToday ? 'text-magenta-200' : 'text-magenta-300'} mb-2">${escapeHtml(formatDate(post.date))}</p>
                ${imageHtml}
                <h4 class="text-lg font-semibold text-white mb-2">${escapeHtml(post.title)}</h4>
                ${themeHtml}
                ${contentHtml}
                ${renderTags(post.tags)}
                ${ctaHtml}
            </article>
        `;
    };

    const renderListItem = (post) => {
        const href = resolveUiUrl(post.url || post.cta_url || '');
        const targetAttrs = href && isExternalUrl(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
        const previewWrapOpen = href ? `<a href="${escapeHtml(href)}"${targetAttrs} class="block w-full h-full">` : '';
        const previewWrapClose = href ? '</a>' : '';

        const imageHtml = post.image
            ? `<img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.title)}" class="w-full h-full object-cover" loading="lazy">`
            : '<div class="w-full h-full bg-gray-800/80 flex items-center justify-center text-magenta-300"><i class="fas fa-image"></i></div>';

        const titleHtml = href
            ? `<a href="${escapeHtml(href)}"${targetAttrs} class="text-base sm:text-lg font-semibold text-white hover:text-magenta-100 transition leading-tight">${escapeHtml(post.title)}</a>`
            : `<h4 class="text-base sm:text-lg font-semibold text-white leading-tight">${escapeHtml(post.title)}</h4>`;

        const labelText = post.theme || (post.tags && post.tags[0] ? post.tags[0] : '');
        const labelHtml = labelText
            ? `<span class="px-2 py-0.5 rounded-full text-[11px] sm:text-xs text-magenta-100 bg-magenta-500/20 border border-magenta-400/30">${escapeHtml(labelText)}</span>`
            : '';

        const excerpt = truncateText(post.excerpt || post.content, 210);
        const excerptHtml = excerpt
            ? `<p class="text-xs sm:text-sm text-gray-300 mt-1.5 leading-relaxed">${escapeHtml(excerpt)}</p>`
            : '';

        return `
            <article class="rounded-xl border border-gray-700 bg-gray-900/55 p-3 sm:p-4">
                <div class="flex items-start gap-3 sm:gap-4">
                    <div class="w-24 sm:w-28 h-16 sm:h-20 shrink-0 rounded-lg overflow-hidden border border-gray-700/70 bg-gray-800/50">
                        ${previewWrapOpen}
                            ${imageHtml}
                        ${previewWrapClose}
                    </div>
                    <div class="min-w-0 flex-1">
                        <div class="flex flex-wrap items-center gap-2 mb-1">
                            <span class="text-[11px] sm:text-xs text-magenta-200">${escapeHtml(post.date)}</span>
                            ${labelHtml}
                        </div>
                        ${titleHtml}
                        ${excerptHtml}
                    </div>
                </div>
            </article>
        `;
    };

    const renderHome = (rows) => {
        if (!Array.isArray(rows) || rows.length === 0) {
            todayEl.innerHTML = `
                <article class="rounded-xl border border-gray-700 bg-gray-900/50 p-4">
                    <h4 class="text-white font-semibold mb-1">Sin registros en el diario</h4>
                    <p class="text-sm text-gray-300">Carga publicaciones en diario/posts.json para comenzar.</p>
                </article>
            `;
            return;
        }

        const latestPost = rows[0];
        todayEl.innerHTML = renderCard(latestPost, true);
    };

    const renderArchive = (rows) => {
        if (!Array.isArray(rows) || rows.length === 0) {
            const emptyHtml = `
                <article class="rounded-xl border border-gray-700 bg-gray-900/50 p-4">
                    <h4 class="text-white font-semibold mb-1">Sin registros en el diario</h4>
                    <p class="text-sm text-gray-300">Carga publicaciones en el feed del diario para comenzar.</p>
                </article>
            `;
            if (latestEl) {
                latestEl.innerHTML = emptyHtml;
            }
            if (archiveEl) {
                archiveEl.innerHTML = latestEl ? '' : emptyHtml;
            }
            return;
        }

        const latest = rows[0];
        const archiveRows = latestEl ? rows.slice(1) : rows;

        if (latestEl) {
            latestEl.innerHTML = renderCard(latest, true);
        }

        if (!archiveEl) return;

        if (archiveRows.length === 0) {
            archiveEl.innerHTML = `
                <article class="md:col-span-2 rounded-xl border border-gray-700 bg-gray-900/50 p-4">
                    <h4 class="text-white font-semibold mb-1">No hay archivo anterior</h4>
                    <p class="text-sm text-gray-300">Cuando haya mas fechas, se listaran aqui automaticamente.</p>
                </article>
            `;
            return;
        }

        archiveEl.innerHTML = archiveRows.map(post => renderListItem(post)).join('');
    };

    const fetchRowsFrom = async (url) => {
        const response = await fetch(url, { cache: 'no-store' });
        if (!response.ok) throw new Error(`HTTP ${response.status} (${url})`);

        const data = await response.json();
        const rawRows = Array.isArray(data) ? data : (Array.isArray(data.posts) ? data.posts : []);
        return rawRows
            .map(normalizeEntry)
            .filter(Boolean)
            .sort((a, b) => b.date.localeCompare(a.date));
    };

    const applyRowsToView = (rows) => {
        if (mode === 'archivo') {
            renderArchive(rows);
        } else {
            renderHome(rows);
        }
    };

    const loadDiary = async () => {
        setStatus('Cargando diario...');

        let rows = [];
        let usedSourceUrl = '';
        let hadSuccessfulFetch = false;
        let fetchError = null;

        for (const url of sourceUrls) {
            try {
                const fetchedRows = await fetchRowsFrom(url);
                hadSuccessfulFetch = true;

                if (!usedSourceUrl) {
                    usedSourceUrl = url;
                    rows = fetchedRows;
                }

                if (fetchedRows.length > 0) {
                    rows = fetchedRows;
                    usedSourceUrl = url;
                    fetchError = null;
                    break;
                }
            } catch (sourceError) {
                fetchError = sourceError;
            }
        }

        if (!hadSuccessfulFetch && fetchError) {
            console.error('Diary load error:', fetchError);
            applyRowsToView([]);
            setStatus('No se pudo cargar el diario en este momento.', true);
            return;
        }

        if (!hadSuccessfulFetch) {
            applyRowsToView([]);
            setStatus('No hay fuentes de diario configuradas.', true);
            return;
        }

        try {
            applyRowsToView(rows);
            const suffix = usedSourceUrl && usedSourceUrl !== primarySourceUrl ? ` (fuente: ${usedSourceUrl})` : '';
            setStatus(`Actualizado a las ${new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })} | total: ${rows.length}${suffix}`);
        } catch (renderError) {
            console.error('Diary render error:', renderError);
            applyRowsToView([]);
            setStatus('No se pudo mostrar el diario en este momento.', true);
        }
    };

    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadDiary);
    }

    loadDiary();
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// =============================================================================
// CHAT WIDGET (asistente embebido en la home, solo desktop)
// =============================================================================
function initChatWidget() {
    const toggle = document.getElementById('chat-widget-toggle');
    const panel = document.getElementById('chat-widget-panel');
    if (!toggle || !panel) return;

    const iframe = panel.querySelector('iframe[data-src]');

    const openPanel = () => {
        // El iframe se carga recién en la primera apertura para no penalizar la carga inicial
        if (iframe && !iframe.src) {
            iframe.src = iframe.getAttribute('data-src');
        }
        panel.classList.add('is-open');
        panel.setAttribute('aria-hidden', 'false');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Cerrar el asistente de consultas');
    };

    const closePanel = () => {
        panel.classList.remove('is-open');
        panel.setAttribute('aria-hidden', 'true');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir el asistente de consultas');
    };

    toggle.addEventListener('click', () => {
        if (panel.classList.contains('is-open')) {
            closePanel();
        } else {
            openPanel();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && panel.classList.contains('is-open')) {
            closePanel();
            toggle.focus();
        }
    });
}

