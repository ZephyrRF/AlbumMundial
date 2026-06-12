const authView = {

  _modo: 'login', // 'login' | 'register'

  getModo() {
    return this._modo;
  },

  setModo(modo) {
    this._modo = modo;
    document.getElementById('tab-login').classList.toggle('active', modo === 'login');
    document.getElementById('tab-register').classList.toggle('active', modo === 'register');
    document.getElementById('btn-accion').textContent = modo === 'login' ? 'Ingresar' : 'Crear cuenta';
    this.limpiarMensajes();
  },

  setLoading(estado) {
    const btn = document.getElementById('btn-accion');
    btn.disabled = estado;
    btn.textContent = estado
      ? 'Procesando…'
      : (this._modo === 'login' ? 'Ingresar' : 'Crear cuenta');
  },

  limpiarMensajes() {
    const err  = document.getElementById('error-msg');
    const succ = document.getElementById('success-msg');
    err.classList.remove('visible');
    succ.classList.remove('visible');
  },

  mostrarError(msg) {
    const el = document.getElementById('error-msg');
    el.textContent = msg;
    el.classList.add('visible');
    document.getElementById('success-msg').classList.remove('visible');
  },

  mostrarExito(msg) {
    const el = document.getElementById('success-msg');
    el.textContent = msg;
    el.classList.add('visible');
    document.getElementById('error-msg').classList.remove('visible');
  },
};
