export interface Book {
  id: string;
  name: string; // Mantenemos name para mantener la estructura similar, servirá como Título
  slug: string;
  author: string;
  themes: string[]; // Reemplaza a powers
  description: string;
  terror: number;     // Reemplaza a strength
  atmosphere: number; // Reemplaza a intelligence
  gore: number;       // Reemplaza a speed
  suspense: number;   // Reemplaza a durability
  subgenre: string;   // Reemplaza a team/category (ej: Gótico, Psicológico)
  image: string;
  publicationYear: string; // Reemplaza a firstAppearance
  readStatus: string;      // Reemplaza a status (Leído, Leyendo, Pendiente)
  rating: number;          // Nuevo campo para las estrellas (ej: 5.0)
}

export const booksData: Book[] = [
  {
    "id": "1",
    "name": "Drácula",
    "slug": "dracula",
    "author": "Bram Stoker",
    "themes": [
      "Vampiros",
      "Epistolar",
      "Clásico"
    ],
    "description": "El conde vampiro abandona los Cárpatos rumbo a Londres, desatando una plaga de terror y sed de sangre.",
    "terror": 7,
    "atmosphere": 10,
    "gore": 5,
    "suspense": 8,
    "subgenre": "Gótico",
    "image": "dracula.png",
    "publicationYear": "1897",
    "readStatus": "Leído",
    "rating": 5.0
  },
  {
    "id": "2",
    "name": "El Exorcista",
    "slug": "el-exorcista",
    "author": "William Peter Blatty",
    "themes": [
      "Posesión",
      "Demonios",
      "Religión"
    ],
    "description": "Una niña es poseída por una fuerza demoníaca y dos sacerdotes se enfrentan al mal absoluto para salvarla.",
    "terror": 10,
    "atmosphere": 8,
    "gore": 7,
    "suspense": 10,
    "subgenre": "Sobrenatural",
    "image": "exorcista.png",
    "publicationYear": "1971",
    "readStatus": "Leyendo",
    "rating": 5.0
  },
  {
    "id": "3",
    "name": "El Resplandor",
    "slug": "el-resplandor",
    "author": "Stephen King",
    "themes": [
      "Hotel embrujado",
      "Aislamiento",
      "Posesión"
    ],
    "description": "Un hotel aislado por la nieve arrastra a una familia hacia la locura y el terror sobrenatural.",
    "terror": 9,
    "atmosphere": 10,
    "gore": 6,
    "suspense": 9,
    "subgenre": "Psicológico",
    "image": "resplandor.png",
    "publicationYear": "1977",
    "readStatus": "Leído",
    "rating": 5.0
  },
  {
    "id": "4",
    "name": "It (Eso)",
    "slug": "it",
    "author": "Stephen King",
    "themes": [
      "Payasos",
      "Infancia",
      "Miedo cósmico"
    ],
    "description": "Siete amigos se enfrentan a una entidad ancestral que se alimenta del miedo de los niños en Derry.",
    "terror": 10,
    "atmosphere": 9,
    "gore": 8,
    "suspense": 10,
    "subgenre": "Sobrenatural",
    "image": "it.png",
    "publicationYear": "1986",
    "readStatus": "Pendiente",
    "rating": 4.9
  },
  {
    "id": "5",
    "name": "Cementerio de animales",
    "slug": "cementerio-de-animales",
    "author": "Stephen King",
    "themes": [
      "Muerte",
      "Duelo",
      "Resurrección"
    ],
    "description": "Un antiguo cementerio indio tiene el poder de devolver a la vida a los muertos, pero a un precio terrible.",
    "terror": 9,
    "atmosphere": 9,
    "gore": 7,
    "suspense": 8,
    "subgenre": "Sobrenatural",
    "image": "cementerio.png",
    "publicationYear": "1983",
    "readStatus": "Leído",
    "rating": 4.8
  },
  {
    "id": "6",
    "name": "Misery",
    "slug": "misery",
    "author": "Stephen King",
    "themes": [
      "Secuestro",
      "Obsesión",
      "Supervivencia"
    ],
    "description": "Un famoso escritor es rescatado tras un accidente por su admiradora número uno, quien lo mantiene cautivo y lo tortura.",
    "terror": 8,
    "atmosphere": 10,
    "gore": 7,
    "suspense": 10,
    "subgenre": "Psicológico",
    "image": "misery.png",
    "publicationYear": "1987",
    "readStatus": "Leyendo",
    "rating": 4.8
  },
  {
    "id": "7",
    "name": "Salem's Lot",
    "slug": "salems-lot",
    "author": "Stephen King",
    "themes": [
      "Vampiros",
      "Pueblo maldito",
      "Misterio"
    ],
    "description": "Un escritor regresa a su pueblo natal, solo para descubrir que sus habitantes se están convirtiendo en vampiros.",
    "terror": 8,
    "atmosphere": 9,
    "gore": 6,
    "suspense": 8,
    "subgenre": "Sobrenatural",
    "image": "salems-lot.png",
    "publicationYear": "1975",
    "readStatus": "Pendiente",
    "rating": 4.7
  },
  {
    "id": "8",
    "name": "La llamada de Cthulhu",
    "slug": "la-llamada-de-cthulhu",
    "author": "H.P. Lovecraft",
    "themes": [
      "Dioses antiguos",
      "Cultos",
      "Locura"
    ],
    "description": "Una investigación revela la existencia de un culto global dedicado a despertar a Cthulhu, una deidad primordial.",
    "terror": 8,
    "atmosphere": 10,
    "gore": 2,
    "suspense": 8,
    "subgenre": "Cósmico",
    "image": "cthulhu.png",
    "publicationYear": "1928",
    "readStatus": "Leído",
    "rating": 4.9
  },
  {
    "id": "9",
    "name": "En las montañas de la locura",
    "slug": "montanas-de-la-locura",
    "author": "H.P. Lovecraft",
    "themes": [
      "Exploración",
      "Extraterrestres",
      "Misterio antiguo"
    ],
    "description": "Una expedición en la Antártida descubre ruinas de una civilización alienígena y horrores indecibles.",
    "terror": 7,
    "atmosphere": 10,
    "gore": 3,
    "suspense": 9,
    "subgenre": "Cósmico",
    "image": "montanas.png",
    "publicationYear": "1936",
    "readStatus": "Pendiente",
    "rating": 4.8
  },
  {
    "id": "10",
    "name": "El color surgido del espacio",
    "slug": "el-color-surgido-del-espacio",
    "author": "H.P. Lovecraft",
    "themes": [
      "Meteorito",
      "Mutación",
      "Aislamiento"
    ],
    "description": "Un meteorito cae en una granja, envenenando la tierra y a la familia con una extraña entidad de un color indescriptible.",
    "terror": 9,
    "atmosphere": 10,
    "gore": 4,
    "suspense": 8,
    "subgenre": "Cósmico",
    "image": "color-espacio.png",
    "publicationYear": "1927",
    "readStatus": "Leído",
    "rating": 4.7
  },
  {
    "id": "11",
    "name": "La sombra sobre Innsmouth",
    "slug": "sombra-innsmouth",
    "author": "H.P. Lovecraft",
    "themes": [
      "Mutación",
      "Pueblo costero",
      "Paranoia"
    ],
    "description": "Un estudiante descubre el macabro secreto de un pueblo pesquero cuyos habitantes pactaron con criaturas abisales.",
    "terror": 8,
    "atmosphere": 10,
    "gore": 3,
    "suspense": 9,
    "subgenre": "Cósmico",
    "image": "innsmouth.png",
    "publicationYear": "1936",
    "readStatus": "Leyendo",
    "rating": 4.8
  },
  {
    "id": "12",
    "name": "El horror de Dunwich",
    "slug": "horror-dunwich",
    "author": "H.P. Lovecraft",
    "themes": [
      "Ocultismo",
      "Monstruos",
      "Brujería"
    ],
    "description": "En un pueblo decadente, una criatura invisible e inmensa desata la destrucción mientras se intenta invocar a los Antiguos.",
    "terror": 8,
    "atmosphere": 9,
    "gore": 5,
    "suspense": 8,
    "subgenre": "Cósmico",
    "image": "dunwich.png",
    "publicationYear": "1929",
    "readStatus": "Pendiente",
    "rating": 4.6
  },
  {
    "id": "13",
    "name": "La caída de la Casa Usher",
    "slug": "caida-casa-usher",
    "author": "Edgar Allan Poe",
    "themes": [
      "Enfermedad mental",
      "Ruina",
      "Tragedia familiar"
    ],
    "description": "Un hombre visita la lúgubre mansión de un amigo de la infancia, donde la enfermedad y el pavor consumen a los habitantes.",
    "terror": 7,
    "atmosphere": 10,
    "gore": 1,
    "suspense": 8,
    "subgenre": "Gótico",
    "image": "casa-usher.png",
    "publicationYear": "1839",
    "readStatus": "Leído",
    "rating": 4.9
  },
  {
    "id": "14",
    "name": "El corazón delator",
    "slug": "corazon-delator",
    "author": "Edgar Allan Poe",
    "themes": [
      "Culpa",
      "Paranoia",
      "Asesinato"
    ],
    "description": "Un asesino cuenta cómo el latido persistente del corazón de su víctima lo empujó a la locura y la confesión.",
    "terror": 8,
    "atmosphere": 9,
    "gore": 4,
    "suspense": 10,
    "subgenre": "Psicológico",
    "image": "corazon.png",
    "publicationYear": "1843",
    "readStatus": "Leído",
    "rating": 5.0
  },
  {
    "id": "15",
    "name": "El gato negro",
    "slug": "gato-negro",
    "author": "Edgar Allan Poe",
    "themes": [
      "Alcoholismo",
      "Venganza",
      "Remordimiento"
    ],
    "description": "Un hombre se sumerge en la depravación por el alcohol, mutilando a su mascota y desencadenando su propia destrucción.",
    "terror": 8,
    "atmosphere": 9,
    "gore": 6,
    "suspense": 9,
    "subgenre": "Psicológico",
    "image": "gato-negro.png",
    "publicationYear": "1843",
    "readStatus": "Leyendo",
    "rating": 4.8
  },
  {
    "id": "16",
    "name": "El pozo y el péndulo",
    "slug": "pozo-pendulo",
    "author": "Edgar Allan Poe",
    "themes": [
      "Inquisición",
      "Tortura",
      "Angustia"
    ],
    "description": "Un prisionero de la Inquisición española describe el tormento psicológico y físico al que es sometido en una celda oscura.",
    "terror": 9,
    "atmosphere": 9,
    "gore": 3,
    "suspense": 10,
    "subgenre": "Psicológico",
    "image": "pozo.png",
    "publicationYear": "1842",
    "readStatus": "Pendiente",
    "rating": 4.7
  },
  {
    "id": "17",
    "name": "Frankenstein",
    "slug": "frankenstein",
    "author": "Mary Shelley",
    "themes": [
      "Ciencia maldita",
      "Rechazo",
      "Creación"
    ],
    "description": "El científico Victor Frankenstein da vida a una criatura armada con partes de cadáveres, desatando una tragedia inconmensurable.",
    "terror": 6,
    "atmosphere": 8,
    "gore": 4,
    "suspense": 7,
    "subgenre": "Gótico",
    "image": "frankenstein.png",
    "publicationYear": "1818",
    "readStatus": "Leído",
    "rating": 4.9
  },
  {
    "id": "18",
    "name": "Otra vuelta de tuerca",
    "slug": "otra-vuelta-tuerca",
    "author": "Henry James",
    "themes": [
      "Fantasmas",
      "Infancia",
      "Ambigüedad"
    ],
    "description": "Una joven institutriz cree que los niños a su cargo están siendo acosados por los fantasmas de antiguos empleados.",
    "terror": 7,
    "atmosphere": 10,
    "gore": 1,
    "suspense": 9,
    "subgenre": "Gótico",
    "image": "tuerca.png",
    "publicationYear": "1898",
    "readStatus": "Pendiente",
    "rating": 4.5
  },
  {
    "id": "19",
    "name": "El extraño caso del Dr. Jekyll y Mr. Hyde",
    "slug": "jekyll-hyde",
    "author": "Robert Louis Stevenson",
    "themes": [
      "Dualidad",
      "Ciencia",
      "Moralidad"
    ],
    "description": "Un abogado investiga la extraña relación entre su amigo, el respetable Dr. Jekyll, y el misántropo asesino Mr. Hyde.",
    "terror": 6,
    "atmosphere": 8,
    "gore": 3,
    "suspense": 8,
    "subgenre": "Psicológico",
    "image": "jekyll.png",
    "publicationYear": "1886",
    "readStatus": "Leído",
    "rating": 4.6
  },
  {
    "id": "20",
    "name": "La maldición de Hill House",
    "slug": "hill-house",
    "author": "Shirley Jackson",
    "themes": [
      "Casa embrujada",
      "Paranoia",
      "Aislamiento"
    ],
    "description": "Cuatro personas pasan el verano en una casa conocida por su actividad paranormal, pero la casa tiene sus propios planes macabros.",
    "terror": 8,
    "atmosphere": 10,
    "gore": 1,
    "suspense": 9,
    "subgenre": "Sobrenatural",
    "image": "hillhouse.png",
    "publicationYear": "1959",
    "readStatus": "Leyendo",
    "rating": 4.7
  },
  {
    "id": "21",
    "name": "Soy leyenda",
    "slug": "soy-leyenda",
    "author": "Richard Matheson",
    "themes": [
      "Apocalipsis",
      "Vampiros",
      "Soledad"
    ],
    "description": "Robert Neville es el último humano vivo en un mundo invadido por vampiros, luchando cada día por sobrevivir en soledad.",
    "terror": 7,
    "atmosphere": 9,
    "gore": 5,
    "suspense": 9,
    "subgenre": "Sobrenatural",
    "image": "leyenda.png",
    "publicationYear": "1954",
    "readStatus": "Leído",
    "rating": 4.8
  },
  {
    "id": "22",
    "name": "El retrato de Dorian Gray",
    "slug": "dorian-gray",
    "author": "Oscar Wilde",
    "themes": [
      "Vanidad",
      "Corrupción",
      "Inmortalidad"
    ],
    "description": "Un joven hace un pacto para mantener su belleza eterna mientras un retrato suyo envejece y refleja todos sus pecados.",
    "terror": 5,
    "atmosphere": 8,
    "gore": 2,
    "suspense": 6,
    "subgenre": "Gótico",
    "image": "dorian.png",
    "publicationYear": "1890",
    "readStatus": "Pendiente",
    "rating": 4.6
  },
  {
    "id": "23",
    "name": "Hellraiser",
    "slug": "hellraiser",
    "author": "Clive Barker",
    "themes": [
      "Dolor y placer",
      "Demonios",
      "Ocultismo"
    ],
    "description": "Un hombre abre una caja rompecabezas que invoca a los cenobitas, seres demoníacos que no distinguen entre placer y dolor absoluto.",
    "terror": 9,
    "atmosphere": 8,
    "gore": 10,
    "suspense": 7,
    "subgenre": "Sobrenatural",
    "image": "hellraiser.png",
    "publicationYear": "1986",
    "readStatus": "Leyendo",
    "rating": 4.7
  },
  {
    "id": "24",
    "name": "Psicosis",
    "slug": "psicosis",
    "author": "Robert Bloch",
    "themes": [
      "Asesinato",
      "Locura",
      "Moteles"
    ],
    "description": "Norman Bates regenta un aislado motel de carretera junto a su posesiva madre, ocultando un oscuro y mortal secreto.",
    "terror": 8,
    "atmosphere": 9,
    "gore": 6,
    "suspense": 10,
    "subgenre": "Slasher",
    "image": "psicosis.png",
    "publicationYear": "1959",
    "readStatus": "Leído",
    "rating": 4.8
  },
  {
    "id": "25",
    "name": "Déjame entrar",
    "slug": "dejame-entrar",
    "author": "John Ajvide Lindqvist",
    "themes": [
      "Vampiros",
      "Amistad",
      "Acoso escolar"
    ],
    "description": "Un niño marginado traba amistad con su nueva vecina, una chica peculiar que oculta una naturaleza sedienta de sangre.",
    "terror": 7,
    "atmosphere": 9,
    "gore": 8,
    "suspense": 8,
    "subgenre": "Sobrenatural",
    "image": "dejame.png",
    "publicationYear": "2004",
    "readStatus": "Pendiente",
    "rating": 4.7
  },
  {
    "id": "26",
    "name": "El bebé de Rosemary",
    "slug": "bebe-rosemary",
    "author": "Ira Levin",
    "themes": [
      "Cultos",
      "Embarazo",
      "Paranoia"
    ],
    "description": "Una joven embarazada sospecha que sus excéntricos vecinos pertenecen a una secta satánica con planes siniestros para su bebé.",
    "terror": 8,
    "atmosphere": 10,
    "gore": 2,
    "suspense": 10,
    "subgenre": "Psicológico",
    "image": "rosemary.png",
    "publicationYear": "1967",
    "readStatus": "Leyendo",
    "rating": 4.9
  },
  {
    "id": "27",
    "name": "El monje",
    "slug": "el-monje",
    "author": "Matthew Lewis",
    "themes": [
      "Corrupción",
      "Demonios",
      "Lujuria"
    ],
    "description": "Un devoto monje español es tentado por las fuerzas del mal, cayendo en una espiral sin retorno de pecado y depravación.",
    "terror": 6,
    "atmosphere": 9,
    "gore": 4,
    "suspense": 7,
    "subgenre": "Gótico",
    "image": "monje.png",
    "publicationYear": "1796",
    "readStatus": "Pendiente",
    "rating": 4.4
  },
  {
    "id": "28",
    "name": "El silencio de los corderos",
    "slug": "silencio-corderos",
    "author": "Thomas Harris",
    "themes": [
      "Canibalismo",
      "Asesinos en serie",
      "Investigación"
    ],
    "description": "Una joven agente del FBI debe buscar la ayuda de un brillante y peligroso psiquiatra caníbal para atrapar a otro asesino.",
    "terror": 8,
    "atmosphere": 9,
    "gore": 7,
    "suspense": 10,
    "subgenre": "Psicológico",
    "image": "silencio.png",
    "publicationYear": "1988",
    "readStatus": "Leído",
    "rating": 5.0
  },
  {
    "id": "29",
    "name": "El fantasma de la ópera",
    "slug": "fantasma-opera",
    "author": "Gaston Leroux",
    "themes": [
      "Obsesión",
      "Misterio",
      "Música"
    ],
    "description": "Un genio desfigurado habita en las catacumbas de la Ópera de París y se obsesiona peligrosamente con una joven cantante.",
    "terror": 5,
    "atmosphere": 9,
    "gore": 2,
    "suspense": 8,
    "subgenre": "Gótico",
    "image": "fantasma.png",
    "publicationYear": "1910",
    "readStatus": "Leído",
    "rating": 4.5
  },
  {
    "id": "30",
    "name": "Entrevista con el vampiro",
    "slug": "entrevista-vampiro",
    "author": "Anne Rice",
    "themes": [
      "Inmortalidad",
      "Filosofía",
      "Vampiros"
    ],
    "description": "Louis de Pointe du Lac narra su vida de dolor, belleza y tragedia a lo largo de los siglos como un vampiro.",
    "terror": 6,
    "atmosphere": 10,
    "gore": 5,
    "suspense": 7,
    "subgenre": "Gótico",
    "image": "entrevista.png",
    "publicationYear": "1976",
    "readStatus": "Leyendo",
    "rating": 4.8
  }
];
