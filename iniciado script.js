document.addEventListener('DOMContentLoaded', () => {
  // Verificación de sesión activa
  const usuarioActivo = localStorage.getItem('usuarioActivo');
  const storedData = localStorage.getItem('user_profile_data');

  if (usuarioActivo !== 'true' || !storedData) {
    // Si no ha iniciado sesión, redirigir al login
    window.location.href = 'Login.html';
    return;
  }

  // Carga de datos del perfil
  const userData = JSON.parse(storedData);

  // Elementos DOM
  const headerName = document.getElementById('headerName');
  const headerEmail = document.getElementById('headerEmail');
  const avatarImg = document.getElementById('avatarImg');
  const fullNameInput = document.getElementById('fullName');
  const usernameInput = document.getElementById('username');
  const emailInput = document.getElementById('email');
  const promoCategorySelect = document.getElementById('promoCategory');
  const promoLinkInput = document.getElementById('promoLink');
  const promoBioInput = document.getElementById('promoBio');

  // Rellenar la UI con datos cargados de la sesión
  if (headerName) headerName.textContent = userData.fullName || 'Artista';
  if (headerEmail) headerEmail.textContent = userData.email || '';
  if (avatarImg && userData.avatar) avatarImg.src = userData.avatar;
  if (fullNameInput) fullNameInput.value = userData.fullName || '';
  if (usernameInput) usernameInput.value = userData.username || '';
  if (emailInput) emailInput.value = userData.email || '';
  if (promoCategorySelect && userData.promoCategory) promoCategorySelect.value = userData.promoCategory;
  if (promoLinkInput && userData.promoLink) promoLinkInput.value = userData.promoLink;
  if (promoBioInput && userData.promoBio) promoBioInput.value = userData.promoBio;

  // Cambiar tema visual de la página
  if (userData.theme) {
    document.body.setAttribute('data-theme', userData.theme);
    const radioTheme = document.querySelector(`input[name="theme"][value="${userData.theme}"]`);
    if (radioTheme) radioTheme.checked = true;
  }

  // Manejo de cambio de tema
  const themeRadios = document.querySelectorAll('input[name="theme"]');
  themeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      const selectedTheme = e.target.value;
      document.body.setAttribute('data-theme', selectedTheme);
      userData.theme = selectedTheme;
      localStorage.setItem('user_profile_data', JSON.stringify(userData));
    });
  });

  // Guardar cambios en el formulario
  const accountForm = document.getElementById('accountForm');
  if (accountForm) {
    accountForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      userData.fullName = fullNameInput.value.trim();
      userData.username = usernameInput.value.trim();
      userData.email = emailInput.value.trim();
      userData.promoCategory = promoCategorySelect.value;
      userData.promoLink = promoLinkInput.value.trim();
      userData.promoBio = promoBioInput.value.trim();

      localStorage.setItem('user_profile_data', JSON.stringify(userData));

      if (headerName) headerName.textContent = userData.fullName;
      if (headerEmail) headerEmail.textContent = userData.email;

      const feedback = document.getElementById('formFeedback');
      if (feedback) {
        feedback.className = 'form-feedback success';
        feedback.textContent = '¡Cambios guardados correctamente!';
        setTimeout(() => { feedback.textContent = ''; }, 3000);
      }
    });
  }

  // Cerrar Sesión
  const logoutLink = document.getElementById('logoutLink');
  if (logoutLink) {
    logoutLink.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('usuarioActivo');
      localStorage.removeItem('user_profile_data');
      window.location.href = 'Login.html';
    });
  }
});