# Dame la Pasta — Web Game

## Resumen del proyecto

Réplica web del concurso "Dame la Pasta" de Ibai Llanos. Juego de trivia multijugador en tiempo real con sistema de pulsador (buzzer). Los jugadores se unen con un código de sala, eligen categorías por turnos desde un tablero (6 columnas × 5 filas), y compiten pulsando un botón para responder primero. El host decide si la respuesta es correcta. Todo sincronizado en tiempo real via Firebase.

---

## Stack técnico

- **HTML + CSS + JS puro** — sin frameworks, sin build steps. El HTML está en `index.html`, los estilos en `styles.css`, y la lógica separada en módulos ES6 en `js/`
- **Firebase Realtime Database** — backend gratuito para sincronización en tiempo real vía WebSockets (reemplazable via DAO)
- **Firebase SDK** — cargado desde CDN como módulo ES6
- **GitHub Pages** — repositorio `dame-la-pasta`, Pages habilitado desde rama `main`

---

## Estructura del proyecto

```
dame-la-pasta/
├── index.html                    ← estructura HTML y pantallas
├── styles.css                    ← estilos globales
├── sw.js                         ← service worker (caché del shell de la app)
├── database.rules.json           ← reglas de Firebase para pegar en la consola
├── js/
│   ├── firebase.config.example.js  ← plantilla de credenciales (versionada)
│   ├── firebase.config.js          ← credenciales reales (en .gitignore)
│   ├── firebase.js                 ← DAO + implementación Firebase
│   ├── logica.js                   ← funciones puras (reglas, rebote, ronda final, premios)
│   ├── shuffle.js                  ← única mezcla del proyecto (Fisher-Yates)
│   ├── historial.js                ← qué ya se jugó en este dispositivo (localStorage)
│   ├── games/dame-la-main/index.js ← trivia: render y handlers
│   ├── games/info.js               ← textos del INFO (cómo se juega) de cada juego
│   └── preguntas.js                ← pool de categorías y banco de preguntas
└── README.md
```

---

## INFO de cada juego

`js/games/info.js` exporta `GAME_INFO[gameType]` (`icono`, `titulo`, `descripcion`, `pasos`). Un único modal `#modal-info` se llena desde `abrirInfo(gameType)` en `main.js`. Se abre con el `ⓘ` de cada tarjeta del selector (`.info-btn`, no selecciona la tarjeta) y con el botón flotante `#btn-info-juego`, visible dentro de la sala y que usa `state.gameType`. Al agregar un juego nuevo, agregar su entrada en `GAME_INFO` y su `.info-btn` en `index.html`.

---

## Modo extra: ¿Qué número soy? (`numero-main`)

Juego alternativo seleccionable al crear la sala (`gameType: "numero-main"`). Código en `js/games/numero-main/` (`logica.js` puro + `index.js` con render, handlers y DAO inline, igual que `quien-es-main`).

- **Rango de números** (`numeroRange: "chico" | "grande"`, se elige al crear la sala y el host puede cambiarlo entre rondas; salas sin el campo = `chico`). `chico`: 1–99. `grande`: cifras redondas de 100 a 100 millones pensadas como plata ("¿me alcanza para un auto?"), sorteadas log-uniforme (igual de probable 4.500 que 72.000.000) y redondeadas a 2 cifras significativas, sin armar un pool (`assignBigNumbers`). Se muestran con punto de miles (`formatNumero`). El cambio de rango aplica desde la próxima ronda que se reparta: cada ronda guarda su rango en `numeroRound.range` y el display usa ese, no `numeroRange`.
- Cada jugador recibe un número distinto dentro de la ronda. Lo ve gigante en su pantalla (vertical, subrayado para distinguir 6/9) tras tocar una **cobertura** local y una cuenta regresiva de 3s ("¡Dá vuelta el celular!"); lo muestran a los demás sin mirarlo.
- Las preguntas y respuestas ocurren en voz alta; la app **no maneja turnos de pregunta**.
- El host marca quién adivinó (hoja "¿Quién adivinó?"): 300/200/100 puntos por orden de acierto. "Nueva ronda" reparte números nuevos; "Terminar" va al podio.
- Datos: `numeroRange`, `numeroRoundNumber` y `numeroRound: { numbers: {pid: n}, guessed: {pid: {position, points}}, range }`.
- El estado de la cobertura y de la hoja es solo local (no va a Firebase). Wake Lock mantiene la pantalla encendida mientras el número está visible.

---

## Modo extra: ¿Qué tipo soy? (`tipo-main`)

Juego alternativo (`gameType: "tipo-main"`), clon de `numero-main` con categorías de persona en lugar de números. Código en `js/games/tipo-main/` (`palabras.js` con el banco `PALABRAS_TIPO`, `logica.js` puro, `index.js` con render, handlers y DAO inline).

- `palabras.js` ordena el banco en `PALABRAS_SUAVES` y `PALABRAS_PICANTES` (sexo, drogas, físico, religión…); siempre se reparte la unión, `PALABRAS_TIPO`. No hay selector de tono.
- Cada jugador recibe una categoría distinta ("Falopero", "Infieles", "Hincha de Boca"…) que muestra a los demás sin mirarla (misma cobertura + cuenta regresiva de 3s + Wake Lock que `numero-main`). Pregunta en voz alta: "¿Maradona entra en mi categoría?".
- `assignPalabras` evita repetir las categorías de la ronda anterior.
- El host marca quién adivinó (300/200/100 por orden, reutiliza `pointsForPosition` de `numero-main`). "Nueva ronda" reparte categorías nuevas; "Terminar" va al podio.
- Datos: `tipoRoundNumber` y `tipoRound: { words: {pid: categoría}, guessed: {pid: {position, points}} }`.
- Reutiliza las clases CSS `numero-*`; solo agrega `.tipo-palabra` y `.tipo-sheet-word`.

---

## ¿Quién es Main? — no repetir famosos

`quienUsed` (raíz de la sala) guarda los famosos ya mostrados en la partida. `_handleSiguiente` lo acumula con `acumularUsados` (+ `shownFamosos(round)`), `pickFamosos(count, exclude)` los evita al repartir y, cuando el pool se agota, se recicla. "Jugar de nuevo" lo borra. No requiere cambios en `database.rules.json`.

