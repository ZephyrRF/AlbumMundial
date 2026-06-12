const albumController = {

  _userId:    null,
  _figuritas: [],
  _filtro:    'todos',
  _busqueda:  '',

  init() {
    authModel.onAuthChanged(async user => {
      if (!user) {
        window.location.href = 'login.html';
        return;
      }
      this._userId = user.uid;
      albumView.setUserEmail(user.email);
      await this._cargarAlbum();
      albumView.ocultarSplash();
    });

    this._bindEvents();
  },

  async _cargarAlbum() {
    try {
      this._figuritas = await figuraModel.obtenerPorUsuario(this._userId);
      albumView.actualizarStats(this._figuritas);
      albumView.renderGrid(
        this._figuritas, this._filtro, this._busqueda,
        fig => this._toggleFigurita(fig),
        (fig, delta) => this._cambiarRepetidos(fig, delta)
      );
    } catch (err) {
      albumView.mostrarErrorGrid('Error al cargar datos. Intenta recargar la página.');
      console.error(err);
    }
  },

  async _toggleFigurita(fig) {
    const nuevoEstado = !fig.obtenido;
    try {
      await figuraModel.actualizarEstado(this._userId, String(fig.numero), nuevoEstado);
      fig.obtenido = nuevoEstado;
      // Si se desmarca, los repetidos vuelven a 0
      if (!nuevoEstado && (fig.repetidos || 0) > 0) {
        await figuraModel.actualizarRepetidos(this._userId, String(fig.numero), 0);
        fig.repetidos = 0;
      }
      albumView.actualizarStats(this._figuritas);
      albumView.renderGrid(
        this._figuritas, this._filtro, this._busqueda,
        f => this._toggleFigurita(f),
        (f, delta) => this._cambiarRepetidos(f, delta)
      );
      albumView.mostrarToast(nuevoEstado
        ? `✅ Figurita #${fig.numero} obtenida`
        : `➖ Figurita #${fig.numero} desmarcada`
      );
    } catch (err) {
      albumView.mostrarToast('❌ Error al guardar. Revisa tu conexión.');
      console.error(err);
    }
  },

  async _cambiarRepetidos(fig, delta) {
    const nuevo = Math.max(0, (fig.repetidos || 0) + delta);
    try {
      await figuraModel.actualizarRepetidos(this._userId, String(fig.numero), nuevo);
      fig.repetidos = nuevo;
      albumView.actualizarStats(this._figuritas);
      albumView.renderGrid(
        this._figuritas, this._filtro, this._busqueda,
        f => this._toggleFigurita(f),
        (f, d) => this._cambiarRepetidos(f, d)
      );
      const msg = nuevo === 0
        ? `#${fig.numero} sin repetidos`
        : `🔁 #${fig.numero} — ${nuevo} repetido${nuevo > 1 ? 's' : ''}`;
      albumView.mostrarToast(msg);
    } catch (err) {
      albumView.mostrarToast('❌ Error al guardar repetidos.');
      console.error(err);
    }
  },

  async _inicializarAlbum() {
    if (!confirm(`¿Inicializar el álbum?\nSe agregarán las 980 figuritas en varios lotes.\nEsto puede tardar unos segundos.`)) return;

    const btn = document.getElementById('btn-inicializar');
    btn.disabled = true;

    try {
      const todas = figuraModel.generarFiguritas();
      const BATCH_SIZE = 200;
      const totalLotes = Math.ceil(todas.length / BATCH_SIZE);

      for (let i = 0; i < todas.length; i += BATCH_SIZE) {
        const loteNum = Math.floor(i / BATCH_SIZE) + 1;
        btn.textContent = `⏳ Lote ${loteNum}/${totalLotes}…`;

        let intentos = 0;
        while (intentos < 3) {
          try {
            const batch = db.batch();
            todas.slice(i, i + BATCH_SIZE).forEach(fig => {
              const ref = db.collection('usuarios').doc(this._userId).collection('figuritas').doc(String(fig.numero));
              batch.set(ref, fig, { merge: true });
            });
            await batch.commit();
            break;
          } catch (err) {
            intentos++;
            if (intentos >= 3) throw err;
            await new Promise(r => setTimeout(r, 1000 * intentos));
          }
        }
      }

      btn.textContent = '⏳ Cargando grilla…';
      this._figuritas = await figuraModel.obtenerPorUsuario(this._userId);
      albumView.actualizarStats(this._figuritas);
      albumView.renderGrid(
        this._figuritas, this._filtro, this._busqueda,
        f => this._toggleFigurita(f),
        (f, delta) => this._cambiarRepetidos(f, delta)
      );
      albumView.mostrarToast(`✅ ¡${this._figuritas.length} figuritas cargadas!`);
    } catch (err) {
      albumView.mostrarToast('❌ Error al inicializar. Verifica Firestore.');
      console.error(err);
    } finally {
      btn.disabled = false;
      btn.textContent = '⚡ Inicializar álbum';
    }
  },

  _bindEvents() {
    document.getElementById('btn-logout').addEventListener('click', async () => {
      await authModel.logout();
      window.location.href = 'login.html';
    });

    document.getElementById('btn-inicializar').addEventListener('click', () => {
      this._inicializarAlbum();
    });

    document.querySelectorAll('.filtro-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this._filtro = btn.dataset.filtro;
        albumView.renderGrid(
          this._figuritas, this._filtro, this._busqueda,
          f => this._toggleFigurita(f),
          (f, delta) => this._cambiarRepetidos(f, delta)
        );
      });
    });

    document.getElementById('buscador').addEventListener('input', e => {
      this._busqueda = e.target.value;
      albumView.renderGrid(
        this._figuritas, this._filtro, this._busqueda,
        f => this._toggleFigurita(f),
        (f, delta) => this._cambiarRepetidos(f, delta)
      );
    });
  },
};
