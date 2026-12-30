/**
 * The stories to practice, from easier to harder. Every story is original. `focus` names the grammar
 * it repeats, and `words` holds the hints that show on a word: its meaning and a short note, in Spanish.
 */
export const LEVELS = [
  { id: 'easy', name: 'Easy' },
  { id: 'medium', name: 'Medium' },
  { id: 'hard', name: 'Hard' }
];

export const STORIES = [
  {
    id: 'the-sun',
    title: 'The Sun',
    level: 'easy',
    focus: 'Past: was, turned',
    sentences: [
      { english: 'The sun was setting over the village.', spanish: 'El sol se estaba poniendo sobre el pueblo.' },
      { english: 'The sky turned orange and purple.', spanish: 'El cielo se tornó naranja y púrpura.' }
    ],
    words: {
      sun: ['sol', 'La estrella que nos da luz y calor'],
      setting: ['poniéndose', 'Cuando el sol baja al atardecer'],
      over: ['sobre', 'Encima de algo'],
      village: ['pueblo', 'Más pequeño que una ciudad'],
      sky: ['cielo', 'Lo que vemos al mirar hacia arriba'],
      turned: ['se tornó', 'Cambió de color o de estado'],
      purple: ['púrpura', 'Mezcla de rojo y azul']
    }
  },
  {
    id: 'morning-coffee',
    title: 'Morning Coffee',
    level: 'easy',
    focus: 'Present: routines',
    sentences: [
      { english: 'I wake up at seven every day.', spanish: 'Me despierto a las siete todos los días.' },
      { english: 'First, I make a cup of coffee.', spanish: 'Primero, preparo una taza de café.' },
      { english: 'Then I open the window and listen to the birds.', spanish: 'Luego abro la ventana y escucho a los pájaros.' }
    ],
    words: {
      wake: ['despertar', 'Con «up»: dejar de dormir'],
      every: ['cada', '«Every day» es «todos los días»'],
      cup: ['taza', 'Rima con «up»'],
      then: ['luego', 'Lo que pasa después'],
      listen: ['escuchar', 'La «t» no se pronuncia'],
      birds: ['pájaros', 'Suena parecido a «berds»']
    }
  },
  {
    id: 'the-lost-key',
    title: 'The Lost Key',
    level: 'easy',
    focus: 'Past: looked, found',
    sentences: [
      { english: 'Ana lost her key this morning.', spanish: 'Ana perdió su llave esta mañana.' },
      { english: 'She looked under the table and behind the door.', spanish: 'La buscó debajo de la mesa y detrás de la puerta.' },
      { english: 'She found it in her own pocket!', spanish: '¡La encontró en su propio bolsillo!' }
    ],
    words: {
      lost: ['perdió', 'Pasado de «lose»'],
      looked: ['buscó', 'La «-ed» suena como una «t»'],
      under: ['debajo de', 'Lo contrario de «over»'],
      behind: ['detrás de', 'Lo contrario de «in front of»'],
      found: ['encontró', 'Pasado de «find»'],
      own: ['propio', 'Suena como «oun»'],
      pocket: ['bolsillo', 'El acento va en «po»']
    }
  },
  {
    id: 'rainy-day',
    title: 'Rainy Day',
    level: 'easy',
    focus: 'Present continuous: is raining',
    sentences: [
      { english: 'It is raining, and the street is empty.', spanish: 'Está lloviendo, y la calle está vacía.' },
      { english: 'A small dog is waiting at the bus stop.', spanish: 'Un perro pequeño está esperando en la parada del autobús.' },
      { english: 'A girl is sharing her umbrella with him.', spanish: 'Una niña está compartiendo su paraguas con él.' }
    ],
    words: {
      raining: ['lloviendo', 'De «rain», lluvia'],
      street: ['calle', 'Empieza con «s», sin «e» delante'],
      empty: ['vacía', 'La «p» casi no se oye'],
      waiting: ['esperando', 'De «wait»'],
      stop: ['parada', 'Sin «e» delante: «stop»'],
      sharing: ['compartiendo', 'De «share»'],
      umbrella: ['paraguas', 'El acento va en «bre»']
    }
  },
  {
    id: 'the-new-neighbor',
    title: 'The New Neighbor',
    level: 'medium',
    focus: 'Past and offers: would you like',
    sentences: [
      { english: 'A new neighbor moved in last week.', spanish: 'Un vecino nuevo se mudó la semana pasada.' },
      { english: 'He knocked on my door and asked for some sugar.', spanish: 'Tocó a mi puerta y me pidió un poco de azúcar.' },
      { english: '"Would you like some coffee too?" I asked.', spanish: '«¿Quieres un poco de café también?», le pregunté.' },
      { english: 'We talked for two hours and forgot about the sugar.', spanish: 'Hablamos dos horas y nos olvidamos del azúcar.' }
    ],
    words: {
      neighbor: ['vecino', 'La «gh» no se pronuncia'],
      moved: ['se mudó', 'Con «in»: llegar a vivir a un lugar'],
      knocked: ['tocó', 'La «k» del principio no se pronuncia'],
      asked: ['pidió', 'Con «for»: pedir algo'],
      would: ['querrías', '«Would you like…?» es una forma amable de ofrecer'],
      forgot: ['olvidamos', 'Pasado de «forget»']
    }
  },
  {
    id: 'the-night-train',
    title: 'The Night Train',
    level: 'medium',
    focus: 'Past: could, had to',
    sentences: [
      { english: 'The last train was already full.', spanish: 'El último tren ya estaba lleno.' },
      { english: 'Marcus had to stand for three hours.', spanish: 'Marcus tuvo que ir de pie tres horas.' },
      { english: 'He could see the moon through the window.', spanish: 'Podía ver la luna por la ventana.' },
      { english: 'By the time he got home, the sun was coming up.', spanish: 'Cuando llegó a casa, el sol estaba saliendo.' }
    ],
    words: {
      already: ['ya', 'El acento va en «re»'],
      stand: ['estar de pie', 'Sin «e» delante'],
      could: ['podía', 'La «l» no se pronuncia'],
      through: ['a través de', 'Suena como «zru»; la «gh» no se pronuncia'],
      by: ['para', '«By the time» es «para cuando»'],
      coming: ['saliendo', 'Con «up», si es el sol: amanecer']
    }
  },
  {
    id: 'the-big-presentation',
    title: 'The Big Presentation',
    level: 'medium',
    focus: 'Future: going to, will',
    sentences: [
      { english: 'Tomorrow I am going to give my first presentation in English.', spanish: 'Mañana voy a dar mi primera presentación en inglés.' },
      { english: 'I will probably make a few mistakes.', spanish: 'Probablemente voy a cometer algunos errores.' },
      { english: 'That is fine, because nobody is perfect.', spanish: 'Está bien, porque nadie es perfecto.' },
      { english: 'I will speak slowly, breathe, and smile.', spanish: 'Voy a hablar despacio, a respirar y a sonreír.' }
    ],
    words: {
      going: ['voy a', '«Going to» es un plan ya decidido'],
      few: ['algunos', '«A few» es «unos cuantos»'],
      mistakes: ['errores', 'En inglés se «hacen»: «make mistakes»'],
      nobody: ['nadie', 'El verbo va en afirmativo'],
      slowly: ['despacio', 'De «slow»'],
      breathe: ['respirar', 'La «ea» es larga; «breath», aire, es corta']
    }
  },
  {
    id: 'the-old-bridge',
    title: 'The Old Bridge',
    level: 'medium',
    focus: 'Past habits: used to',
    sentences: [
      { english: 'My grandfather used to fish under the old bridge.', spanish: 'Mi abuelo solía pescar debajo del puente viejo.' },
      { english: 'He never caught anything, but he never complained.', spanish: 'Nunca pescaba nada, pero nunca se quejaba.' },
      { english: 'Years later, I asked him why he kept going.', spanish: 'Años después, le pregunté por qué seguía yendo.' },
      { english: '"I was not there for the fish," he said.', spanish: '«No iba por los peces», me dijo.' }
    ],
    words: {
      used: ['solía', '«Used to» es un hábito del pasado; suena «yust tu»'],
      bridge: ['puente', 'La «dg» suena como en «edge»'],
      caught: ['atrapó', 'Pasado de «catch»; suena «cot»'],
      complained: ['se quejaba', 'De «complain»'],
      kept: ['siguió', '«Keep going» es «seguir»']
    }
  },
  {
    id: 'the-wrong-suitcase',
    title: 'The Wrong Suitcase',
    level: 'hard',
    focus: 'Past perfect: had taken',
    sentences: [
      { english: 'When Laura opened the suitcase, she realized it was not hers.', spanish: 'Cuando Laura abrió la maleta, se dio cuenta de que no era la suya.' },
      { english: 'Someone had taken the wrong one at the airport.', spanish: 'Alguien se había llevado la equivocada en el aeropuerto.' },
      { english: 'Inside, she found a violin and a handwritten letter.', spanish: 'Adentro, encontró un violín y una carta escrita a mano.' },
      { english: 'If she had not opened it, she would never have met Thomas.', spanish: 'Si no la hubiera abierto, nunca habría conocido a Thomas.' }
    ],
    words: {
      suitcase: ['maleta', 'Suena «sut-queis»'],
      realized: ['se dio cuenta', 'No es «realizar»'],
      hers: ['la suya', 'De ella'],
      wrong: ['equivocada', 'La «w» no se pronuncia'],
      handwritten: ['escrita a mano', '«Hand» y «written»'],
      met: ['conocido', 'Pasado de «meet»']
    }
  },
  {
    id: 'the-quiet-office',
    title: 'The Quiet Office',
    level: 'hard',
    focus: 'Although, while, instead of',
    sentences: [
      { english: 'Although the office was quiet, nobody could concentrate.', spanish: 'Aunque la oficina estaba tranquila, nadie podía concentrarse.' },
      { english: 'While everyone was typing, the lights suddenly went out.', spanish: 'Mientras todos escribían, las luces se apagaron de repente.' },
      { english: 'Instead of going home, they told stories in the dark.', spanish: 'En lugar de irse a casa, contaron historias en la oscuridad.' },
      { english: 'It turned out to be the best meeting of the year.', spanish: 'Resultó ser la mejor reunión del año.' }
    ],
    words: {
      although: ['aunque', 'La «gh» no se pronuncia'],
      quiet: ['tranquila', 'Dos sílabas: «cuai-et»; «quite» tiene una'],
      while: ['mientras', 'Une dos cosas que pasan a la vez'],
      suddenly: ['de repente', 'El acento va en «sud»'],
      instead: ['en lugar', 'Con «of» y un verbo en «-ing»'],
      turned: ['resultó', '«Turn out» es «resultar»']
    }
  },
  {
    id: 'the-lighthouse',
    title: 'The Lighthouse',
    level: 'hard',
    focus: 'Rhythm: long sentences',
    sentences: [
      { english: 'For thirty years, she had kept the light burning through every storm.', spanish: 'Durante treinta años, había mantenido la luz encendida en cada tormenta.' },
      { english: 'The ships she guided would never know her name.', spanish: 'Los barcos que guiaba nunca sabrían su nombre.' },
      { english: 'She did not mind, because the thought of them arriving safely was enough.', spanish: 'No le importaba, porque le bastaba pensar que llegaban a salvo.' }
    ],
    words: {
      kept: ['mantenido', 'Pasado de «keep»'],
      burning: ['encendida', 'De «burn», arder'],
      through: ['a lo largo de', 'La «gh» no se pronuncia'],
      ships: ['barcos', 'La «i» es corta; «sheep» es oveja'],
      mind: ['importar', '«I do not mind» es «no me importa»'],
      thought: ['pensamiento', 'Suena «zot»'],
      enough: ['suficiente', 'Aquí la «gh» suena como «f»']
    }
  },
  {
    id: 'three-thin-thieves',
    title: 'Three Thin Thieves',
    level: 'hard',
    focus: 'The «th» sound',
    sentences: [
      { english: 'Three thin thieves thought about a thousand things.', spanish: 'Tres ladrones flacos pensaron en mil cosas.' },
      { english: 'They wanted to rob a theater on Thursday.', spanish: 'Querían robar un teatro el jueves.' },
      { english: 'Neither the weather nor the other thieves agreed with them.', spanish: 'Ni el clima ni los otros ladrones estuvieron de acuerdo con ellos.' }
    ],
    words: {
      three: ['tres', 'La lengua va entre los dientes; «tree» es árbol'],
      thin: ['flacos', '«Tin», sin «h», es lata'],
      thieves: ['ladrones', 'Plural de «thief»'],
      thousand: ['mil', 'Empieza con «th» sorda'],
      thursday: ['jueves', 'Con mayúscula en inglés'],
      neither: ['ni', 'Va con «nor»'],
      weather: ['clima', 'Suena igual que «whether»']
    }
  }
];