---

## Firebase — configuración

### Setup inicial

1. Crear proyecto en [https://console.firebase.google.com](https://console.firebase.google.com)
2. **Realtime Database → Crear base de datos** → modo test
3. **Configuración del proyecto → Agregar app → Web** → copiar `firebaseConfig`

### Credenciales en el código

Las credenciales viven en `js/firebase.config.js` (excluido del repo vía `.gitignore`). Copiar `js/firebase.config.example.js` como `js/firebase.config.js` y completar los valores:

```javascript
// js/firebase.config.js
export const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "tu-proyecto.firebaseapp.com",
  databaseURL: "https://tu-proyecto-default-rtdb.firebaseio.com",
  projectId: "tu-proyecto",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:xxxxxxxxxxxx",
};
```

### Auth anónima y reglas de seguridad

`firebase.js` hace `signInAnonymously()` al cargar y expone `GameDAO.ready()` (se resuelve cuando el login terminó, bien o mal, o a los 4s). `main.js` lo espera antes de la primera operación (crear, unirse, auto-reconexión). Si el proveedor anónimo no está habilitado en la consola, el login falla con un warning y el juego sigue funcionando con reglas abiertas.

Las reglas viven en `database.rules.json` (se pegan a mano en la consola; requieren **Authentication → Sign-in method → Anónimo** habilitado):

```json
{
  "rules": {
    ".read": false,
    ".write": false,
    "rooms": {
      "$roomCode": {
        ".read": "auth != null",
        ".write": "auth != null && $roomCode.matches(/^[A-HJ-NP-Z2-9]{6}$/) && (!data.exists() || !newData.exists() || now - data.child('createdAt').val() < 86400000)",
        ".validate": "newData.hasChildren(['createdAt', 'hostId', 'status'])",
        "createdAt": {
          ".validate": "newData.isNumber() && newData.val() <= now"
        },
        "status": {
          ".validate": "newData.isString() && newData.val().matches(/^(lobby|playing|finished)$/)"
        },
        "hostId": {
          ".validate": "newData.isString() && newData.parent().child('players').child(newData.val()).exists()"
        },
        "selectorIndex": {
          ".validate": "newData.isNumber() && newData.val() >= 0"
        },
        "players": {
          "$playerId": {
            ".validate": "newData.hasChildren(['name'])",
            "name": {
              ".validate": "newData.isString() && newData.val().length > 0 && newData.val().length <= 30"
            },
            "score": {
              ".validate": "newData.isNumber() && newData.val() >= -1000000 && newData.val() <= 1000000"
            },
            "connected": {
              ".validate": "newData.isBoolean()"
            },
            "$other": {
              ".validate": false
            }
          }
        }
      }
    }
  }
}
```

- Exigen `auth != null`, código de sala con formato válido y sala de menos de 24h (`createdAt` lo pone `GameDAO.createRoom` con `serverTimestamp()`).
- Validan forma y tipos: `status`, `hostId` (tiene que ser un jugador existente), y que cada jugador solo tenga `name`, `score` y `connected`. **Si se agrega un campo nuevo a `players/{pid}`, hay que agregarlo a las reglas.**
- **No** impiden que un jugador autenticado se cambie el puntaje: varios modos escriben puntajes desde clientes que no son el host (el ladrón aplica la penalidad del robo; en Pictionary cada jugador suma su acierto). Restringirlo al host requiere mover esos puntos al host o a Cloud Functions.

### Import del SDK

```javascript
// js/firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getDatabase,
  ref,
  set,
  get,
  onValue,
  update,
  runTransaction,
  serverTimestamp,
  onDisconnect,
  increment,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
```

`increment()` se usa para **todos los cambios de puntaje** (suma atómica en el servidor): nunca leer el score y escribir la suma, porque dos escrituras simultáneas (ej. un robo mientras el host juzga) se pisan. `serverTimestamp()` se usa en todos los campos `openedAt` para sincronizar los timers con el reloj del servidor en lugar del reloj local del cliente. `onDisconnect` se usa para marcar automáticamente `connected: false` cuando un jugador pierde la conexión.

---

## Sistema de salas — solo por código

**No hay listado de salas.** Para unirse hay que conocer el código. Esto elimina la necesidad de contraseñas.

```javascript
function generateRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sin 0,O,1,I (ambiguos)
  let code = "";
  for (let i = 0; i < 6; i++)
    code += chars[Math.floor(Math.random() * chars.length)];
  return code; // ej: "K7XP2M"
}
```

### Flujo de sala

1. **Crear sala**: el host genera el código → aparece en pantalla grande para compartir
2. **Unirse**: los jugadores ingresan el código y su nombre → si la sala existe y está en lobby, entran
3. **Lobby**: todos ven quién se va uniendo en tiempo real
4. **Solo el host puede iniciar** la partida (botón "¡Empezar!" solo visible para el host)
5. **En juego**: sincronización total
6. **Fin**: pantalla de resultados para todos

---

## Roles

### Host (creador de la sala)

El primer jugador que crea la sala es el **host**. Su `playerId` se guarda en `rooms/{roomCode}/hostId`. El host:

- Es el único que puede **iniciar** la partida desde el lobby
- Ve un botón especial **"✓ Correcto" / "✗ Incorrecto"** después de que el respondedor dice su respuesta (los demás no lo ven)
- Puede **saltear una pregunta** si nadie responde o si hay algún problema
- También es un jugador normal que puede buzzear y ganar puntos

### Jugadores

- Toman turnos para **seleccionar la categoría** del tablero (rotación secuencial)
- Todos pueden **buzzear** en cualquier pregunta, incluyendo el selector de turno
- El que buzzea dice su respuesta en voz alta y toca "Mostrar respuesta"

---

## Identidad del jugador (sin autenticación)

```javascript
// playerId persiste en localStorage para permitir reconexión tras cerrar pestaña/navegador.
let myPlayerId = localStorage.getItem("playerId");
if (!myPlayerId) {
  myPlayerId = "p_" + Date.now().toString(36); // ej: "p_lk3j2h"
  localStorage.setItem("playerId", myPlayerId);
}

// Al unirse, guardar también si es host
const isHost = myPlayerId === state.hostId;
```

---

## Tablero — 6 categorías × 5 valores

El tablero tiene **6 columnas** (categorías) y **5 filas** de puntos: **200, 400, 600, 800, 1000**.

A mayor valor, mayor dificultad de la pregunta.

### Pool de categorías

Al crear la sala, se seleccionan **6 categorías al azar** del pool. El pool debe tener al menos **12 categorías** para garantizar variedad. Se guardan las 6 elegidas en Firebase (`rooms/{roomCode}/categories`) para que todos los clientes muestren el mismo tablero.

```javascript
// Pool de categorías disponibles (mínimo 12)
const CATEGORY_POOL = [
  "Trota Mundos", // geografía mundial
  "Historia Pura", // historia general
  "El Copión", // preguntas de cultura pop / series / cine
  "Bajo Presión", // preguntas con doble trampa
  "Cultura Musical", // música en español e internacional
  "El Fan de la Velada", // Ibai, Twitch, streaming en español
  "Pies de Plomo", // fútbol
  "Mente Maestra", // ciencia y tecnología
  "La Gran Pantalla", // películas y series
  "Tierra y Mar", // naturaleza y geografía física
  "Costumbres del Mundo", // cultura y tradiciones
  "De Aquí y de Allá", // España y Argentina específicamente
  "En Boca de Todos", // personajes famosos
  "Números que Hablan", // estadísticas y récords deportivos
];

function pickRandomCategories(pool, count = 6) {
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
```

### Banco de preguntas

Las preguntas **no se guardan en Firebase**, viven en el JS local de cada cliente. Se identifican por `{ category, value }`.

```javascript
/* 📝 EDITA AQUÍ LAS PREGUNTAS */
const QUESTIONS = {
  "Trota Mundos": [
    {
      value: 200,
      question: "¿Cuál es la capital de Australia?",
      answer: "Canberra",
    },
    {
      value: 400,
      question: "¿En qué país está el río Amazonas?",
      answer: "Brasil (aunque pasa por Perú y Colombia)",
    },
    { value: 600, question: "¿Cuántos países tiene África?", answer: "54" },
    {
      value: 800,
      question: "¿Cuál es el país más grande del mundo?",
      answer: "Rusia",
    },
    {
      value: 1000,
      question:
        "¿Cuál es la ciudad más austral del mundo habitada permanentemente?",
      answer: "Puerto Williams, Chile",
    },
  ],
  // ... una entrada por cada categoría del CATEGORY_POOL
};
```

**Notas sobre el banco de preguntas:**

- Cada categoría del pool debe tener exactamente **5 preguntas**, una por valor (200 a 1000)
- Las preguntas son de **respuesta abierta** (no múltiple choice) — el jugador responde en voz alta
- Solo se guarda el `answer` para mostrarlo cuando el respondedor hace clic en "Mostrar respuesta"
- El host evalúa si la respuesta es correcta basándose en el `answer` visible para todos tras revelar

### Tono de las preguntas

Es un juego entre amigos: **cultura general entretenida**, no examen. El banco activo es `js/preguntas.classic.js` (cine, series, música, memes, comida, animales, nostalgia, refranes, preguntas tramposas…). Evitar fechas, próceres y datos de manual; 200 la sabe cualquiera y 1000 hace pensar, pero sigue siendo algo conocido.

### Público objetivo

España y Argentina. Las preguntas deben mencionar: La Liga y Liga Argentina, selecciones nacionales, artistas en español (reggaeton, flamenco, rock argentino), historia de ambos países, figuras del streaming en español (Ibai Llanos, etc.).

---

## Estructura de datos en Firebase

```javascript
{
  "rooms": {
    "K7XP2M": {
      "createdAt": 1712000000000,
      "hostId": "p_lk3j2h",
      "status": "lobby",           // "lobby" | "playing" | "finished"

      // Categorías elegidas al azar al crear la sala (6 elementos)
      "categories": ["Trota Mundos", "Cultura Musical", "Pies de Plomo",
                     "El Copión", "Mente Maestra", "De Aquí y de Allá"],

      // Jugadores: clave = playerId
      "players": {
        "p_lk3j2h": { "name": "Agustín", "score": 0,   "connected": true },
        "p_abc123":  { "name": "Marcos",  "score": 400, "connected": true },
        "p_xyz789":  { "name": "Sofía",   "score": 200, "connected": true }
      },

      // Orden de turnos para SELECCIONAR categoría (orden de llegada)
      "playerOrder": ["p_lk3j2h", "p_abc123", "p_xyz789"],

      // Índice del jugador que elige categoría en este turno
      "selectorIndex": 0,

      // Celdas ya jugadas: board[categoria][valor] = true/false
      "board": {
        "Trota Mundos":    { "200": true, "400": false, "600": false, "800": false, "1000": false },
        "Cultura Musical": { "200": false, "400": false, "600": false, "800": false, "1000": false }
        // ... una entrada por categoría activa
      },

      // Pregunta activa (null = estamos en el tablero)
      "currentQuestion": {
        "category": "Trota Mundos",
        "value": 200,
        "openedAt": 1712000030000   // timestamp para buzzer timeout
      },

      // Buzzer: quién tocó primero (null = nadie todavía)
      "buzzer": {
        "playerId": "p_abc123",
        "timestamp": 1712000031500,   // hora (servidor) en que tomó el turno → arranca su ventana de 10s
        "revealed": true,             // opcional: lo setea revealAnswer; bloquea robos
        "stolenFrom": ["p_old"],      // opcional: quienes ya perdieron el turno en esta pregunta
        "lastSteal": { "from": "p_old", "to": "p_abc123", "penalty": 200 } // opcional: último robo
      },

      // Estado de la respuesta
      // "waiting_buzz"   → pregunta abierta, esperando que alguien buzzee
      // "waiting_answer" → alguien buzzeó, esperando que diga su respuesta
      // "answer_revealed"→ se mostró la respuesta, host decide
      // "judged"         → host decidió, mostrando resultado
      "questionPhase": "waiting_buzz",

      // Resultado de la pregunta (null mientras no se juzgó)
      "questionResult": {
        "responderId": "p_abc123",
        "correct": true,
        "pointsDelta": 200
      }
    }
  }
}
```

---

## Mecánicas del juego — flujo detallado

### 1. Selección de categoría (turno rotativo)

- Solo el jugador en `playerOrder[selectorIndex]` puede **tocar el tablero**
- Los demás ven el tablero pero no pueden hacer clic (cursor `not-allowed`, opacidad reducida)
- El selector elige una celda (categoría + valor) → esto escribe en `currentQuestion` y pone `questionPhase: "waiting_buzz"`
- El turno de **selección** rota al siguiente jugador DESPUÉS de que la pregunta se resuelva completamente

### 2. Buzzer — todos compiten

Cuando `questionPhase === "waiting_buzz"`:

- **Todos los jugadores** (incluyendo el selector) ven un botón GRANDE de pulsador en la parte inferior de la pantalla
- El botón dice "🔔 ¡PULSA!" con animación palpitante
- El primero en tocar escribe en `buzzer` usando una **transacción Firebase** para evitar condición de carrera:

```javascript
async function pressBuzzer() {
  const buzzerRef = ref(db, `rooms/${roomCode}/buzzer`);

  await runTransaction(buzzerRef, (currentValue) => {
    if (currentValue !== null) return; // ya buzzeó alguien, abortar
    return { playerId: myPlayerId, timestamp: Date.now() };
  });

  // Si la transacción tuvo éxito, también actualizar la fase
  // (solo el ganador de la transacción llegará acá porque runTransaction
  //  llama al callback repetidamente hasta que no hay conflicto)
  await update(ref(db, `rooms/${roomCode}`), {
    questionPhase: "waiting_answer",
  });
}
```

- Cuando `buzzer` se actualiza en Firebase, todos los clientes re-renderizan: destacar al jugador que buzzeó, deshabilitar el botón para los demás
- El que buzzeó ve el mensaje: **"¡Dijiste que sabés! Decí tu respuesta en voz alta y tocá 'Mostrar respuesta'"**

### 3. El respondedor dice su respuesta

- Solo el jugador que buzzeó (`buzzer.playerId`) ve el botón **"👁 Mostrar respuesta"**
- Al tocarlo: se actualiza `questionPhase: "answer_revealed"` → todos los dispositivos muestran la respuesta correcta
- No hay timer estricto para esta fase (el jugador ya dijo su respuesta en voz alta)

### 3b. Robo de respuesta

- Pasados **10s** (`STEAL_AFTER_MS`) desde que alguien tomó el turno (`buzzer.timestamp`, hora del servidor vía `GameDAO.serverNow()`), cualquier otro jugador ve **"🖐 ¡ROBAR!"** y puede tomar el turno de respuesta.
- Al **robado** se le resta la mitad del valor de la pregunta (en bonus x2, la mitad de `value*2`) — `stealPenalty`.
- El **ladrón** queda como respondedor normal (el juicio del host no cambia) y tiene sus propios 10s: el robo puede encadenarse.
- Quien ya perdió el turno en esa pregunta (`buzzer.stolenFrom`) no puede volver a robar; el que tiene el turno no puede robarse a sí mismo (`canSteal`).
- Solo se puede robar en `questionPhase === "waiting_answer"` y mientras `buzzer.revealed` no esté seteado. `revealAnswer` y `stealBuzzer` son transacciones sobre el nodo `buzzer`, así que solo una de las dos gana.

### 4. El host juzga

- Cuando `questionPhase === "answer_revealed"`, **solo el host** ve dos botones:
  - **✓ Correcto** — suma los puntos al respondedor
  - **✗ Incorrecto** — se resta el valor de la pregunta al puntaje del respondedor (igual que en el juego original)
- El host toca uno → escribe `questionResult` y `questionPhase: "judged"`
- Todos los dispositivos muestran el resultado: quién respondió, si fue correcto, y los puntos

### 5. Timeout del buzzer

Si nadie buzzea en **45 segundos** (calculado desde `currentQuestion.openedAt`):

- El host ve un botón adicional: **"⏭ Nadie respondió — siguiente"**
- Alternativamente, el cliente del host auto-detecta el timeout y puede avanzar
- La pregunta se marca como jugada (`board[cat][val] = true`) pero nadie gana puntos

### 5b. Reglas extra (opcionales, se eligen al crear la sala)

Viven en `rules: { rebote, ganadorElige, finalApuesta }` y se leen con `getRules(s)` (`logica.js`). Las salas sin el campo se comportan como siempre (todo apagado). "Jugar de nuevo" las conserva.

- **↩️ Rebote** (`rebote`): si el host marca incorrecto y queda alguien que pueda responder (`reboundCandidates`), en vez de `judgeAnswer` se llama `GameDAO.reboundQuestion`: el que falló pierde los puntos, se limpia el `buzzer`, la fase vuelve a `waiting_buzz` con `openedAt` nuevo, y la celda **no** se marca. En `currentQuestion` quedan `failed` (quiénes fallaron), `sawAnswer` (quiénes vieron la respuesta) y `lastFail`. `canAttempt(question, pid)` bloquea pulsar y robar a los de ambas listas.
  - Para que el rebote tenga sentido, con esta regla **solo el host ve la respuesta** en `answer_revealed` (el botón del respondedor dice "✋ Ya respondí"); todos la ven recién en `judged`. Por eso el host que juzgó queda en `sawAnswer` y no puede pulsar en el rebote. Con host + 1 jugador no hay rebote posible.
  - En un rebote el host ve "Nadie respondió — siguiente" de inmediato (no espera los 45s).
- **👑 Elige el que acierta** (`ganadorElige`): `nextSelectorIndex(s)` devuelve el índice del que respondió bien (`questionResult.correct`); si nadie acertó, rotación normal. Lo usan `_handleSiguiente` y `_handleSkip`.
- **🎲 Ronda final con apuesta** (`finalApuesta`): cada punto donde la partida terminaría pasa por `_resolveGameOver(s, isGameOver)`; si corresponde, arranca la ronda final (`GameDAO.startFinalRound`) y devuelve `false`. La partida se cierra al terminar la ronda (`endFinalRound` → `status: "finished"`).
  - Pregunta: `pickFinalQuestion` elige la celda sin jugar de mayor valor del tablero; si el tablero se completó, la de 1000 de una categoría del pool que no estaba en juego.
  - Fases (`finalRound.phase`): `announcing` → `betting` (cada uno apuesta de 0 a `maxWager(score)` = su puntaje, o 500 si tiene menos) → `answering` (cada uno escribe su respuesta; barra de 60s solo visual) → `judging` (se revela la respuesta correcta y el host marca ✓/✗ a cada una) → `results`.
  - `finalDeltas` da ±apuesta por jugador; el que apostó y no respondió o no fue corregido, pierde. El host avanza cada fase y puede forzarla si falta alguien (los que no apostaron juegan con 0).
  - Datos: `finalRound: { active, phase, category, value, openedAt, wagers: {pid: n}, answers: {pid: texto}, verdicts: {pid: bool}, deltas: {pid: ±n} }`. Las apuestas están en Firebase pero la UI no las muestra hasta `results`.
  - Overlay `#final-overlay` (reutiliza las clases `estimacion-*`); `render()` le da prioridad sobre relámpago, estimación y pregunta.

### 5c. Premios del podio

Durante la trivia se acumula `stats/{pid}: { buzzes, correct, wrong, streak, bestStreak, steals, stolen, lost }` (lo escriben `pressBuzzer`, `stealBuzzer`, `judgeAnswer`, `reboundQuestion` y `applyFinalResults`, con `increment()`). `computeAwards(stats, playerOrder)` arma los premios que se muestran en `#podio-premios`: ⚡ dedo más rápido, 🔥 mejor racha (mínimo 2), 🖐 el ladrón, 💸 el que más perdió. En empate se listan todos. `createRoom` (y por lo tanto "Jugar de nuevo") borra los stats.

### 6. Avanzar al siguiente turno

Solo el host puede tocar **"Siguiente"** después de que se muestra el resultado. Esto:

- Limpia `currentQuestion`, `buzzer`, `questionPhase`, `questionResult`
- Avanza `selectorIndex` al siguiente jugador (con módulo)
- Verifica si el tablero está completo → cambia `status: "finished"` si corresponde

```javascript
async function nextTurn() {
  const nextSelector = (state.selectorIndex + 1) % state.playerOrder.length;
  const finished = isBoardComplete(state.board, state.categories);

  await update(ref(db, `rooms/${roomCode}`), {
    currentQuestion: null,
    buzzer: null,
    questionPhase: null,
    questionResult: null,
    selectorIndex: nextSelector,
    status: finished ? "finished" : "playing",
  });
}
```

---

## Marcador — barra sticky inferior colapsable

El marcador siempre es visible en la parte inferior de la pantalla como una **barra compacta sticky**. No ocupa espacio del contenido principal y se puede expandir con un toque.

### Estado colapsado (siempre visible)

```
┌──────────────────────────────────────────────────────┐
│  🏆 Agustín 800  •  Marcos 400  •  Sofía 200    ▲   │
└──────────────────────────────────────────────────────┘
```

- Altura fija de ~44px
- Muestra todos los jugadores con nombre abreviado (máx 8 chars) y puntaje
- El jugador activo (selector de turno) tiene su nombre en **dorado**
- El propio jugador tiene un punto `•` o subrayado para identificarse
- Flecha `▲` para expandir

### Estado expandido (overlay desde abajo)

Al tocar la barra, sube un panel (animación slide-up) con:

- Ranking completo: posición, avatar inicial, nombre completo, puntaje
- El jugador que buzzeó o está en turno se resalta
- Botón `▼` para cerrar

```
┌──────────────────────────────────────────────────┐
│          MARCADOR            ▼                   │
│                                                  │
│  🥇  A   Agustín            800 pts             │
│  🥈  M   Marcos             400 pts  ← Tú       │
│  🥉  S   Sofía              200 pts             │
│                                                  │
└──────────────────────────────────────────────────┘
```

### Implementación

```css
.scorebar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 44px;
  background: rgba(10, 10, 26, 0.95);
  border-top: 1px solid #7c3aed;
  display: flex;
  align-items: center;
  padding: 0 16px;
  z-index: 100;
  cursor: pointer;
  transition: height 0.3s ease;
}

.scorebar.expanded {
  height: 240px;
  align-items: flex-start;
  padding-top: 12px;
}
```

El contenido cambia entre vista compacta y expandida con JS al hacer clic en la barra.

---

## Pantallas del juego

### 1. Pantalla de inicio

- Título grande: **"DAME LA PASTA"** con animación de entrada
- Dos opciones principales:
  - **"Crear sala"** → input de nombre → genera código → va al lobby como host
  - **"Unirse"** → input de código (6 chars, auto-mayúsculas) + input de nombre → valida que la sala existe y está en lobby → entra
- Si la sala no existe o ya está en curso: mensaje de error claro

### 2. Lobby

- Código de sala enorme, centrado, con botón **"📋 Copiar"**
- Lista de jugadores que se van uniendo (slide-in en tiempo real)
- Etiqueta **"HOST"** junto al nombre del creador
- Solo el host ve el botón **"¡Empezar partida!"** (habilitado si hay ≥ 1 jugador)
- Los demás ven: **"Esperando que el host inicie..."**

### 3. Tablero

- Grilla **6 columnas × 6 filas** (1 header de categoría + 5 filas de valores)
- Header de categoría en la parte superior de cada columna con nombre abreviado
- Valores 200 / 400 / 600 / 800 / 1000 en dorado, fuente grande (Bebas Neue)
- Celdas ya jugadas: fondo oscuro, sin texto, no clickeables
- Indicador de turno arriba del tablero: **"Turno de Agustín para elegir"** o **"Tu turno — elegí una categoría"**
- Celdas solo clickeables para el selector actual

### 4. Pregunta abierta — fase buzzer

- Fondo oscuro cubre el tablero
- Header con categoría y valor: **"TROTA MUNDOS — 400 PTS"**
- Texto de la pregunta en grande y centrado
- Timer visual opcional (barra que se reduce en 45s) para presionar al resto
- **Botón ENORME de pulsador** en la parte inferior:
  - Color violeta brillante, animación palpitante (pulse animation)
  - Texto: **"🔔 ¡PULSA!"**
  - Al buzzear: se deshabilita para todos, destaca al ganador
- Si ya buzzeó alguien: mostrar **"¡[Nombre] buzzeó primero!"** con efecto de luz
- El que buzzeó ve: **"¡Sos el primero! Decí tu respuesta en voz alta"** + botón **"👁 Mostrar respuesta"**

### 5. Pregunta — respuesta revelada

- Se muestra la respuesta correcta en grande para todos
- El host ve: **"✓ Correcto (+400)"** y **"✗ Incorrecto"** (botones grandes)
- Los demás ven: **"Esperando que el host decida..."**

### 6. Resultado

- Flash verde (correcto) o rojo (incorrecto) en toda la pantalla
- Animación de puntos sumándose al marcador del respondedor
- **Solo el host** ve el botón **"Siguiente ▶"**
- Los demás ven: **"Esperando al host..."**

### 7. Pantalla final

- Confetti CSS animado
- Ranking de jugadores con puntajes finales, destacando al ganador
- Botón **"Jugar de nuevo"** (solo host) — reinicia sin cerrar la sala

---

## DAO — Capa de abstracción de datos

Todo acceso a la base de datos pasa por un objeto `GameDAO`. La lógica del juego **nunca llama directamente** a Firebase (ni a Supabase, ni a PartyKit). Si en el futuro se cambia el backend, solo se reescribe el `GameDAO` y el resto del código no se toca.

### Interfaz del DAO (contrato)

```javascript
// 🗄️ INTERFAZ DEL DAO — esta forma nunca cambia, solo cambia la implementación
const GameDAO = {
  // ── Sala ──────────────────────────────────────────────────────────

  // Se resuelve cuando terminó el login anónimo (nunca rechaza). Esperarlo antes
  // de la primera operación contra la base.
  ready: async () => {},

  // Crea una sala nueva. Devuelve el roomCode. Pisa createdAt con la hora del servidor.
  createRoom: async (roomCode, initialState) => {},

  // Valida que una sala existe y está en lobby. Devuelve true/false.
  roomExists: async (roomCode) => {},

  // Agrega un jugador a una sala existente. Transacción sobre playerOrder:
  // dos jugadores que se unen a la vez no se pisan.
  joinRoom: async (roomCode, playerId, playerData) => {},

  // ── Lobby ─────────────────────────────────────────────────────────

  // El host inicia la partida.
  startGame: async (roomCode) => {},

  // ── Juego ─────────────────────────────────────────────────────────

  // El selector elige una celda del tablero.
  selectQuestion: async (roomCode, category, value) => {},

  // Un jugador toca el pulsador. Devuelve true si ganó la carrera, false si ya había alguien.
  pressBuzzer: async (roomCode, playerId) => {},

  // El respondedor revela la respuesta (todos la ven). Transacción sobre el buzzer:
  // devuelve false si ya no tiene el turno (le robaron) o ya se reveló.
  revealAnswer: async (roomCode, playerId) => {},

  // Un jugador roba el turno de respuesta a expectedFromId y a este se le resta `penalty`.
  // Devuelve true si el robo se concretó.
  stealBuzzer: async (roomCode, thiefId, expectedFromId, penalty) => {},

  // Hora actual estimada del servidor (Date.now() + .info/serverTimeOffset).
  serverNow: () => Date.now(),

  // El host juzga la respuesta.
  // category y value se pasan desde el estado local para evitar un get() extra.
  // bestStreak (opcional): mejor racha del jugador contando este acierto (para los premios).
  judgeAnswer: async (roomCode, responderId, correct, pointsDelta, category, value, bestStreak) => {},

  // El host avanza al siguiente turno.
  nextTurn: async (roomCode, nextSelectorIndex, isGameOver) => {},

  // El host saltea una pregunta sin respuesta.
  skipQuestion: async (roomCode, nextSelectorIndex) => {},

  // Rebote: el respondedor falló; pierde los puntos y la pregunta se reabre.
  // failed / sawAnswer son las listas completas ya actualizadas.
  reboundQuestion: async (roomCode, responderId, pointsDelta, failed, sawAnswer) => {},

  // Ronda final con apuesta.
  startFinalRound: async (roomCode, finalData) => {},
  setFinalPhase: async (roomCode, phase) => {},
  submitFinalWager: async (roomCode, playerId, wager) => {},
  submitFinalAnswer: async (roomCode, playerId, text) => {},
  setFinalVerdict: async (roomCode, playerId, correct) => {},
  applyFinalResults: async (roomCode, deltas) => {},   // suma ±apuesta y pasa a "results"
  endFinalRound: async (roomCode) => {},               // status: "finished"

  // ── Presencia y host ──────────────────────────────────────────────

  // Registra presencia del jugador: Firebase marcará connected=false automáticamente
  // cuando el cliente pierda la conexión (usando onDisconnect).
  setupPresence: async (roomCode, playerId) => {},

  // Transfiere el rol de host a newHostId, solo si el hostId actual es currentHostId.
  // Usa transacción para evitar condición de carrera entre clientes.
  migrateHost: async (roomCode, currentHostId, newHostId) => {},

  // ── Tiempo real ───────────────────────────────────────────────────

  // Suscribe a cambios de la sala. Llama a `callback(gameState)` cada vez que cambia algo.
  // Devuelve una función para cancelar la suscripción.
  subscribe: (roomCode, callback) => {
    return () => {};
  },
};
```

### Implementación con Firebase (por defecto)

```javascript
// 🔥 IMPLEMENTACIÓN FIREBASE — reemplazar este bloque para cambiar de backend
// El resto del código del juego NO se modifica al cambiar de backend.

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getDatabase,
  ref,
  set,
  get,
  update,
  onValue,
  runTransaction,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const roomRef = (code) => ref(db, `rooms/${code}`);

GameDAO.createRoom = async (roomCode, initialState) => {
  await set(roomRef(roomCode), initialState);
  return roomCode;
};

GameDAO.roomExists = async (roomCode) => {
  const snap = await get(roomRef(roomCode));
  return snap.exists() && snap.val().status === "lobby";
};

GameDAO.joinRoom = async (roomCode, playerId, playerData) => {
  const snap = await get(ref(db, `rooms/${roomCode}/playerOrder`));
  const order = snap.val() || [];
  await update(roomRef(roomCode), {
    [`players/${playerId}`]: playerData,
    playerOrder: [...order, playerId],
  });
};

GameDAO.startGame = async (roomCode) => {
  await update(roomRef(roomCode), { status: "playing" });
};

GameDAO.selectQuestion = async (roomCode, category, value) => {
  await update(roomRef(roomCode), {
    currentQuestion: { category, value, openedAt: serverTimestamp() }, // timestamp del servidor
    buzzer: null,
    questionPhase: "waiting_buzz",
    questionResult: null,
  });
};

GameDAO.pressBuzzer = async (roomCode, playerId) => {
  let won = false;
  await runTransaction(ref(db, `rooms/${roomCode}/buzzer`), (current) => {
    if (current !== null) return; // alguien ya buzzeó, abortar
    won = true;
    return { playerId, timestamp: Date.now() };
  });
  if (won) {
    try {
      await update(roomRef(roomCode), { questionPhase: "waiting_answer" });
    } catch (e) {
      // Si el update de fase falla, revertir el buzzer para no dejar el juego trabado
      try { await set(ref(db, `rooms/${roomCode}/buzzer`), null); } catch (_) {}
      throw e;
    }
  }
  return won;
};

GameDAO.revealAnswer = async (roomCode) => {
  await update(roomRef(roomCode), { questionPhase: "answer_revealed" });
};

// category y value vienen del estado local del caller — sin get() extra.
GameDAO.judgeAnswer = async (roomCode, responderId, correct, pointsDelta, category, value) => {
  const snap = await get(ref(db, `rooms/${roomCode}/players/${responderId}/score`));
  const currentScore = snap.val() || 0;
  await update(roomRef(roomCode), {
    [`players/${responderId}/score`]: currentScore + pointsDelta,
    [`board/${category}/${value}`]: true,
    questionResult: { responderId, correct, pointsDelta },
    questionPhase: "judged",
  });
};

GameDAO.nextTurn = async (roomCode, nextSelectorIndex, isGameOver) => {
  await update(roomRef(roomCode), {
    currentQuestion: null,
    buzzer: null,
    questionPhase: null,
    questionResult: null,
    selectorIndex: nextSelectorIndex,
    status: isGameOver ? "finished" : "playing",
  });
};

GameDAO.skipQuestion = async (roomCode, nextSelectorIndex) => {
  const snap = await get(ref(db, `rooms/${roomCode}/currentQuestion`));
  const q = snap.val();
  await update(roomRef(roomCode), {
    [`board/${q.category}/${q.value}`]: true,
    currentQuestion: null,
    buzzer: null,
    questionPhase: null,
    questionResult: null,
    selectorIndex: nextSelectorIndex,
  });
};

// Registra presencia: en cada (re)conexión (.info/connected) re-registra el
// onDisconnect y vuelve a marcar connected=true.
GameDAO.setupPresence = async (roomCode, playerId) => {
  const presenceRef = ref(db, `rooms/${roomCode}/players/${playerId}/connected`);
  onValue(ref(db, ".info/connected"), async (snap) => {
    if (snap.val() !== true) return;
    await onDisconnect(presenceRef).set(false);
    await set(presenceRef, true);
  });
};

// Migra el host solo si hostId sigue siendo currentHostId (evita doble migración).
GameDAO.migrateHost = async (roomCode, currentHostId, newHostId) => {
  await runTransaction(ref(db, `rooms/${roomCode}/hostId`), (hostId) => {
    if (hostId !== currentHostId) return; // ya fue migrado
    return newHostId;
  });
};

GameDAO.subscribe = (roomCode, callback) => {
  const unsubscribe = onValue(roomRef(roomCode), (snap) => {
    callback(snap.val());
  });
  return unsubscribe;
};
```

### Cómo migrar a otro backend

Para cambiar de Firebase a Supabase, PartyKit u otro servicio, solo hay que:

1. Borrar o comentar el bloque **"IMPLEMENTACIÓN FIREBASE"**
2. Escribir un nuevo bloque que implemente las mismas funciones de `GameDAO`
3. El resto del código del juego (lógica, UI, animaciones) no cambia

**Ejemplo: implementación con Supabase Realtime**

```javascript
// 🟢 IMPLEMENTACIÓN SUPABASE — reemplaza el bloque Firebase
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabase = createClient("https://xxx.supabase.co", "public-anon-key");

GameDAO.createRoom = async (roomCode, initialState) => {
  await supabase.from("rooms").insert({ code: roomCode, state: initialState });
  return roomCode;
};

GameDAO.subscribe = (roomCode, callback) => {
  const channel = supabase
    .channel(`room:${roomCode}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "rooms",
        filter: `code=eq.${roomCode}`,
      },
      (payload) => callback(payload.new.state),
    )
    .subscribe();

  return () => supabase.removeChannel(channel);
};

