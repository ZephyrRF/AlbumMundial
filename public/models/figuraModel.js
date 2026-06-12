// models/figuraModel.js
// Álbum Mundial 2026 con jugadores reales

const figuraModel = {

  _colRef(userId) {
    return db.collection('usuarios').doc(userId).collection('figuritas');
  },

  async obtenerPorUsuario(userId) {
    const snap = await this._colRef(userId).orderBy('numero').get();
    if (snap.empty) return [];
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  async actualizarEstado(userId, figId, nuevoEstado) {
    await this._colRef(userId).doc(figId).update({ obtenido: nuevoEstado });
  },

  async actualizarRepetidos(userId, figId, cantidad) {
    // cantidad mínima 0
    const valor = Math.max(0, cantidad);
    await this._colRef(userId).doc(figId).update({ repetidos: valor });
  },

  async inicializarAlbum(userId, figuritas) {
    const BATCH_SIZE = 200; // lotes pequeños para evitar timeouts en Firebase
    for (let i = 0; i < figuritas.length; i += BATCH_SIZE) {
      const lote = figuritas.slice(i, i + BATCH_SIZE);
      let intentos = 0;
      while (intentos < 3) {
        try {
          const batch = db.batch();
          lote.forEach(fig => {
            const ref = this._colRef(userId).doc(String(fig.numero));
            batch.set(ref, fig, { merge: true });
          });
          await batch.commit();
          break; // lote OK, pasar al siguiente
        } catch (err) {
          intentos++;
          if (intentos >= 3) throw err;
          await new Promise(r => setTimeout(r, 1000 * intentos));
        }
      }
    }
  },

  generarFiguritas() {
    const SELECCIONES = [
      {
        pais: 'Argentina', bandera: '🇦🇷', inicio: 1,
        jugadores: [
          'Lionel Messi','Ángel Di María','Julián Álvarez','Rodrigo De Paul',
          'Lautaro Martínez','Alexis Mac Allister','Emiliano Martínez','Nicolás Otamendi',
          'Leandro Paredes','Giovani Lo Celso','Paulo Dybala','Cristian Romero',
          'Marcos Acuña','Nicolás González','Franco Armani','Nahuel Molina',
          'Exequiel Palacios','Germán Pezzella'
        ]
      },
      {
        pais: 'Brasil', bandera: '🇧🇷', inicio: 19,
        jugadores: [
          'Vinicius Jr.','Rodrygo','Neymar Jr.','Raphinha',
          'Casemiro','Bruno Guimarães','Marquinhos','Thiago Silva',
          'Alisson Becker','Éder Militão','Richarlison','Endrick',
          'Fred','Lucas Paquetá','Gabriel Martinelli','Danilo',
          'Alex Sandro','Antony'
        ]
      },
      {
        pais: 'Francia', bandera: '🇫🇷', inicio: 37,
        jugadores: [
          'Kylian Mbappé','Antoine Griezmann','Ousmane Dembélé','Marcus Thuram',
          'N\'Golo Kanté','Aurélien Tchouaméni','Raphaël Varane','Jules Koundé',
          'Mike Maignan','William Saliba','Olivier Giroud','Kingsley Coman',
          'Eduardo Camavinga','Adrien Rabiot','Théo Hernández','Benjamin Pavard',
          'Christopher Nkunku','Bradley Barcola'
        ]
      },
      {
        pais: 'España', bandera: '🇪🇸', inicio: 55,
        jugadores: [
          'Pedri','Gavi','Lamine Yamal','Álvaro Morata',
          'Rodri','Fabian Ruiz','Aymeric Laporte','Dani Carvajal',
          'Unai Simón','Pau Cubarsí','Ferran Torres','Nico Williams',
          'Marcos Llorente','Mikel Merino','Alejandro Grimaldo','Jesús Navas',
          'Dani Olmo','Joselu'
        ]
      },
      {
        pais: 'Alemania', bandera: '🇩🇪', inicio: 73,
        jugadores: [
          'Florian Wirtz','Jamal Musiala','Kai Havertz','Leroy Sané',
          'Joshua Kimmich','Toni Kroos','Antonio Rüdiger','Niklas Süle',
          'Manuel Neuer','David Raum','Thomas Müller','Serge Gnabry',
          'Leon Goretzka','İlkay Gündoğan','Lukas Klostermann','Robin Gosens',
          'Kevin Schade','Maximilian Mittelstädt'
        ]
      },
      {
        pais: 'Inglaterra', bandera: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', inicio: 91,
        jugadores: [
          'Jude Bellingham','Harry Kane','Bukayo Saka','Phil Foden',
          'Declan Rice','Jordan Henderson','Harry Maguire','Trent Alexander-Arnold',
          'Jordan Pickford','Reece James','Marcus Rashford','Raheem Sterling',
          'Conor Gallagher','Kalvin Phillips','Luke Shaw','John Stones',
          'Jarrod Bowen','Anthony Gordon'
        ]
      },
      {
        pais: 'Portugal', bandera: '🇵🇹', inicio: 109,
        jugadores: [
          'Cristiano Ronaldo','Bruno Fernandes','Rafael Leão','Bernardo Silva',
          'Rúben Neves','João Palhinha','Rúben Dias','João Cancelo',
          'Diogo Costa','Nuno Mendes','Diogo Jota','Gonçalo Ramos',
          'Otávio','William Carvalho','Cédric Soares','Pepe',
          'Pedro Neto','Vitinha'
        ]
      },
      {
        pais: 'Países Bajos', bandera: '🇳🇱', inicio: 127,
        jugadores: [
          'Virgil van Dijk','Memphis Depay','Cody Gakpo','Xavi Simons',
          'Frenkie de Jong','Tijjani Reijnders','Nathan Aké','Denzel Dumfries',
          'Bart Verbruggen','Stefan de Vrij','Wout Weghorst','Steven Bergwijn',
          'Ryan Gravenberch','Marten de Roon','Daley Blind','Jurriën Timber',
          'Donyell Malen','Joey Veerman'
        ]
      },
      {
        pais: 'Bélgica', bandera: '🇧🇪', inicio: 145,
        jugadores: [
          'Kevin De Bruyne','Romelu Lukaku','Yannick Carrasco','Alexis Saelemaekers',
          'Axel Witsel','Amadou Onana','Jan Vertonghen','Toby Alderweireld',
          'Thibaut Courtois','Timothy Castagne','Dodi Lukebakio','Jeremy Doku',
          'Youri Tielemans','Leandro Trossard','Thomas Meunier','Arthur Theate',
          'Charles De Ketelaere','Loïs Openda'
        ]
      },
      {
        pais: 'Uruguay', bandera: '🇺🇾', inicio: 163,
        jugadores: [
          'Federico Valverde','Darwin Núñez','Luis Suárez','Rodrigo Bentancur',
          'Manuel Ugarte','Matías Vecino','Diego Godín','José María Giménez',
          'Sergio Rochet','Nahitan Nández','Edinson Cavani','Facundo Torres',
          'Giorgian de Arrascaeta','Maxi Gómez','Sebastián Coates','Ronald Araújo',
          'Mathías Olivera','Brian Rodríguez'
        ]
      },
      {
        pais: 'Colombia', bandera: '🇨🇴', inicio: 181,
        jugadores: [
          'James Rodríguez','Luis Díaz','Radamel Falcao','Juan Cuadrado',
          'Wilmar Barrios','Matheus Uribe','Yerry Mina','Dávinson Sánchez',
          'David Ospina','Daniel Muñoz','Rafael Santos Borré','Jhon Córdoba',
          'Duván Zapata','Sebastián Villa','Óscar Murillo','Stefan Medina',
          'Jefferson Lerma','Jhon Arias'
        ]
      },
      {
        pais: 'México', bandera: '🇲🇽', inicio: 199,
        jugadores: [
          'Hirving Lozano','Raúl Jiménez','Héctor Herrera','Andrés Guardado',
          'Edson Álvarez','Carlos Rodríguez','Héctor Moreno','Jorge Sánchez',
          'Guillermo Ochoa','César Montes','Jesús Corona','Roberto Alvarado',
          'Orbelín Pineda','Alexis Vega','Luis Romo','Néstor Araujo',
          'Julián Quiñones','Santiago Giménez'
        ]
      },
      {
        pais: 'Estados Unidos', bandera: '🇺🇸', inicio: 217,
        jugadores: [
          'Christian Pulisic','Weston McKennie','Tyler Adams','Gio Reyna',
          'Yunus Musah','Tim Weah','Miles Robinson','Antonee Robinson',
          'Matt Turner','Sergiño Dest','Josh Sargent','Brenden Aaronson',
          'Ricardo Pepi','Cameron Carter-Vickers','DeAndre Yedlin','Walker Zimmerman',
          'Kellyn Acosta','Jordan Morris'
        ]
      },
      {
        pais: 'Canadá', bandera: '🇨🇦', inicio: 235,
        jugadores: [
          'Alphonso Davies','Jonathan David','Cyle Larin','Tajon Buchanan',
          'Atiba Hutchinson','Stephen Eustáquio','Kamal Miller','Alistair Johnston',
          'Milan Borjan','Derek Cornelius','Liam Millar','Lucas Cavallini',
          'Richie Laryea','Samuel Piette','Scott Kennedy','Doneil Henry',
          'David Wotherspoon','Mark-Anthony Kaye'
        ]
      },
      {
        pais: 'Marruecos', bandera: '🇲🇦', inicio: 253,
        jugadores: [
          'Achraf Hakimi','Hakim Ziyech','Youssef En-Nesyri','Sofyan Amrabat',
          'Azzedine Ounahi','Selim Amallah','Romain Saïss','Nayef Aguerd',
          'Yassine Bounou','Noussair Mazraoui','Abde Ezzalzouli','Youssef Aït Bennasser',
          'Ilias Chair','Jawad El Yamiq','Achraf Dari','Adam Masina',
          'Anass Zaroury','Zakaria Aboukhlal'
        ]
      },
      {
        pais: 'Japón', bandera: '🇯🇵', inicio: 271,
        jugadores: [
          'Takumi Minamino','Daichi Kamada','Ritsu Doan','Kaoru Mitoma',
          'Wataru Endo','Hidemasa Morita','Maya Yoshida','Ko Itakura',
          'Shuichi Gonda','Hiroki Sakai','Ayase Ueda','Junya Ito',
          'Yuki Soma','Gaku Shibasaki','Takehiro Tomiyasu','Miki Yamane',
          'Naomichi Ueda','Keito Nakamura'
        ]
      },
      {
        pais: 'Ecuador', bandera: '🇪🇨', inicio: 289,
        jugadores: [
          'Enner Valencia','Moisés Caicedo','Pervis Estupiñán','Ángel Mena',
          'Carlos Gruezo','Romario Ibarra','Piero Hincapié','Xavier Arreaga',
          'Hernán Galíndez','Félix Torres','Jordy Caicedo','Alan Minda',
          'Diego Palacios','Gonzalo Plata','Jhegson Méndez','Robert Arboleda',
          'William Pacho','Jeremy Sarmiento'
        ]
      },
      {
        pais: 'Senegal', bandera: '🇸🇳', inicio: 307,
        jugadores: [
          'Sadio Mané','Kalidou Koulibaly','Idrissa Gueye','Ismaïla Sarr',
          'Nampalys Mendy','Pape Guèye','Abdou Diallo','Youssouf Sabaly',
          'Édouard Mendy','Saliou Ciss','Boulaye Dia','Cheikhou Kouyaté',
          'Famara Diédhiou','Krepin Diatta','Ibrahima Mbaye','Moussa Niakhaté',
          'Nicolas Jackson','Lamine Camara'
        ]
      },
,
      {
        pais: 'Chile', bandera: '🇨🇱', inicio: 325,
        jugadores: [
          'Alexis Sánchez',
          'Arturo Vidal',
          'Charles Aránguiz',
          'Claudio Bravo',
          'Gary Medel',
          'Ben Brereton Díaz',
          'Sebastián Vegas',
          'Paulo Díaz',
          'Erick Pulgar',
          'Eduardo Vargas',
          'Damián Pizarro',
          'Diego Valdés',
          'Gabriel Suazo',
          'Thomas Gillier',
          'Felipe Mora',
          'Marcelino Núñez',
          'Darío Osorio',
          'Lucas Assadi',
          'Víctor Dávila',
          'Ignacio Jeraldino',
          'Junior Fernandes',
          'Israel Poblete'
        ]
      },
      {
        pais: 'Perú', bandera: '🇵🇪', inicio: 347,
        jugadores: [
          'Paolo Guerrero',
          'André Carrillo',
          'Christian Cueva',
          'Gianluca Lapadula',
          'Yoshimar Yotún',
          'Renato Tapia',
          'Luis Advíncula',
          'Pedro Gallese',
          'Marcos López',
          'Alexander Callens',
          'Miguel Trauco',
          'Santiago Ormeño',
          'Raúl Ruidíaz',
          'Andy Polo',
          'Horacio Calcaterra',
          'Carlos Zambrano',
          'Aldair Fuentes',
          'Joao Grimaldo',
          'Piero Quispe',
          'Bryan Reyna',
          'Oliver Sonne',
          'Jefferson Farfán'
        ]
      },
      {
        pais: 'Venezuela', bandera: '🇻🇪', inicio: 369,
        jugadores: [
          'Jhon Murillo',
          'Yeferson Soteldo',
          'Salomón Rondón',
          'Jefferson Savarino',
          'Darwin Machís',
          'Jan Siemons',
          'Rolf Feltscher',
          'Roberto Rosales',
          'Wuilker Faríñez',
          'Jon Aramburu',
          'Andrés Gómez',
          'Cristian Cásseres Jr.',
          'Eduard Bello',
          'Eric Ramírez',
          'Edson Castillo',
          'Yangel Herrera',
          'Ronald Hernández',
          'Adalberto Peñaranda',
          'Nahuel Ferraresi',
          'Tomás Rincón',
          'Sergio Córdova',
          'Jhohan Mojica'
        ]
      },
      {
        pais: 'Paraguay', bandera: '🇵🇾', inicio: 391,
        jugadores: [
          'Miguel Almirón',
          'Richard Sánchez',
          'Julio Enciso',
          'Ángel Romero',
          'Gustavo Gómez',
          'Junior Alonso',
          'Pablo Solari',
          'Antony Silva',
          'Mathías Villasanti',
          'Alejandro Romero',
          'Hernán Pérez',
          'Óscar Romero',
          'Fernando Cardozo',
          'Jorge Morel',
          'Iván Piris',
          'Marcos Cáceres',
          'Néstor Giménez',
          'Robert Morales',
          'Braian Samudio',
          'Marcelo Pereira',
          'Diego Gómez',
          'Carlos Coronel'
        ]
      },
      {
        pais: 'Bolivia', bandera: '🇧🇴', inicio: 413,
        jugadores: [
          'Marcelo Martins',
          'Ramiro Vaca',
          'Erwin Saavedra',
          'Diego Bejarano',
          'José Sagredo',
          'Jeyson Chura',
          'Fernando Saucedo',
          'Carlos Lampe',
          'Jairo Quinteros',
          'Juan Carlos Arce',
          'Gilbert Álvarez',
          'Adrián Jusino',
          'Robson Matheus',
          'Henry Vaca',
          'Roberto Fernández',
          'Paul Arano',
          'Rodrigo Ramallo',
          'Marc Enoumba',
          'Adalid Terrazas',
          'Bruno Miranda',
          'Israel Martínez',
          'Nelson Cabrera'
        ]
      },
      {
        pais: 'Jamaica', bandera: '🇯🇲', inicio: 435,
        jugadores: [
          'Leon Bailey',
          'Michail Antonio',
          'Shamar Nicholson',
          'Daniel Johnson',
          'Demarai Gray',
          'Bobby Decordova-Reid',
          'Liam Moore',
          'Ethan Pinnock',
          'Andre Blake',
          'Kemar Lawrence',
          'Makai Robertson',
          'Ravel Morrison',
          'Lamar Walker',
          'Javain Brown',
          'Jordon Ibe',
          'Cory Burke',
          'Michael Hector',
          'Dever Orgill',
          'Travis Johnson',
          'Damion Lowe',
          'Adrian Mariappa'
        ]
      },
      {
        pais: 'Panamá', bandera: '🇵🇦', inicio: 456,
        jugadores: [
          'Ismael Díaz',
          'Rolando Blackburn',
          'Cecilio Waterman',
          'Armando Cooper',
          'Adalberto Carrasquilla',
          'Anibal Godoy',
          'José Fajardo',
          'Harold Cummings',
          'Luis Mejía',
          'Michael Murillo',
          'Edgar Bárcenas',
          'Éric Davis',
          'Gabriel Torres',
          'Abdiel Ayarza',
          'Iván Anderson',
          'Roderick Miller',
          'Fidel Escobar',
          'César Yanis',
          'Alfredo Stephens',
          'Tomás Olase',
          'Andrés Andrade'
        ]
      },
      {
        pais: 'Costa Rica', bandera: '🇨🇷', inicio: 477,
        jugadores: [
          'Joel Campbell',
          'Keylor Navas',
          'Celso Borges',
          'Yeltsin Tejeda',
          'Óscar Duarte',
          'Bryan Oviedo',
          'Kendall Waston',
          'Francisco Calvo',
          'Álvaro Zamora',
          'Ronald Matarrita',
          'Bernald Alfaro',
          'Juan Pablo Vargas',
          'Rónald Gómez',
          'Douglas López',
          'Alejandro Bran',
          'Kenny Cunningham',
          'Anthony Contreras',
          'Alonso Martínez',
          'Manfred Ugalde',
          'Gerson Torres',
          'Jewison Bennette'
        ]
      },
      {
        pais: 'Honduras', bandera: '🇭🇳', inicio: 498,
        jugadores: [
          'Alberth Elis',
          'Romell Quioto',
          'Anthony Lozano',
          'Maynor Figueroa',
          'Álvaro Ríos',
          'Jorge Benguché',
          'Diego Rodríguez',
          'Juan García',
          'Harold Fonseca',
          'Kervin Arriaga',
          'Eddie Hernández',
          'Jonathan Rubio',
          'Deiby Flores',
          'Luis Palma',
          'Michaell Chirinos',
          'Denis Membreño',
          'David Ruiz',
          'Wesly Decas',
          'Arnold Peralta',
          'Jorge Álvarez',
          'Carlos Costly'
        ]
      },
      {
        pais: 'Italia', bandera: '🇮🇹', inicio: 519,
        jugadores: [
          'Federico Chiesa',
          'Nicolò Barella',
          'Lorenzo Pellegrini',
          'Ciro Immobile',
          'Gianluigi Donnarumma',
          'Alessandro Bastoni',
          'Marco Verratti',
          'Jorginho',
          'Federico Bernardeschi',
          'Giacomo Raspadori',
          'Sandro Tonali',
          'Davide Calabria',
          'Matteo Politano',
          'Bryan Cristante',
          'Lorenzo Insigne',
          'Gianluca Scamacca',
          'Wilfried Gnonto',
          'Mateo Retegui',
          'Nicolò Fagioli',
          'Alessandro Florenzi',
          'Giorgio Chiellini'
        ]
      },
      {
        pais: 'Croacia', bandera: '🇭🇷', inicio: 540,
        jugadores: [
          'Luka Modrić',
          'Ivan Perišić',
          'Marcelo Brozović',
          'Mateo Kovačić',
          'Dominik Livaković',
          'Dejan Lovren',
          'Domagoj Vida',
          'Mario Pašalić',
          'Andrej Kramarić',
          'Bruno Petković',
          'Ante Rebić',
          'Josip Stanišić',
          'Joško Gvardiol',
          'Nikola Vlašić',
          'Borna Sosa',
          'Luka Ivanušec',
          'Ivan Rakitić',
          'Mislav Oršić',
          'Ante Budimir',
          'Petar Sucić',
          'Dario Šimić'
        ]
      },
      {
        pais: 'Suiza', bandera: '🇨🇭', inicio: 561,
        jugadores: [
          'Granit Xhaka',
          'Xherdan Shaqiri',
          'Yann Sommer',
          'Manuel Akanji',
          'Nico Elvedi',
          'Ricardo Rodríguez',
          'Remo Freuler',
          'Djibril Sow',
          'Ruben Vargas',
          'Breel Embolo',
          'Silvan Widmer',
          'Dan Ndoye',
          'Noah Okafor',
          'Michel Aebischer',
          'Fabian Rieder',
          'Ardon Jashari',
          'Zeki Amdouni',
          'Gregory Wüthrich',
          'Cédric Zesiger',
          'Renato Steffen',
          'Haris Seferović'
        ]
      },
      {
        pais: 'Dinamarca', bandera: '🇩🇰', inicio: 582,
        jugadores: [
          'Christian Eriksen',
          'Pierre-Emile Højbjerg',
          'Kasper Schmeichel',
          'Simon Kjær',
          'Andreas Christensen',
          'Joakim Mæhle',
          'Thomas Delaney',
          'Yussuf Poulsen',
          'Andreas Cornelius',
          'Kasper Dolberg',
          'Mikkel Damsgaard',
          'Alexander Bah',
          'Rasmus Højlund',
          'Jacob Bruun Larsen',
          'Morten Hjulmand',
          'Joachim Andersen',
          'Victor Nelsson',
          'Oliver Christensen',
          'Jannik Vestergaard',
          'Viktor Gyökeres',
          'Martin Braithwaite'
        ]
      },
      {
        pais: 'Austria', bandera: '🇦🇹', inicio: 603,
        jugadores: [
          'David Alaba',
          'Marko Arnautović',
          'Marcel Sabitzer',
          'Christoph Baumgartner',
          'Konrad Laimer',
          'Nicolas Seiwald',
          'Stefan Posch',
          'Maximilian Wöber',
          'Patrick Pentz',
          'Florian Grillitsch',
          'Michael Gregoritsch',
          'Sasa Kalajdzic',
          'Alexander Prass',
          'Philipp Mwene',
          'Gernot Trauner',
          'Matthias Braunöder',
          'Romano Schmid',
          'Kevin Danso',
          'Patrick Wimmer',
          'Lukas Mühl',
          'Ercan Kara'
        ]
      },
      {
        pais: 'Escocia', bandera: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', inicio: 624,
        jugadores: [
          'Andrew Robertson',
          'Scott McTominay',
          'John McGinn',
          'Kieran Tierney',
          'Angus Gunn',
          'Grant Hanley',
          'Che Adams',
          'Ryan Christie',
          'Stuart Armstrong',
          'Callum McGregor',
          'Lawrence Shankland',
          'Kenny McLean',
          'Jack Hendry',
          'Aaron Hickey',
          'Ryan Jack',
          'Billy Gilmour',
          'Ben Doak',
          'Tom Cairney',
          'Scott McKenna',
          'Lyndon Dykes',
          'Liam Kelly'
        ]
      },
      {
        pais: 'Turquía', bandera: '🇹🇷', inicio: 645,
        jugadores: [
          'Hakan Çalhanoğlu',
          'Cengiz Ünder',
          'Yusuf Yazıcı',
          'Altay Bayındır',
          'Merih Demiral',
          'Çağlar Söyüncü',
          'Zeki Çelik',
          'Kaan Ayhan',
          'Ozan Kabak',
          'Kerem Aktürkoğlu',
          'Barış Alper Yılmaz',
          'Arda Güler',
          'Ferdi Kadıoğlu',
          'Orkun Kökçü',
          'Salih Özcan',
          'Bertuğ Yıldırım',
          'Cenk Tosun',
          'Mert Müldür',
          'Serdar Dursun',
          'Abdülkadir Ömür',
          'Taylan Antalyalı'
        ]
      },
      {
        pais: 'Polonia', bandera: '🇵🇱', inicio: 666,
        jugadores: [
          'Robert Lewandowski',
          'Piotr Zieliński',
          'Arkadiusz Milik',
          'Grzegorz Krychowiak',
          'Łukasz Fabiański',
          'Kamil Glik',
          'Jan Bednarek',
          'Bartosz Bereszyński',
          'Kamil Jóźwiak',
          'Karol Świderski',
          'Sebastian Szymański',
          'Jakub Kamiński',
          'Nicola Zalewski',
          'Mateusz Klich',
          'Krzysztof Piątek',
          'Rafał Augustyniak',
          'Jakub Piotrowski',
          'Patryk Klimala',
          'Adam Buksa',
          'Przemysław Płacheta',
          'Marek Golla'
        ]
      },
      {
        pais: 'Ucrania', bandera: '🇺🇦', inicio: 687,
        jugadores: [
          'Andriy Yarmolenko',
          'Oleksandr Zinchenko',
          'Mykhailo Mudryk',
          'Victor Tsygankov',
          'Andriy Lunin',
          'Mykola Matviyenko',
          'Vitaliy Mykolenko',
          'Ruslan Malinovskyi',
          'Taras Stepanenko',
          'Roman Yaremchuk',
          'Artem Dovbyk',
          'Illia Zabarnyi',
          'Georgiy Sudakov',
          'Danylo Sikan',
          'Vladyslav Vanat',
          'Yukhym Konoplya',
          'Oleksandr Tymchyk',
          'Denys Popov',
          'Danylo Ignatenko',
          'Serhiy Kryvtsov',
          'Volodymyr Brazhko'
        ]
      },
      {
        pais: 'Rumania', bandera: '🇷🇴', inicio: 708,
        jugadores: [
          'Ianis Hagi',
          'Nicolae Stanciu',
          'Florin Tănase',
          'George Pușcaș',
          'Florin Niță',
          'Radu Drăgușin',
          'Ionuț Nedelcearu',
          'Cristian Manea',
          'Marius Marin',
          'Alexandru Ioniță',
          'Denis Alibec',
          'Andrei Ivan',
          'Valentin Mihăilă',
          'Darius Olaru',
          'Răzvan Marin',
          'Claudiu Keșeru',
          'Denis Dragus',
          'Florinel Coman',
          'Andrei Rațiu',
          'Laurențiu Roșu',
          'Constantin Grameni'
        ]
      },
      {
        pais: 'Hungría', bandera: '🇭🇺', inicio: 729,
        jugadores: [
          'Dominik Szoboszlai',
          'Roland Sallai',
          'Péter Gulácsi',
          'Attila Fiola',
          'Willi Orbán',
          'Ádám Lang',
          'Loic Nego',
          'László Kleinheisler',
          'Callum Styles',
          'Barnabás Varga',
          'Martin Ádám',
          'Zsolt Nagy',
          'Bendegúz Bolla',
          'András Schäfer',
          'Kevin Csoboth',
          'Dániel Gazdag',
          'Csongor Hende',
          'Kerkez Milos',
          'Luca Kecskés',
          'Ádám Szalai',
          'Mihály Kata'
        ]
      },
      {
        pais: 'Grecia', bandera: '🇬🇷', inicio: 750,
        jugadores: [
          'Kostas Fortounis',
          'Anastasios Bakasetas',
          'Vangelis Pavlidis',
          'Manolis Siopis',
          'Odisseas Vlachodimos',
          'Kostas Tsimikas',
          'Giorgos Masouras',
          'Petros Mantalos',
          'Giorgos Giakoumakis',
          'Lazaros Rota',
          'Tasos Douvikas',
          'Manolis Saliakas',
          'Christos Tzolis',
          'Giorgos Kyriakopoulos',
          'Sotirios Alexandropoulos',
          'Efthimios Koulouris',
          'Konstantinos Koulierakis',
          'Kostas Mavropanos',
          'Konstantinos Manolas',
          'Panagiotis Retsos',
          'Stratos Svarnas'
        ]
      },
      {
        pais: 'Corea del Sur', bandera: '🇰🇷', inicio: 771,
        jugadores: [
          'Son Heung-min',
          'Lee Kang-in',
          'Kim Min-jae',
          'Hwang Hee-chan',
          'Kim Seung-gyu',
          'Hwang In-beom',
          'Kim Young-gwon',
          'Lee Jae-sung',
          'Kwon Chang-hoon',
          'Cho Gue-sung',
          'Oh Hyeon-gyu',
          'Na Sang-ho',
          'Jung Woo-young',
          'Kim Jin-su',
          'Bae Jun-ho',
          'Paik Seung-ho',
          'Song Min-kyu',
          'Kim Moon-hwan',
          'Jeong Seung-hyun',
          'Yang Hyun-jun',
          'Lee Chung-yong'
        ]
      },
      {
        pais: 'Arabia Saudita', bandera: '🇸🇦', inicio: 792,
        jugadores: [
          'Salem Al-Dawsari',
          'Mohammed Al-Owais',
          'Ali Al-Bulaihi',
          'Salman Al-Faraj',
          'Abdulellah Al-Malki',
          'Hassan Tambakti',
          'Saud Abdulhamid',
          'Yasser Al-Shahrani',
          'Hattan Bahebri',
          'Mohammed Al-Burayk',
          'Firas Al-Buraikan',
          'Saleh Al-Shehri',
          'Abdullah Al-Hamdan',
          'Nasser Al-Dawsari',
          'Ali Al-Hassan',
          'Musab Al-Juwayr',
          'Riyadh Sharahili',
          'Ayman Yahya',
          'Mohammed Al-Khaibari',
          'Turki Al-Ammar',
          'Sultan Al-Ghannam'
        ]
      },
      {
        pais: 'Australia', bandera: '🇦🇺', inicio: 813,
        jugadores: [
          'Mathew Ryan',
          'Harry Souttar',
          'Aziz Behich',
          'Craig Goodwin',
          'Mitchell Duke',
          'Ajdin Hrustic',
          'Awer Mabil',
          'Jackson Irvine',
          'Mat Leckie',
          'Riley McGree',
          'Martin Boyle',
          'Kye Rowles',
          'Curtis Good',
          'Jamie Maclaren',
          'Marco Tilio',
          'Jason Cummings',
          'Adam Taggart',
          'Aaron Mooy',
          'Ryan Strain',
          'Trent Sainsbury',
          'Connor Metcalfe'
        ]
      },
      {
        pais: 'Irán', bandera: '🇮🇷', inicio: 834,
        jugadores: [
          'Sardar Azmoun',
          'Mehdi Taremi',
          'Ali Gholizadeh',
          'Alireza Jahanbakhsh',
          'Alireza Beiranvand',
          'Ramin Rezaeian',
          'Morteza Pouraliganji',
          'Majid Hosseini',
          'Saeid Ezatolahi',
          'Omid Ebrahimi',
          'Karim Ansarifard',
          'Vahid Amiri',
          'Ahmad Nourollahi',
          'Shoja Khalilzadeh',
          'Milad Mohammadi',
          'Saman Ghoddos',
          'Reza Ghoochannejhad',
          'Kaveh Rezaei',
          'Mehdi Ghayedi',
          'Allahyar Sayyadmanesh',
          'Ehsan Hajsafi'
        ]
      },
      {
        pais: 'Egipto', bandera: '🇪🇬', inicio: 855,
        jugadores: [
          'Mohamed Salah',
          'Mohamed Elneny',
          'Ahmed Hegazi',
          'Trezeguet',
          'Essam El-Hadary',
          'Hamdi Fathy',
          'Kahraba',
          'Ramadan Sobhi',
          'Amr Warda',
          'Mostafa Mohamed',
          'Omar Marmoush',
          'Akram Tawfik',
          'Ahmed Sayed',
          'Emam Ashour',
          'Mahmoud Hamada',
          'Marwan Hamdi',
          'Taher Mohamed',
          'Nasser Maher',
          'Ahmed El Sheikh',
          'Zizo',
          'Ahmed Aboueleinen'
        ]
      },
      {
        pais: 'Nigeria', bandera: '🇳🇬', inicio: 876,
        jugadores: [
          'Victor Osimhen',
          'Kelechi Iheanacho',
          'Alex Iwobi',
          'Wilfred Ndidi',
          'Francis Uzoho',
          'Leon Balogun',
          'William Troost-Ekong',
          'Ola Aina',
          'Ahmed Musa',
          'Emmanuel Dennis',
          'Calvin Bassey',
          'Samuel Chukwueze',
          'Terem Moffi',
          'Ademola Lookman',
          'Cyriel Dessers',
          'Moses Simon',
          'Semi Ajayi',
          'Zaidu Sanusi',
          'Oghenekaro Etebo',
          'Bright Osayi-Samuel',
          'Taiwo Awoniyi'
        ]
      },
      {
        pais: 'Camerún', bandera: '🇨🇲', inicio: 897,
        jugadores: [
          'Vincent Aboubakar',
          'André Onana',
          'Eric Maxim Choupo-Moting',
          'Karl Toko Ekambi',
          'Michael Ngadeu',
          'Collins Fai',
          'Jean-Charles Castelletto',
          'Nicolas Nkoulou',
          'André-Frank Zambo Anguissa',
          'Pierre Kunde',
          'Bryan Mbeumo',
          'Martin Hongla',
          'Stéphane Bahoken',
          'Joyskim Dawa',
          'Olivier Ntcham',
          'Olivier Mbaizo',
          'Harold Moukoudi',
          'Clinton Njie',
          'Gael Ondoua',
          'Moumi Ngamaleu',
          'Samuel Gouet'
        ]
      },
      {
        pais: 'Ghana', bandera: '🇬🇭', inicio: 918,
        jugadores: [
          'Thomas Partey',
          'Mohammed Kudus',
          'Jordan Ayew',
          'Inaki Williams',
          'Lawrence Ati Zigi',
          'Baba Rahman',
          'Daniel Amartey',
          'Andy Yiadom',
          'Alexander Djiku',
          'Joseph Paintsil',
          'Antoine Semenyo',
          'Osman Bukari',
          'Felix Afena-Gyan',
          'Kamaldeen Sulemana',
          'Elisha Owusu',
          'Jonathan Mensah',
          'Tariq Lamptey',
          'Richard Ofori',
          'Callum Hudson-Odoi',
          'Joel Fameyeh',
          'Christopher Antwi-Adjei'
        ]
      },
      {
        pais: 'Costa de Marfil', bandera: '🇨🇮', inicio: 939,
        jugadores: [
          'Sébastien Haller',
          'Nicolas Pépé',
          'Franck Kessié',
          'Jean-Michaël Seri',
          'Willy Boly',
          'Eric Bailly',
          'Serge Aurier',
          'Wilfried Zaha',
          'Cheick Doucouré',
          'Max Gradel',
          'Jonathan Bamba',
          'Christian Kouamé',
          'Odilon Kossounou',
          'Simon Adingra',
          'Ibrahim Sangaré',
          'Karim Konaté',
          'Evan Ndicka',
          'Ghislain Konan',
          'Salif Ofori',
          'Oumar Diakité',
          'Armel Bella-Kotchap'
        ]
      },
      {
        pais: 'Nueva Zelanda', bandera: '🇳🇿', inicio: 960,
        jugadores: [
          'Chris Wood',
          'Tommy Smith',
          'Winston Reid',
          'Stefan Marinovic',
          'Michael Boxall',
          'Liberato Cacace',
          'Nando Pijnaker',
          'Clayton Lewis',
          'Joe Bell',
          'Matthew Garbett',
          'Kosta Barbarouses',
          'Myer Bevan',
          'Tim Payne',
          'Callan Elliot',
          'Elijah Just',
          'Corey Gahan',
          'Jake McGlynn',
          'Deklan Wynne',
          'Alex Rufer',
          'Benjamin Old',
          'Ben Waine'
        ]
      }
    ];

    const lista = [];
    SELECCIONES.forEach(sel => {
      sel.jugadores.forEach((jugador, i) => {
        const num = sel.inicio + i;
        lista.push({
          numero:    num,
          seleccion: sel.pais,
          bandera:   sel.bandera,
          jugador:   jugador,
          obtenido:  false,
          repetidos: 0,
        });
      });
    });
    return lista;
  },
};
