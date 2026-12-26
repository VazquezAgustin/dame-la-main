// ═══════════════════════════════════════════════════════════════
// 🃏 BANCO CLÁSICO — cultura general para jugar entre amigos ("Dame la Main")
// Criterio: preguntas entretenidas, cortas y que alguien de la mesa pueda
// saber; nada de fechas, próceres ni datos de manual. El valor marca la
// dificultad: 200 la sabe cualquiera, 1000 hace pensar pero es conocida.
// La selección de temática vive en js/preguntas.js + js/theme.config.js.
// ═══════════════════════════════════════════════════════════════
export const CATEGORY_POOL = [
  "Pochoclos y Cine",
  "Maratón de Series",
  "Dibujitos",
  "Disney y Pixar",
  "Hits y Temazos",
  "Completá la Letra",
  "Fútbol para Todos",
  "Deportes Varios",
  "Comer y Tomar",
  "Mundo Animal",
  "Viajando por el Mundo",
  "Juegos e Internet",
  "Farándula",
  "Argentinadas",
  "Completá el Refrán",
  "Marcas y Logos",
  "Héroes y Villanos",
  "Cuerpo Humano",
  "Nostalgia 2000",
  "Preguntas Tramposas",
  "Historia sin Drama",
];

// ═══════════════════════════════════════════════════════════════
// 📝 BANCO DE PREGUNTAS (clásico)
// ═══════════════════════════════════════════════════════════════
export const QUESTIONS = {
  "Pochoclos y Cine": [
    {
      value: 200,
      question: "¿En qué película Jack y Rose se enamoran en un barco que se hunde?",
      answer: "Titanic",
    },
    {
      value: 400,
      question: "¿Qué actor hace de Jack Sparrow en 'Piratas del Caribe'?",
      answer: "Johnny Depp",
    },
    {
      value: 600,
      question: "En 'Náufrago', ¿cómo se llama la pelota que se hace amiga de Tom Hanks?",
      answer: "Wilson",
    },
    {
      value: 800,
      question: "En 'Matrix', ¿de qué color es la pastilla que elige Neo?",
      answer: "Roja",
    },
    {
      value: 1000,
      question: "¿Qué auto usan como máquina del tiempo en 'Volver al Futuro'?",
      answer: "Un DeLorean",
    },
  ],
  "Maratón de Series": [
    {
      value: 200,
      question: "¿En qué serie una banda de ladrones usa máscaras de Dalí?",
      answer: "La Casa de Papel",
    },
    {
      value: 400,
      question: "En 'Breaking Bad', ¿de qué materia era profesor Walter White?",
      answer: "Química",
    },
    {
      value: 600,
      question: "¿Cómo se llama la cafetería donde se juntan los de 'Friends'?",
      answer: "Central Perk",
    },
    {
      value: 800,
      question: "En 'El Juego del Calamar', ¿a qué juegan con la muñeca gigante?",
      answer: "Luz roja, luz verde",
    },
    {
      value: 1000,
      question: "¿Qué familia de 'Game of Thrones' tiene el lema 'Se acerca el invierno'?",
      answer: "Los Stark",
    },
  ],
  "Dibujitos": [
    {
      value: 200,
      question: "¿En qué fruta vive Bob Esponja?",
      answer: "En una piña (ananá) debajo del mar",
    },
    {
      value: 400,
      question: "¿Qué instrumento toca Lisa Simpson?",
      answer: "El saxofón",
    },
    {
      value: 600,
      question: "¿Cuántas esferas del dragón hay que juntar en 'Dragon Ball'?",
      answer: "7",
    },
    {
      value: 800,
      question: "¿Qué animal es Perry, la mascota de 'Phineas y Ferb'?",
      answer: "Un ornitorrinco",
    },
    {
      value: 1000,
      question: "¿Cómo se llaman las tres Chicas Superpoderosas?",
      answer: "Bombón, Burbuja y Bellota",
    },
  ],
  "Disney y Pixar": [
    {
      value: 200,
      question: "¿Cómo se llama el pececito payaso al que su papá busca por todo el océano?",
      answer: "Nemo",
    },
    {
      value: 400,
      question: "¿Cómo se llama el muñeco de nieve de 'Frozen'?",
      answer: "Olaf",
    },
    {
      value: 600,
      question: "¿Qué quiere decir 'Hakuna Matata' en 'El Rey León'?",
      answer: "Sin preocupaciones (no hay problema)",
    },
    {
      value: 800,
      question: "¿Cómo se llama el nene dueño de Woody y Buzz en 'Toy Story'?",
      answer: "Andy",
    },
    {
      value: 1000,
      question: "¿Cómo se llama la rata cocinera de 'Ratatouille'?",
      answer: "Remy",
    },
  ],
  "Hits y Temazos": [
    {
      value: 200,
      question: "¿Qué cantante le tiró indirectas a Piqué en un tema con Bizarrap?",
      answer: "Shakira",
    },
    {
      value: 400,
      question: "¿A qué cantante le dicen 'el Rey del Pop'?",
      answer: "Michael Jackson",
    },
    {
      value: 600,
      question: "¿Qué banda canta 'Bohemian Rhapsody'?",
      answer: "Queen",
    },
    {
      value: 800,
      question: "¿Qué dúo español puso a bailar al mundo con 'Macarena'?",
      answer: "Los del Río",
    },
    {
      value: 1000,
      question: "¿Qué cantante surcoreano la rompió con 'Gangnam Style'?",
      answer: "PSY",
    },
  ],
  "Completá la Letra": [
    {
      value: 200,
      question: "Cantito del Mundial 2022: 'Muchachos, ahora nos volvimos a…'",
      answer: "Ilusionar",
    },
    {
      value: 400,
      question: "Luis Fonsi: 'Des-pa-cito, quiero respirar tu…'",
      answer: "Cuello (despacito)",
    },
    {
      value: 600,
      question: "'Para bailar la bamba se necesita una poca de…'",
      answer: "Gracia",
    },
    {
      value: 800,
      question: "Soda Stereo: 'De aquel amor de música ligera, nada nos libra, nada más…'",
      answer: "Queda",
    },
    {
      value: 1000,
      question: "Rodrigo, 'La Mano de Dios': 'En una villa nació, fue deseo de…'",
      answer: "Dios",
    },
  ],
  "Fútbol para Todos": [
    {
      value: 200,
      question: "¿Qué número de camiseta hicieron famoso Maradona y Messi en la Selección?",
      answer: "El 10",
    },
    {
      value: 400,
      question: "Completá la frase de Messi en Qatar 2022: '¿Qué mirás…?'",
      answer: "Bobo ('Andá pa' allá, bobo')",
    },
    {
      value: 600,
      question: "¿Qué selección fue la primera en ganar cinco Mundiales?",
      answer: "Brasil",
    },
    {
      value: 800,
      question: "¿Qué francés le pegó un cabezazo a Materazzi en la final del Mundial 2006?",
      answer: "Zinedine Zidane",
    },
    {
      value: 1000,
      question: "¿Qué delantero uruguayo mordió a Chiellini en el Mundial 2014?",
      answer: "Luis Suárez",
    },
  ],
  "Deportes Varios": [
    {
      value: 200,
      question: "¿Qué deporte jugaba Michael Jordan en los Chicago Bulls?",
      answer: "Básquet",
    },
    {
      value: 400,
      question: "¿En qué juego hacés un 'strike' cuando tirás todos los pinos?",
      answer: "Bowling (bolos)",
    },
    {
      value: 600,
      question: "¿De qué país es Usain Bolt, el hombre más rápido del mundo?",
      answer: "Jamaica",
    },
    {
      value: 800,
      question: "¿Sobre qué superficie se juega Roland Garros?",
      answer: "Polvo de ladrillo (tierra batida)",
    },
    {
      value: 1000,
      question: "¿A qué boxeador le mordió la oreja Mike Tyson?",
      answer: "Evander Holyfield",
    },
  ],
  "Comer y Tomar": [
    {
      value: 200,
      question: "¿Con qué fruta se hace el vino?",
      answer: "Uva",
    },
    {
      value: 400,
      question: "¿Cuál es el ingrediente principal del guacamole?",
      answer: "La palta (aguacate)",
    },
    {
      value: 600,
      question: "¿Qué es la lámina verde oscura que envuelve al sushi?",
      answer: "Alga (nori)",
    },
    {
      value: 800,
      question: "¿Con qué legumbre se hace el hummus?",
      answer: "Garbanzos",
    },
    {
      value: 1000,
      question: "¿Cuál es la especia más cara del mundo?",
      answer: "El azafrán",
    },
  ],
  "Mundo Animal": [
    {
      value: 200,
      question: "¿Cuál es el animal terrestre más rápido del mundo?",
      answer: "El guepardo (chita)",
    },
    {
      value: 400,
      question: "¿Cuántas patas tiene una araña?",
      answer: "8",
    },
    {
      value: 600,
      question: "¿Cuál es el único mamífero que puede volar de verdad?",
      answer: "El murciélago",
    },
    {
      value: 800,
      question: "¿Cuántos corazones tiene un pulpo?",
      answer: "3",
    },
    {
      value: 1000,
      question: "¿Qué animal australiano hace caca en forma de cubo?",
      answer: "El wombat",
    },
  ],
  "Viajando por el Mundo": [
    {
      value: 200,
      question: "¿En qué ciudad italiana se pasea en góndola?",
      answer: "Venecia",
    },
    {
      value: 400,
      question: "¿En qué ciudad está el Cristo Redentor?",
      answer: "Río de Janeiro",
    },
    {
      value: 600,
      question: "¿Qué país tiene una hoja de arce en la bandera?",
      answer: "Canadá",
    },
    {
      value: 800,
      question: "¿En qué país está Punta Cana?",
      answer: "República Dominicana",
    },
    {
      value: 1000,
      question: "¿Cuál es la capital de Australia? (Ojo, no es Sídney)",
      answer: "Canberra",
    },
  ],
  "Juegos e Internet": [
    {
      value: 200,
      question: "¿Cómo se llama el hermano de Mario Bros?",
      answer: "Luigi",
    },
    {
      value: 400,
      question: "¿En qué videojuego construís con bloques y te explotan los creepers?",
      answer: "Minecraft",
    },
    {
      value: 600,
      question: "En 'Among Us', ¿cómo se le dice al que mata a los demás?",
      answer: "El impostor",
    },
    {
      value: 800,
      question: "¿Qué quiere decir 'LOL' en un chat?",
      answer: "Laughing out loud (me río a carcajadas)",
    },
    {
      value: 1000,
      question: "¿Cómo le dicen al protagonista de 'GTA San Andreas'?",
      answer: "CJ (Carl Johnson)",
    },
  ],
  "Farándula": [
    {
      value: 200,
      question: "¿Cómo se llama la esposa de Lionel Messi?",
      answer: "Antonela Roccuzzo",
    },
    {
      value: 400,
      question: "¿Qué actor le pegó una cachetada a Chris Rock en los Oscar?",
      answer: "Will Smith",
    },
    {
      value: 600,
      question: "¿Qué diva argentina preguntó en su programa si un dinosaurio estaba vivo?",
      answer: "Susana Giménez",
    },
    {
      value: 800,
      question: "¿Qué streamer español organiza 'La Velada del Año'?",
      answer: "Ibai Llanos",
    },
    {
      value: 1000,
      question: "¿De qué banda salió Harry Styles?",
      answer: "One Direction",
    },
  ],
  "Argentinadas": [
    {
      value: 200,
      question: "¿Qué comida se come los 29 de cada mes?",
      answer: "Ñoquis",
    },
    {
      value: 400,
      question: "¿Cuál es la carta más fuerte del truco?",
      answer: "El ancho de espada",
    },
    {
      value: 600,
      question: "¿Cuál es el apellido de la familia de 'Casados con Hijos'?",
      answer: "Argento",
    },
    {
      value: 800,
      question: "En 'Esperando la carroza', ¿cuántas empanadas les habían sobrado?",
      answer: "Tres",
    },
    {
      value: 1000,
      question: "¿Qué pájaro aparece en el billete de 1000 pesos con animales?",
      answer: "El hornero",
    },
  ],
  "Completá el Refrán": [
    {
      value: 200,
      question: "'Más vale pájaro en mano que…'",
      answer: "Cien volando",
    },
    {
      value: 400,
      question: "'A caballo regalado…'",
      answer: "No se le miran los dientes",
    },
    {
      value: 600,
      question: "'Camarón que se duerme…'",
      answer: "Se lo lleva la corriente",
    },
    {
      value: 800,
      question: "'No por mucho madrugar…'",
      answer: "Amanece más temprano",
    },
    {
      value: 1000,
      question: "'El que se quemó con leche…'",
      answer: "Ve una vaca y llora",
    },
  ],
  "Marcas y Logos": [
    {
      value: 200,
      question: "¿Qué marca tiene una manzana mordida como logo?",
      answer: "Apple",
    },
    {
      value: 400,
      question: "¿Qué marca de ropa tiene un cocodrilo como logo?",
      answer: "Lacoste",
    },
    {
      value: 600,
      question: "¿Cómo se llama el payaso de McDonald's?",
      answer: "Ronald McDonald",
    },
    {
      value: 800,
      question: "¿Qué marca de autos tiene cuatro anillos en el logo?",
      answer: "Audi",
    },
    {
      value: 1000,
      question: "¿De qué país es la marca LEGO?",
      answer: "Dinamarca",
    },
  ],
  "Héroes y Villanos": [
    {
      value: 200,
      question: "¿Qué bicho picó a Peter Parker para convertirlo en superhéroe?",
      answer: "Una araña",
    },
    {
      value: 400,
      question: "¿Cómo se llama la ciudad de Batman?",
      answer: "Ciudad Gótica (Gotham)",
    },
    {
      value: 600,
      question: "¿Qué piedra verde debilita a Superman?",
      answer: "La kryptonita",
    },
    {
      value: 800,
      question: "¿De qué país ficticio es rey Pantera Negra?",
      answer: "Wakanda",
    },
    {
      value: 1000,
      question: "¿De qué metal es el escudo del Capitán América?",
      answer: "Vibranio",
    },
  ],
  "Cuerpo Humano": [
    {
      value: 200,
      question: "¿Qué parte del cuerpo te duele si tenés jaqueca?",
      answer: "La cabeza",
    },
    {
      value: 400,
      question: "¿Con qué parte de la boca sentís los sabores?",
      answer: "La lengua",
    },
    {
      value: 600,
      question: "¿Qué te sacan de urgencia si se inflama y podés vivir sin eso?",
      answer: "El apéndice",
    },
    {
      value: 800,
      question: "¿Cuántos dientes tiene un adulto, contando las muelas de juicio?",
      answer: "32",
    },
    {
      value: 1000,
      question: "¿Cuál es el órgano más grande del cuerpo?",
      answer: "La piel",
    },
  ],
  "Nostalgia 2000": [
    {
      value: 200,
      question: "¿Qué jueguito clásico traían los Nokia, con un bicho que crecía al comer?",
      answer: "La viborita (Snake)",
    },
    {
      value: 400,
      question: "¿Qué mascota virtual con forma de huevito había que alimentar?",
      answer: "El Tamagotchi",
    },
    {
      value: 600,
      question: "En MSN Messenger, ¿cómo se llamaba lo que hacía temblar la ventana?",
      answer: "El zumbido",
    },
    {
      value: 800,
      question: "¿En qué red social se subía una foto por día y te firmaban abajo?",
      answer: "Fotolog",
    },
    {
      value: 1000,
      question: "Nombrá un programa que se usaba para bajar música gratis (y virus)",
      answer: "Ares, eMule, Kazaa, LimeWire, Napster…",
    },
  ],
  "Preguntas Tramposas": [
    {
      value: 200,
      question: "¿Qué pesa más: un kilo de plumas o un kilo de plomo?",
      answer: "Pesan lo mismo",
    },
    {
      value: 400,
      question: "¿Qué cosa se hace más grande cuanto más le sacás?",
      answer: "Un pozo",
    },
    {
      value: 600,
      question: "Algunos meses tienen 31 días. ¿Cuántos tienen 28?",
      answer: "Todos (los 12)",
    },
    {
      value: 800,
      question: "En una carrera pasás al que va segundo. ¿En qué puesto quedás?",
      answer: "Segundo",
    },
    {
      value: 1000,
      question: "El papá de Ana tiene cinco hijas: Lala, Lele, Lili, Lolo y… ¿quién?",
      answer: "Ana",
    },
  ],
  "Historia sin Drama": [
    {
      value: 200,
      question: "¿Con qué animal de madera engañaron los griegos a los troyanos?",
      answer: "Un caballo",
    },
    {
      value: 400,
      question: "¿Quién fue el primer hombre en pisar la Luna?",
      answer: "Neil Armstrong",
    },
    {
      value: 600,
      question: "¿Qué famoso muro cayó en 1989?",
      answer: "El Muro de Berlín",
    },
    {
      value: 800,
      question: "¿Qué reina de Egipto tuvo romances con Julio César y Marco Antonio?",
      answer: "Cleopatra",
    },
    {
      value: 1000,
      question: "¿Qué volcán tapó de ceniza a la ciudad de Pompeya?",
      answer: "El Vesubio",
    },
  ],
};

