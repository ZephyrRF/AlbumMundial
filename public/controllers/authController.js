const authController = {

  init() {
    authModel.onAuthChanged(user => {
      if (user) window.location.href = 'index.html';
    });

    this._bindEvents();
  },

  _bindEvents() {
    const tabLogin    = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const btnAccion   = document.getElementById('btn-accion');

    tabLogin.addEventListener('click',    () => authView.setModo('login'));
    tabRegister.addEventListener('click', () => authView.setModo('register'));

    btnAccion.addEventListener('click', () => this._handleSubmit());

    document.addEventListener('keydown', e => {
      if (e.key === 'Enter') this._handleSubmit();
    });
  },

  async _handleSubmit() {
    authView.limpiarMensajes();

    const email    = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const modo     = authView.getModo();

    if (!email || !password) {
      authView.mostrarError('Completa todos los campos.');
      return;
    }

    authView.setLoading(true);

    try {
      if (modo === 'login') {
        await authModel.login(email, password);
      } else {
        await authModel.registrar(email, password);
        authView.mostrarExito('¡Cuenta creada! Ingresando…');
      }
    } catch (err) {
      authView.mostrarError(authModel.mensajeError(err.code));
      authView.setLoading(false);
    }
  },
};
