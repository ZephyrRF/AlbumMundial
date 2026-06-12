// models/authModel.js
// Responsabilidad: operaciones de autenticación con Firebase Auth.

const authModel = {

  /**
   * Inicia sesión con email y contraseña.
   * @param {string} email
   * @param {string} password
   * @returns {Promise<firebase.auth.UserCredential>}
   */
  async login(email, password) {
    return await auth.signInWithEmailAndPassword(email, password);
  },

  /**
   * Registra un nuevo usuario con email y contraseña.
   * @param {string} email
   * @param {string} password
   * @returns {Promise<firebase.auth.UserCredential>}
   */
  async registrar(email, password) {
    return await auth.createUserWithEmailAndPassword(email, password);
  },

  /**
   * Cierra la sesión del usuario actual.
   * @returns {Promise<void>}
   */
  async logout() {
    return await auth.signOut();
  },

  /**
   * Suscribe un callback a los cambios de estado de autenticación.
   * @param {Function} callback  - recibe el objeto user (o null si no está logueado)
   * @returns {Function} unsubscribe
   */
  onAuthChanged(callback) {
    return auth.onAuthStateChanged(callback);
  },

  /**
   * Mapea los códigos de error de Firebase a mensajes amigables en español.
   * @param {string} code
   * @returns {string}
   */
  mensajeError(code) {
    const mensajes = {
      'auth/user-not-found':       'No existe una cuenta con ese correo.',
      'auth/wrong-password':       'Contraseña incorrecta.',
      'auth/invalid-email':        'El correo no es válido.',
      'auth/email-already-in-use': 'Ya existe una cuenta con ese correo.',
      'auth/weak-password':        'La contraseña debe tener al menos 6 caracteres.',
      'auth/too-many-requests':    'Demasiados intentos. Espera un momento.',
      'auth/invalid-credential':   'Credenciales incorrectas.',
    };
    return mensajes[code] || 'Error inesperado. Intenta de nuevo.';
  },
};