// ═══════════════════════════════════════════════════════════════
// ⚡ BANCO DE PREGUNTAS — MODO RELÁMPAGO (clásico)
// (Respuesta corta. No repetir preguntas del banco QUESTIONS.)
// ═══════════════════════════════════════════════════════════════
export const LIGHTNING_QUESTIONS = [
  // — Cine y series —
  { question: "¿Cómo se llama el mago con una cicatriz en forma de rayo?", answer: "Harry Potter" },
  { question: "¿Cómo se llama el papá de Luke Skywalker?", answer: "Darth Vader (Anakin)" },
  { question: "¿Qué animal es King Kong?", answer: "Un gorila" },
  { question: "¿De qué color es Shrek?", answer: "Verde" },
  { question: "¿Quién es el mejor amigo de Shrek?", answer: "Burro" },
  { question: "¿Qué actor hace de Terminator?", answer: "Arnold Schwarzenegger" },
  { question: "¿Qué actor hace de Rocky?", answer: "Sylvester Stallone" },
  { question: "¿Cómo se llama el novio de Barbie?", answer: "Ken" },
  { question: "¿Cómo se llama la hija rara de los Addams?", answer: "Merlina (Wednesday)" },
  { question: "¿Qué nene de la tele mexicana se mete en un barril?", answer: "El Chavo del 8" },

  // — Dibujitos y juegos —
  { question: "¿Qué animal es Bugs Bunny?", answer: "Un conejo" },
  { question: "¿Cómo se llama el gato que persigue a Jerry?", answer: "Tom" },
  { question: "¿Cómo se llama el bebé de los Simpson?", answer: "Maggie" },
  { question: "¿Qué clase de pájaro es el Pájaro Loco?", answer: "Un pájaro carpintero" },
  { question: "¿Qué Pokémon es amarillo y tira rayos?", answer: "Pikachu" },
  { question: "¿De qué color son los Pitufos?", answer: "Azules" },
  { question: "¿Cómo se llama el perro de Mickey?", answer: "Pluto" },
  { question: "¿Qué come Popeye para tener fuerza?", answer: "Espinaca" },
  { question: "¿De qué color es Sonic?", answer: "Azul" },

  // — Música y famosos —
  { question: "¿De qué país es Bad Bunny?", answer: "Puerto Rico" },
  { question: "¿De qué país eran los Beatles?", answer: "Inglaterra" },
  { question: "¿Qué cantante hizo 'Gasolina'?", answer: "Daddy Yankee" },
  { question: "¿Quién canta 'La Camisa Negra'?", answer: "Juanes" },
  { question: "¿Cómo se llama la expareja de Shakira, exdefensor del Barcelona?", answer: "Gerard Piqué" },
  { question: "¿Cuántas cuerdas tiene una guitarra común?", answer: "6" },
  { question: "¿Qué ritmo hizo famoso a Rodrigo 'el Potro'?", answer: "El cuarteto" },
  { question: "¿Qué conductora argentina es famosa por sus almuerzos en la tele?", answer: "Mirtha Legrand" },

  // — Comida —
  { question: "¿De qué país es la pizza?", answer: "Italia" },
  { question: "¿De qué país son los tacos?", answer: "México" },
  { question: "¿Qué fruta seca es una pasa?", answer: "Una uva" },
  { question: "¿Con qué se hacen las papas fritas? ¡Rápido!", answer: "Con papas" },
  { question: "¿Qué gaseosa se mezcla con el fernet?", answer: "Coca (cola)" },
  { question: "¿Qué hay dentro de un alfajor clásico?", answer: "Dulce de leche" },
  { question: "¿De qué animal sale el jamón?", answer: "Del cerdo" },
  { question: "¿Qué insecto hace la miel?", answer: "La abeja" },

  // — Animales —
  { question: "¿Cuál es el animal más alto del mundo?", answer: "La jirafa" },
  { question: "¿Cuál es el animal más grande del mundo?", answer: "La ballena azul" },
  { question: "¿Qué animal es famoso por cambiar de color?", answer: "El camaleón" },
  { question: "¿Qué comen los pandas?", answer: "Bambú" },
  { question: "¿Cómo se llama la cría de la vaca?", answer: "Ternero" },
  { question: "¿Qué animal tiene trompa?", answer: "El elefante" },
  { question: "¿Qué animal lleva a su cría en una bolsa y salta?", answer: "El canguro" },

  // — Mundo —
  { question: "¿En qué ciudad está la Torre Eiffel?", answer: "París" },
  { question: "¿En qué país está Machu Picchu?", answer: "Perú" },
  { question: "¿En qué país están las pirámides de Guiza?", answer: "Egipto" },
  { question: "¿En qué ciudad está la Estatua de la Libertad?", answer: "Nueva York" },
  { question: "¿Qué país tiene forma de bota?", answer: "Italia" },
  { question: "¿Cuál es el planeta más grande del sistema solar?", answer: "Júpiter" },
  { question: "¿Cuál es el océano más grande?", answer: "El Pacífico" },
  { question: "¿Qué idioma se habla en Brasil?", answer: "Portugués" },
  { question: "¿Cuál es la capital de Uruguay?", answer: "Montevideo" },

  // — Fútbol y deportes —
  { question: "¿Cuántos jugadores por equipo hay en una cancha de fútbol 11?", answer: "11" },
  { question: "¿A qué selección le ganó Argentina la final de Qatar 2022?", answer: "Francia" },
  { question: "¿Cómo le dicen al arquero Emiliano Martínez?", answer: "Dibu" },
  { question: "¿Cómo se llama el estadio de Boca?", answer: "La Bombonera" },
  { question: "¿De qué país es Cristiano Ronaldo?", answer: "Portugal" },
  { question: "¿Qué deporte juega Rafa Nadal?", answer: "Tenis" },
  { question: "¿Cuántos anillos tiene el logo de los Juegos Olímpicos?", answer: "5" },

  // — Un poco de todo —
  { question: "¿Qué color sale si mezclás azul y amarillo?", answer: "Verde" },
  { question: "¿Cuántos colores se dice que tiene el arcoíris?", answer: "7" },
  { question: "¿Cuántos lados tiene un hexágono?", answer: "6" },
  { question: "¿Cómo se llamaba antes la red social X?", answer: "Twitter" },
  { question: "¿Qué personaje de Quino odia la sopa?", answer: "Mafalda" },
  { question: "¿Qué significa 'WC' en un cartel?", answer: "Baño (water closet)" },
  { question: "¿Cuántas cartas se reparten a cada jugador en el truco?", answer: "3" },
  { question: "¿Qué pierde Cenicienta a la medianoche?", answer: "Un zapatito de cristal" },
  { question: "¿Qué le crece a Pinocho cuando miente?", answer: "La nariz" },
  { question: "¿Qué país le regaló la Estatua de la Libertad a Estados Unidos?", answer: "Francia" },
];

