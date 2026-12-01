document.addEventListener('DOMContentLoaded', () => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            // Redireccionar si ya existe sesión activa
            const usuarioActivo = localStorage.getItem('usuarioActivo');
            if (usuarioActivo === 'true') {
                window.location.href = 'Iniciado.html';
                return;
            }

            // --- Control de Modales ---
            const forgotModal = document.getElementById('forgotModal');
            const openForgotBtn = document.getElementById('openForgotBtn');
            const closeForgotBtn = document.getElementById('closeForgotBtn');

            if (openForgotBtn && forgotModal) {
                openForgotBtn.addEventListener('click', () => forgotModal.classList.add('active'));
            }
            if (closeForgotBtn && forgotModal) {
                closeForgotBtn.addEventListener('click', () => forgotModal.classList.remove('active'));
            }

            if (forgotModal) {
                forgotModal.addEventListener('click', (e) => {
                    if (e.target === forgotModal) forgotModal.classList.remove('active');
                });
            }

            // --- Validaciones Login ---
            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');

            function validarLoginEmail() {
                const valor = emailInput.value.trim();
                const err = document.getElementById('emailError');
                if (valor === '') {
                    err.textContent = 'El correo electrónico no puede estar vacío.';
                    emailInput.classList.add('input-invalid');
                    return false;
                } else if (!emailRegex.test(valor)) {
                    err.textContent = 'Formato de correo inválido (ejemplo: usuario@correo.com).';
                    emailInput.classList.add('input-invalid');
                    return false;
                }
                err.textContent = '';
                emailInput.classList.remove('input-invalid');
                return true;
            }

            function validarLoginPassword() {
                const valor = passwordInput.value;
                const err = document.getElementById('passwordError');
                if (valor.trim() === '') {
                    err.textContent = 'La contraseña es obligatoria.';
                    passwordInput.classList.add('input-invalid');
                    return false;
                } else if (valor.length < 6) {
                    err.textContent = `Faltan ${6 - valor.length} caracteres (mínimo 6).`;
                    passwordInput.classList.add('input-invalid');
                    return false;
                }
                err.textContent = '';
                passwordInput.classList.remove('input-invalid');
                return true;
            }

            if (emailInput) emailInput.addEventListener('input', validarLoginEmail);
            if (passwordInput) passwordInput.addEventListener('input', validarLoginPassword);

            // Manejo del Login y Redirección directa a Iniciado.html
            const loginForm = document.getElementById('loginForm');
            if (loginForm) {
                loginForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    
                    if (validarLoginEmail() && validarLoginPassword()) {
                        const emailVal = emailInput.value.trim();
                        const defaultUsername = emailVal.split('@')[0] || 'artista_galeria';

                        // Buscar si existe perfil guardado previamente en registros
                        const existingUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
                        const userFound = existingUsers.find(u => u.email.toLowerCase() === emailVal.toLowerCase());

                        const userData = userFound ? {
                            fullName: userFound.fullName || userFound.fullname || defaultUsername,
                            username: defaultUsername,
                            email: userFound.email,
                            theme: 'oscuro',
                            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
                            promoCategory: 'Comisiones Abiertas',
                            promoLink: 'https://artstation.com',
                            promoBio: userFound.bio || 'Ilustrador digital enfocado en arte conceptual y diseño de personajes.'
                        } : {
                            fullName: defaultUsername,
                            username: defaultUsername,
                            email: emailVal,
                            theme: 'oscuro',
                            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
                            promoCategory: 'Comisiones Abiertas',
                            promoLink: 'https://artstation.com',
                            promoBio: 'Ilustrador digital enfocado en arte conceptual, retratos y diseño de personajes.'
                        };

                        // Guardar datos en LocalStorage y activar la sesión
                        localStorage.setItem('user_profile_data', JSON.stringify(userData));
                        localStorage.setItem('usuarioActivo', 'true');

                        // Redireccionar a Iniciado.html
                        window.location.href = 'Iniciado.html';
                    }
                });
            }

            // --- Validaciones Recuperar Contraseña ---
            const forgotEmailInput = document.getElementById('forgotEmail');
            function validarForgotEmail() {
                const valor = forgotEmailInput.value.trim();
                const err = document.getElementById('forgotEmailError');
                if (valor === '') {
                    err.textContent = 'El correo es obligatorio para recuperar tu cuenta.';
                    forgotEmailInput.classList.add('input-invalid');
                    return false;
                } else if (!emailRegex.test(valor)) {
                    err.textContent = 'Ingresa un correo válido.';
                    forgotEmailInput.classList.add('input-invalid');
                    return false;
                }
                err.textContent = '';
                forgotEmailInput.classList.remove('input-invalid');
                return true;
            }

            if (forgotEmailInput) forgotEmailInput.addEventListener('input', validarForgotEmail);

            const forgotForm = document.getElementById('forgotForm');
            if (forgotForm) {
                forgotForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    if (validarForgotEmail()) {
                        alert(`Se ha enviado un enlace de recuperación a: ${forgotEmailInput.value}`);
                        forgotModal.classList.remove('active');
                    }
                });
            }
        });