// ... resto de métodos adaptados a la API de Supabase
```

### Uso del DAO en la lógica del juego

```javascript
// ✅ ASÍ se usa el DAO en el código del juego — nunca Firebase directo

// Iniciar la app
const unsub = GameDAO.subscribe(roomCode, (gameState) => {
  if (!gameState) return showError("Sala no encontrada");
  state = gameState;
  render(state);
});

// Al salir de la sala
window.addEventListener("beforeunload", () => unsub());

// Acciones del jugador
await GameDAO.selectQuestion(roomCode, "Trota Mundos", 400);
const ganeBuzzer = await GameDAO.pressBuzzer(roomCode, myPlayerId);
await GameDAO.revealAnswer(roomCode);
await GameDAO.judgeAnswer(roomCode, responderId, true, 400);
await GameDAO.nextTurn(roomCode, nextIndex, false);
```

---

## Sincronización — listener único

```javascript
onValue(ref(db, `rooms/${roomCode}`), (snapshot) => {
  const s = snapshot.val();
  if (!s) return showError("Sala no encontrada");

  state = s;
  isHost = myPlayerId === s.hostId;

  switch (s.status) {
    case "lobby":
      renderLobby(s);
      break;
    case "playing":
      renderPlaying(s);
      break;
    case "finished":
      renderFinished(s);
      break;
  }
});