// ═══════════════════════════════════════════════════════════════
// 🎯 PREGUNTAS DE ESTIMACIÓN — respuestas numéricas (clásico)
// ═══════════════════════════════════════════════════════════════
export const ESTIMATION_QUESTIONS = [
  // — Cine, tele y música —
  { question: "¿Cuántas temporadas tiene 'Friends'?", answer: 10 },
  { question: "¿Cuántas películas tiene la saga principal de Harry Potter?", answer: 8 },
  { question: "¿En qué año se estrenó la película 'Titanic'?", answer: 1997 },
  { question: "¿En qué año se estrenó la primera 'Toy Story'?", answer: 1995 },
  { question: "¿En qué año salió 'Despacito'?", answer: 2017 },
  { question: "¿En qué año nació Shakira?", answer: 1977 },
  { question: "¿En qué año nació Mirtha Legrand?", answer: 1927 },
  { question: "¿En qué año empezó el primer 'Gran Hermano' de Argentina?", answer: 2001 },

  // — Tecnología y juegos —
  { question: "¿En qué año salió a la venta el primer iPhone?", answer: 2007 },
  { question: "¿En qué año se creó YouTube?", answer: 2005 },
  { question: "¿Cuántos Pokémon había en la primera generación?", answer: 151 },
  { question: "¿Cuántas casillas tiene un tablero de ajedrez?", answer: 64 },
  { question: "¿Cuántas cartas tiene un mazo de póker, sin comodines?", answer: 52 },
  { question: "¿Cuántas teclas tiene un piano?", answer: 88 },

  // — Animales y cuerpo —
  { question: "¿Cuántos huesos tiene un adulto?", answer: 206 },
  { question: "¿Cuántos meses dura, más o menos, el embarazo de una elefanta?", answer: 22 },
  { question: "¿Cuántas horas por día duerme, más o menos, un koala?", answer: 20 },
  { question: "¿Cuántos huesos tiene el cuello de una jirafa?", answer: 7 },
  { question: "¿Hace cuántos millones de años se extinguieron los dinosaurios?", answer: 66 },

  // — Lugares y récords —
  { question: "¿Cuántos metros mide el Obelisco de Buenos Aires?", answer: 67 },
  { question: "¿Cuántos metros mide el edificio más alto del mundo, el Burj Khalifa?", answer: 828 },
  { question: "¿Cuántos metros de altura tiene el Everest?", answer: 8849 },
  { question: "¿Cuántos kilómetros hay, más o menos, entre Buenos Aires y Mar del Plata por ruta?", answer: 400 },
  { question: "¿En qué año se hundió el Titanic?", answer: 1912 },

  // — Fútbol —
  { question: "¿Cuántos goles hizo Messi en el Mundial de Qatar 2022?", answer: 7 },
  { question: "¿En qué año nació Diego Maradona?", answer: 1960 },
  { question: "¿Cuántos años tenía Messi cuando ganó el Mundial de Qatar?", answer: 35 },
];
