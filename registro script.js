document.addEventListener('DOMContentLoaded', () => {
      const form = document.getElementById('registerForm');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();

          const fullname = document.getElementById('fullname').value.trim();
          const email = document.getElementById('email').value.trim();
          const password = document.getElementById('password').value;
          const confirmPassword = document.getElementById('confirmPassword').value;
          const specialty = document.getElementById('specialty').value;
          const bio = document.getElementById('bio').value.trim();
          const terms = document.getElementById('terms').checked;

          let isValid = true;

          // Validaciones básicas
          if (!fullname) {
            document.getElementById('err-fullname').textContent = 'Ingresa tu nombre.';
            isValid = false;
          } else {
            document.getElementById('err-fullname').textContent = '';
          }

          if (!emailRegex.test(email)) {
            document.getElementById('err-email').textContent = 'Ingresa un correo válido.';
            isValid = false;
          } else {
            document.getElementById('err-email').textContent = '';
          }

          if (password.length < 6) {
            document.getElementById('err-password').textContent = 'Mínimo 6 caracteres.';
            isValid = false;
          } else {
            document.getElementById('err-password').textContent = '';
          }

          if (password !== confirmPassword) {
            document.getElementById('err-confirmPassword').textContent = 'Las contraseñas no coinciden.';
            isValid = false;
          } else {
            document.getElementById('err-confirmPassword').textContent = '';
          }

          if (!terms) {
            document.getElementById('err-terms').textContent = 'Debes aceptar los términos.';
            isValid = false;
          } else {
            document.getElementById('err-terms').textContent = '';
          }

          if (isValid) {
            const username = fullname.toLowerCase().replace(/\s+/g, '_');
            const userData = {
              fullName: fullname,
              username: username,
              email: email,
              theme: 'oscuro',
              avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
              promoCategory: specialty || 'Comisiones Abiertas',
              promoLink: 'https://artstation.com/' + username,
              promoBio: bio || 'Artista registrado en Arte Galería. ¡Bienvenido a mi perfil!'
            };

            // Guardar en la lista de usuarios registrados
            const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
            registeredUsers.push(userData);
            localStorage.setItem('registered_users', JSON.stringify(registeredUsers));

            // Iniciar sesión inmediatamente
            localStorage.setItem('user_profile_data', JSON.stringify(userData));
            localStorage.setItem('usuarioActivo', 'true');

            // Redireccionar
            window.location.href = 'Iniciado.html';
          }
        });
      }
    });