function renderPlaying(s) {
  updateScorebar(s); // siempre actualizar marcador

  if (!s.currentQuestion) {
    renderBoard(s); // mostrar tablero
  } else {
    renderQuestion(s); // mostrar pregunta + buzzer/respuesta/resultado
  }
}
```

**Regla de oro:** ningún cliente modifica estado local. Todo pasa por Firebase → listener → render.

---

## Diseño visual

### Paleta de colores

```css
--fondo: #0a0a1a /* negro azulado */ --primario: #7c3aed /* violeta Ibai */
  --primario-glow: #a855f7 /* violeta claro para glow */ --acento: #f59e0b
  /* dorado para puntos */ --correcto: #10b981 /* verde */ --incorrecto: #ef4444
  /* rojo */ --buzzer: #7c3aed /* fondo del botón pulsador */
  --buzzer-active: #5b21b6 /* pulsado */ --celda-normal: #1e1b4b
  --celda-hover: #312e81 --celda-jugada: #0f0f1a /* celda ya respondida */
  --texto: #f8fafc --texto-secundario: #94a3b8;
```

### Tipografía

- `Bebas Neue` — títulos, valores de puntos, nombre del juego
- `Inter` o `system-ui` — texto de preguntas, nombres, UI general

### Animaciones clave

```css
/* Pulsador palpitante */
@keyframes pulse-buzzer {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(124, 58, 237, 0.7);
  }
  50% {
    box-shadow: 0 0 0 20px rgba(124, 58, 237, 0);
    transform: scale(1.03);
  }
}

