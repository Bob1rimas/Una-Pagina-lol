document.addEventListener('DOMContentLoaded', () => {



  // 1. COMPROBACIÓN DE SESIÓN GLOBAL
  function getUserSession() {
    // Busca cualquier sesión activa dejada por Login o Registro
    return JSON.parse(localStorage.getItem('art_user_session')) || 
           JSON.parse(localStorage.getItem('user_profile_data'));
  }

  function renderPage() {
    const session = getUserSession();

    if (session) {
      // SI HAY SESIÓN: Muestra el panel de control (Iniciado)
      if (loggedOutView) loggedOutView.style.display = 'none';
      if (loggedInView) loggedInView.style.display = 'block';

      if (fullNameInput) fullNameInput.value = session.fullName || 'Usuario Artista';
      if (usernameInput) usernameInput.value = session.username || 'artista';
      if (emailInput) emailInput.value = session.email || 'artista@ejemplo.com';

      if (headerName) headerName.textContent = session.fullName || 'Usuario Artista';
      if (headerEmail) headerEmail.textContent = session.email || 'artista@ejemplo.com';
      if (headerUsername) headerUsername.textContent = `@${session.username || 'artista'}`;

      if (session.avatar && avatarImg) avatarImg.src = session.avatar;
      applyTheme(session.theme || 'oscuro');
    } else {
      // NO HAY SESIÓN: Muestra la invitación a loguearse
      if (loggedOutView) loggedOutView.style.display = 'block';
      if (loggedInView) loggedInView.style.display = 'none';
      applyTheme('oscuro');
    }
  }

 

 

  // 4. GUARDAR CAMBIOS DE PERFIL
  if (accountForm) {
    accountForm.addEventListener('submit', (e) => {
      e.preventDefault();
      btnSubmit.disabled = true;
      btnSubmit.textContent = 'Guardando...';

      setTimeout(() => {
        const activeThemeCard = document.querySelector('.theme-card.active');
        const currentTheme = activeThemeCard ? activeThemeCard.dataset.theme : 'oscuro';

        const updatedData = {
          fullName: fullNameInput.value.trim(),
          username: usernameInput.value.trim(),
          email: emailInput.value.trim(),
          theme: currentTheme,
          avatar: avatarImg ? avatarImg.src : ''
        };

        // Guardamos en todas las llaves para que sea compatible con tus otros scripts
        localStorage.setItem('art_user_session', JSON.stringify(updatedData));
        localStorage.setItem('user_profile_data', JSON.stringify(updatedData));
        localStorage.setItem('usuarioActivo', 'true');

        if (headerName) headerName.textContent = updatedData.fullName;
        if (headerEmail) headerEmail.textContent = updatedData.email;
        if (headerUsername) headerUsername.textContent = `@${updatedData.username}`;

        btnSubmit.disabled = false;
        btnSubmit.textContent = 'Guardar cambios';

        if (feedback) {
          feedback.className = 'form-feedback success';
          feedback.textContent = '✓ ¡Cambios guardados con éxito!';
          setTimeout(() => { feedback.textContent = ''; }, 3500);
        }
      }, 500);
    });
  }

  if (btnCancel) {
    btnCancel.addEventListener('click', () => {
      renderPage();
      if (feedback) feedback.textContent = '';
    });
  }

  // 5. CERRAR SESIÓN
  if (logoutLink) {
    logoutLink.addEventListener('click', (e) => {
      e.preventDefault();
      if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        localStorage.removeItem('art_user_session');
        localStorage.removeItem('usuarioActivo');
        localStorage.removeItem('user_profile_data');
        renderPage();
      }
    });
  }

renderPage(); const navAccountLink = document.getElementById('nav-account');
if (navAccountLink) {
  if (session) {
    navAccountLink.textContent = 'Iniciado';
    navAccountLink.href = 'Iniciado.html';
  } else {
    navAccountLink.textContent = 'Cuenta';
    navAccountLink.href = 'Cuenta.html';
  }
}
});