/* Flash de resultado */
@keyframes flash-correct {
  0%,
  100% {
    background: transparent;
  }
  50% {
    background: rgba(16, 185, 129, 0.3);
  }
}

/* Slide-up del marcador */
@keyframes slide-up {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

/* Jugador nuevo en lobby */
@keyframes slide-in {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
```

- **Tablero**: celdas con `transition: transform 0.15s` para hover
- **Buzzer**: animación `pulse-buzzer` infinita mientras nadie pulsó
- **Resultado correcto**: `flash-correct` 1s
- **Resultado incorrecto**: `shake` horizontal 0.4s
- **Confetti final**: partículas con `@keyframes` aleatorias (colores y velocidades random generadas por JS)

---

## GitHub Pages — cómo hostear

1. Crear repo en GitHub llamado `dame-la-pasta`
2. Subir todos los archivos **excepto** `js/firebase.config.js`
3. Crear `js/firebase.config.js` directamente en el servidor con las credenciales reales
4. En GitHub: **Settings → Pages → Source: rama main → / (root)**
5. URL: `https://[usuario].github.io/dame-la-pasta/`

---

## Notas finales

- **Código comentado en español** con secciones claramente marcadas
- **Responsivo mobile-first**: el botón de buzzer tiene al menos 80px de alto para ser fácil de tocar
- El tablero en mobile usa `overflow-x: auto` con las 6 columnas mostrándose en scroll horizontal
- Si Firebase no está configurado, mostrar error claro: `"Falta configurar Firebase. Ver README."`
- `localStorage` solo para `playerId`, `roomCode`, `myName` e `historial.<temática>` — `playerId` persiste entre sesiones para permitir reconexión tras cerrar el browser; `roomCode` y `myName` se limpian al salir de la sala (botón "Salir") o cuando la sala expira
- **No repetir entre partidas**: `js/historial.js` guarda en el dispositivo del host las categorías y los índices de preguntas relámpago/estimación ya jugados (`historial.<temática>`). `buildInitialState` los excluye al crear una sala nueva y los siembra en `usedCategories` / `lightningUsedIndices` / `estimacionUsedIndices`; `acumularUsados` reinicia la lista cuando ya no queda una tanda completa sin usar
- **Mezclas**: usar siempre `shuffle()` de `js/shuffle.js` (Fisher-Yates). `sort(() => Math.random() - 0.5)` no mezcla parejo
- **Service worker** (`sw.js`, registrado desde `index.html`): red primero con caché de respaldo (3s) para los archivos propios, caché primero para los CDN versionados; Firebase no pasa por el SW. Al agregar un archivo a la app, sumarlo a `PRECACHE` (lo verifica `tests/unit/sw.test.js`)
- Las categorías del pool deben tener preguntas bien redactadas con respuestas cortas y verificables para facilitar el juicio del host
- **No duplicar preguntas** entre `QUESTIONS` y `LIGHTNING_QUESTIONS` — ambas pueden aparecer en la misma partida

## Comportamientos técnicos clave (juego.js)

- **Dirty-check de renders**: `renderBoard` y `updateScorebar` comparan una key JSON del estado relevante antes de reconstruir el DOM. Solo re-renderizan si algo cambió. `renderQuestion` y `renderLightning` limpian `_lastBoardKey` para forzar re-render al volver al tablero.
- **Presencia**: `GameDAO.setupPresence()` se llama al entrar a una sala (crear, unirse, rejoin y auto-reconexión al recargar). Escucha `.info/connected` y en **cada** (re)conexión vuelve a registrar `onDisconnect(...).set(false)` y a escribir `connected: true` (si el jugador sigue existiendo). `GameDAO.stopPresence()` corta el listener y cancela el onDisconnect al salir o ser expulsado.
- **Migración de host**: `checkHostMigration()` se ejecuta en cada ciclo de `render()`. Si detecta `players[hostId].connected === false`, arranca un timer de gracia de `HOST_GRACE_MS` (20s); si el host sigue desconectado al vencer, los clientes intentan migrarlo via transacción. Si el host vuelve antes, se cancela. Evita que un corte breve (ej. salir a WhatsApp a compartir el código) le pase el host al primero que se une. El guard `_hostMigrating` evita llamadas repetidas desde el mismo cliente.
- **Timers sincronizados**: `openedAt` se guarda con `serverTimestamp()` en lugar de `Date.now()` del cliente. Todos los clientes calculan el tiempo transcurrido contra el mismo origen.
- **Rollback del buzzer**: si `pressBuzzer` gana la transacción pero falla el update de `questionPhase`, revierte el buzzer a `null` para que el juego pueda continuar.
- **Error recovery en handlers**: todos los handlers de acción (`handleBuzzer`, `handleRevelar`, `handleCorrecto`, `handleIncorrecto`, `handleSiguiente`, `handleSkip`) tienen try/catch que re-habilita los botones si Firebase falla.
