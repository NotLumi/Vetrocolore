
// EDITÁ ESTA LISTA para cambiar nombres, precios, categorías, capacidades, descripciones y emojis.
// Reemplazá los productos de ejemplo por los que realmente venden.
// Usá copias optimizadas en images/products; conservá los originales fuera del sitio publicado.
// `color` es el fondo de cada tarjeta cuando el producto todavía no tiene fotos.
// Escribí la capacidad como texto, por ejemplo: capacity: "350 ml". Dejala vacía para ocultarla.
const products = [
    {
    id: 1,
    name: "Big Bang Theory",
    category: "Tazas Ceramicas",
    theme: "Series",
    price: 12000,
    capacity: "325ml",
    emoji: "🧀",
    images: [
      "images/products/big-bang.jpg",
    ],
    heroImage: "images/products/hero/big-bang.png",
    color: "#d6e5c9",
    desc: "Bazinga!",
  },
  {
    id: 2,
    name: "Breaking Bad",
    category: "Tazas Ceramicas",
    theme: "Series",
    price: 12000,
    capacity: "325ml",
    emoji: "🧀",
    images: [
      "images/products/breaking-bad.jpg",
    ],
    heroImage: "images/products/hero/breaking_bad.png",
    color: "#d6e5c9",
    desc: "Respect the chemistry.",
  },
  {
    id: 3,
    name: "Casa Targaryen",
    category: "Tazas Ceramicas",
    theme: "Series",
    price: 12000,
    capacity: "325ml",
    emoji: "🥖",
    images: [
      "images/products/dragon.jpg",
    ],
    heroImage: "images/products/dragon.jpg",
    heroFit: "cover",
    color: "#f3c7a5",
    desc: "Fire And Blood.",
  },
       {
    id: 4,
    name: "Peaky Blinders",
    category: "Tazas Ceramicas",
    theme: "Series",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/pikie.jpg"
    ],
    heroImage: "images/products/hero/peaky.png",
    color: "#efe2b8",
    desc: "By order of the Peaky Blinders.",
  },
          {
    id: 5,
    name: "ALF",
    category: "Tazas Ceramicas",
    theme: "Series",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/alf.jpg"
    ],
    color: "#efe2b8",
    desc: "No hay problema viejo!",
  },
       {
    id: 6,
    name: "Friends",
    category: "Tazas Ceramicas",
    theme: "Series",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/amigos.jpg",
      "images/products/amigos-2.jpg",
    ],
    color: "#efe2b8",
    desc: "We were on a break!",
  },
    {
    id: 7,
    name: "El Señor De Los Anillos",
    category: "Tazas Ceramicas",
    theme: "Películas",
    price: 12000,
    capacity: "325ml",
    emoji: "",
    images: ["images/products/señor.jpg"],
    heroImage: "images/products/hero/taza-anillos.jpg",
    color: "#f2d5a8",
    desc: "Middle Earth",
  },
         {
    id: 8,
    name: "Deadpool",
    category: "Tazas Ceramicas",
    theme: "Peliculas",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/deadpool.1.jpg",
      "images/products/deadpool-2.jpg",
      "images/products/deadpool-3.jpg",
      "images/products/deadpool-4.jpg",
    ],
    color: "#efe2b8",
    desc: "Maximum effort!",
  },
         {
    id: 9,
    name: "Hulk",
    category: "Tazas Ceramicas",
    theme: "Peliculas",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/hulqk.jpg"
    ],
    color: "#efe2b8",
    desc: "HULK SMASH!",
  },
         {
    id: 10,
    name: "Optimus Prime",
    category: "Tazas Ceramicas",
    theme: "Peliculas",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/optimus.jpg"
    ],
    color: "#efe2b8",
    desc: "Autobots, transform and roll out!",
  },
  {
    id: 11,
    name: "El Padrino",
    category: "Tazas Ceramicas",
    theme: "Películas",
    price: 12000,
    capacity: "325ml",
    emoji: "☕",
    images: [
      "images/products/mafia.jpg", 
    ],
    color: "#e5d5f1",
    desc: "Tieniti gli amici stretti ma i nemici ancora più stretti.",
  },
  {
    id: 12,
    name: "Tren a Howarts",
    category: "Tazas Ceramicas",
    theme: "Películas",
    price: 12000,
    capacity: "325ml",
    emoji: "🥄",
    images: [
      "images/products/tren.jpg",
    ],
    heroImage: "",
    color: "#f3e5a9",
    desc: "Hogwarts Express",
  },
       {
    id: 13,
    name: "Terminator",
    category: "Tazas Ceramicas",
    theme: "Películas",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/robot.jpg"
    ],
    color: "#efe2b8",
    desc: "I'll be back.",
  },
  {
    id: 14,
    name: "Snitch Dorada",
    category: "Tazas Ceramicas",
    theme: "Películas",
    price: 12000,
    capacity: "325ml",
    emoji: "🥄",
    images: [
      "images/products/bola-dorada.jpg",
    ],
    color: "#c8dfdf",
    desc: "I open at the close.",
  },
       {
    id: 15,
    name: "Darth Vader",
    category: "Tazas Ceramicas",
    theme: "Películas",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
       "images/products/galactica.jpg",
    ],
    color: "#efe2b8",
    desc: "I am your father.",
  },
      {
    id: 16,
    name: "Sombrero Loco",
    category: "Tazas Ceramicas",
    theme: "Películas",
    price: 12000,
    capacity: "325ml",
    emoji: "🍞",
    images: [
      "images/products/sombrero.jpg",
    ],
    heroImage: "images/products/hero/taza-sombrerero1.jpg",
    color: "#f2c9c7",
    desc: "A Very Merry Unbirthday to You!",
  },
  {
    id: 17,
    name: "Egresados Secundaria",
    category: "Tazas Ceramicas",
    theme: "Personalizados",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/egresados-secundaria.jpg",
    ],
    color: "#d9e4d2",
    desc: "Egresados 2026",
  },
  {
    id: 18,
    name: "Egresados Primaria",
    category: "Tazas Ceramicas",
    theme: "Personalizados",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/egresados-primaria-2026.jpg",
    ],
    color: "#e9d8cc",
    desc: "Egresados 2026",
  },
  {
    id: 19,
    name: "Egresaditos Jardín",
    category: "Tazas Ceramicas",
    theme: "Personalizados",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/egresaditos-jardin-2026.jpg",
      "images/products/egresaditos-2026-2.jpg",
      "images/products/egresaditos-2026.jpg"
    ],
    color: "#d7e2e8",
    desc: "Egresaditos 2026",
  },
       {
    id: 20,
    name: "Baby Shower",
    category: "Tazas Ceramicas",
    theme: "Personalizados",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/baby-1.jpg",
      "images/products/baby-2.jpg",
      "images/products/baby-3.jpg",
    ],
    color: "#efe2b8",
    desc: "",
  },
       {
    id: 21,
    name: "Casamiento",
    category: "Tazas Ceramicas",
    theme: "Personalizados",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/casamiento-1.jpg",
      "images/products/casamiento-2.jpg",
      "images/products/casamiento-3.jpg",
      "images/products/casamiento-4.jpg",
    ],
    color: "#efe2b8",
    desc: "",
  },
       {
    id: 22,
    name: "Bautismo",
    category: "Tazas Ceramicas",
    theme: "Personalizados",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/bautismo.jpg",
    ],
    color: "#efe2b8",
    desc: "",
  },
       {
    id: 23,
    name: "Comunion",
    category: "Tazas Ceramicas",
    theme: "Personalizados",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/comunion-1.jpg",
      "images/products/comunion-2.jpg",
  ],
    color: "#efe2b8",
    desc: "",
  },
       {
    id: 24,
    name: "Cumpleaños",
    category: "Tazas Ceramicas",
    theme: "Personalizados",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
    "images/products/15-camila.jpg",
    "images/products/15-valentina.jpg",
    "images/products/18-santiago.jpg",
    "images/products/18-tomas.jpg",
    "images/products/50-carolina.jpg",
    "images/products/50-luciana.jpg",
  ],
    color: "#efe2b8",
    desc: "",
  },

         {
    id: 25,
    name: "God Of War",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
    "images/products/kratos.jpg",
  ],
    color: "#efe2b8",
    desc: "ZEUS, YOUR SON HAS RETURNED!",
  },
            {
    id: 74,
    name: "Doom",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/doom.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 75,
    name: "Half Life",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/gordon-freeman.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 76,
    name: "Mortal Kombat",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/kombat-mortal6.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 77,
    name: "GTA VI",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/gta6.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 78,
    name: "Fallout 4",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/fallout4.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 79,
    name: "Final Fantasy VII",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/ff7.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 80,
    name: "Resident Evil 4",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/re4.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 81,
    name: "Pacman",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/pacman.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 82,
    name: "Roblox",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/roblox.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 83,
    name: "Cyberpunk 2077",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/cyber-2077.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 84,
    name: "Bomber Man",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/bmb-ermn.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 85,
    name: "Castlevania",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/castelvania.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 86,
    name: "Donky",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/donky.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 87,
    name: "Sega",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/sega.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 88,
    name: "Tomb Raider",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/tomb-raider.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 89,
    name: "Super Mario Bros",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/mario.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 90,
    name: "Pokemon",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/poke.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 91,
    name: "Sonic",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/sonico.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
              {
    id: 92,
    name: "Metal Gear Solid",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/metalgear.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
                {
    id: 93,
    name: "Kawaii",
    category: "Tazas Ceramicas",
    theme: "Videojuegos",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/animales-kawaii.jpg",
      "images/products/bichos-kawaii.jpg",
      "images/products/cactus-kawaii.jpg",
      "images/products/breaking-bad-kawaii.jpg",
      "images/products/comida-kawaii.jpg",
      "images/products/dinos-kawaii.jpg",
      "images/products/helados-kawaii.jpg",

    ],
    color: "#efe2b8",
    desc: "",
  },
  {
    id: 26,
    name: "IT",
    category: "Tazas Ceramicas",
    theme: "Terror",
    price: 12000,
    capacity: "325ml",
    emoji: "💛",
    images: [
      "images/products/it.jpg",
    ],
    color: "#f4d5a9",
    desc: "You'll float too.",
  },
  {
    id: 27,
    name: "Frankenweenie",
    category: "Tazas Ceramicas",
    theme: "Terror",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/franken-winnie.jpg",
    ],
    color: "#efe2b8",
    desc: "He's not a monster, he's Sparky",
  },
    {
    id: 28,
    name: "Freddy Krueger",
    category: "Tazas Ceramicas",
    theme: "Terror",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/freddy.jpg"
    ],
    color: "#efe2b8",
    desc: "One, two, Freddy's coming for you.",
  },
    {
    id: 29,
    name: "Viernes 13",
    category: "Tazas Ceramicas",
    theme: "Terror",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/jason.jpg"
    ],
    color: "#efe2b8",
    desc: "He was my son... and today is his birthday.",
  },
    {
    id: 30,
    name: "Scream",
    category: "Tazas Ceramicas",
    theme: "Terror",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/scream.jpg"
    ],
    color: "#efe2b8",
    desc: "What's your favorite scary movie?",
  },
      {
    id: 31,
    name: "El extraño mundo de jack",
    category: "Tazas Ceramicas",
    theme: "Terror",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
    "images/products/this-hallow-1.jpg",  
    "images/products/this-hallow-2.jpg"
    ],
    color: "#efe2b8",
    desc: "This is Halloween, this is Halloween.",
  },
      {
    id: 32,
    name: "La Masacre de Texas",
    category: "Tazas Ceramicas",
    theme: "Terror",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/texas.jpg"
    ],
    color: "#efe2b8",
    desc: "My family's always been in meat!",
  },
      {
    id: 33,
    name: "El Exorcista",
    category: "Tazas Ceramicas",
    theme: "Terror",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/exorcista.jpg"
    ],
    color: "#efe2b8",
    desc: "What an excellent day for an exorcism.",
  },
      {
    id: 34,
    name: "Saw",
    category: "Tazas Ceramicas",
    theme: "Terror",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/saw.jpg"
    ],
    color: "#efe2b8",
    desc: "Congratulations. You are still alive.",
  },
      {
    id: 35,
    name: "Psycho",
    category: "Tazas Ceramicas",
    theme: "Terror",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/psycho.jpg"
    ],
    color: "#efe2b8",
    desc: "We all go a little mad sometimes.",
  },
      {
    id: 36,
    name: "Terrifier",
    category: "Tazas Ceramicas",
    theme: "Terror",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/terrifier.jpg"
    ],
    color: "#efe2b8",
    desc: "Punctuality is the thief of time, dear.",
  },
      {
    id: 37,
    name: "River Plate",
    category: "Tazas Ceramicas",
    theme: "Deportes",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/river.jpg"
    ],
    color: "#efe2b8",
    desc: "Vivir y jugar con grandeza",
  },
      {
    id: 38,
    name: "Boca Juniors",
    category: "Tazas Ceramicas",
    theme: "Deportes",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/bosta-junior.jpg"
    ],
    color: "#efe2b8",
    desc: "Taza N°12",
  },
      {
    id: 39,
    name: "Independiente",
    category: "Tazas Ceramicas",
    theme: "Deportes",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/independiente.jpg"
    ],
    color: "#efe2b8",
    desc: "El rey de copas.",
  },
        {
    id: 40,
    name: "Racing Club",
    category: "Tazas Ceramicas",
    theme: "Deportes",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/racing.jpg"
    ],
    color: "#efe2b8",
    desc: "La Guardia Imperial.",
  },
        {
    id: 41,
    name: "San Lorenzo",
    category: "Tazas Ceramicas",
    theme: "Deportes",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/san-lo.jpg"
    ],
    color: "#efe2b8",
    desc: "La gloriosa",
  },
     {
    id: 42,
    name: "Lanús",
    category: "Tazas Ceramicas",
    theme: "Deportes",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/lanus.jpg"
    ],
    color: "#efe2b8",
    desc: "El mas grande del sur.",
  },
        {
    id: 43,
    name: "Inter Miami",
    category: "Tazas Ceramicas",
    theme: "Deportes",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/inter-miami.jpg"
    ],
    carouselImage: "images/products/inter-miami.jpg",
    heroFit: "cover",
    color: "#efe2b8",
    desc: "Freedom to Dream",
  },
          {
    id: 44,
    name: "Manchester City",
    category: "Tazas Ceramicas",
    theme: "Deportes",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/manchester-city.jpg"
    ],
    color: "#efe2b8",
    desc: "Since 1894",
  },
          {
    id: 45,
    name: "Manchester United",
    category: "Tazas Ceramicas",
    theme: "Deportes",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/manchester-united.jpg"
    ],
    color: "#efe2b8",
    desc: "Manchester Is Red",
  },
          {
    id: 46,
    name: "PSG",
    category: "Tazas Ceramicas",
    theme: "Deportes",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/psg.jpg"
    ],
    color: "#efe2b8",
    desc: "Ici c'est Paris",
  },
          {
    id: 47,
    name: "Real Madrid",
    category: "Tazas Ceramicas",
    theme: "Deportes",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/real-madrid.jpg"
    ],
    color: "#efe2b8",
    desc: "Hala Madrid",
  },
          {
    id: 48,
    name: "Barcelona",
    category: "Tazas Ceramicas",
    theme: "Deportes",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/barcelona.jpg"
    ],
    color: "#efe2b8",
    desc: "Més que un club",
  },
          {
    id: 49,
    name: "AC/DC",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/ac-dc.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 50,
    name: "Red Hot Chili Peppers",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/red-hot.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 51,
    name: "Queen",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/queen.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 52,
    name: "Pink Floyd",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/pink-floyd.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 53,
    name: "Led Zeppelin",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/led-zeppelin.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 54,
    name: "Rolling Stones",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/rolling-stones.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 55,
    name: "Radiohead",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/radiohead.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 56,
    name: "Black Sabbath",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/black-sabbat.jpg"
    ],
    color: "#efe2b8",
    desc: "Freedom to Dream",
  },
          {
    id: 57,
    name: "Korn",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/choclo.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 58,
    name: "Linkin Park",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/linkin.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 59,
    name: "Metallica",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/metallica.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 60,
    name: "Airbag",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/airbag-1.jpg",
      "images/products/airbag-2.jpg",
      "images/products/airbag-3.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 61,
    name: "The Weeknd",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/weeknd.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 62,
    name: "Taylor Swift",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/taylorswift.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 63,
    name: "Dua Lipa",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/dualipa.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 64,
    name: "Shakira",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/shakira.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 65,
    name: "Tini Stoessel",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/tinitinitini.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
          {
    id: 66,
    name: "Bad Bunny",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/badbunny.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
            {
    id: 67,
    name: "Romeo Santos",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/romeosantos.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
            {
    id: 68,
    name: "Ricky Martin",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/rickymartin.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
            {
    id: 69,
    name: "Luis Miguel",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/luismiguel1.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
            {
    id: 70,
    name: "Chayanne",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/chayanne.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
            {
    id: 71,
    name: "Marco Antonio Solis",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/marcoantonio.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
            {
    id: 72,
    name: "Cristian Castro",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/cristiancastro.jpg"
    ],
    color: "#efe2b8",
    desc: "",
  },
            {
    id: 73,
    name: "Abel Pintos",
    category: "Tazas Ceramicas",
    theme: "Música",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/abel-1.jpg",
      "images/products/abel-2.jpg",
      "images/products/abel-3.jpg",
    ],
    color: "#efe2b8",
    desc: "",
  },
         {
    id: 94,
    name: "Ferrari",
    category: "Tazas Ceramicas",
    theme: "Deportes",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/f1-ferr.jpg?v=20261128",
      "images/products/f1-50.jpg?v=20261128",
      "images/products/f1-ferrari.jpg?v=20261128",
    ],
    carouselImage: "images/products/f1-ferr.jpg?v=20261128",
    heroFit: "cover",
    color: "#efe2b8",
    desc: "",
  },
         {
    id: 95,
    name: "Red Bull Racing",
    category: "Tazas Ceramicas",
    theme: "Deportes",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/f1-verst.jpg?v=20261128",
      "images/products/f1-max.jpg?v=20261128",
    ],
    carouselImage: "images/products/f1-verst.jpg?v=20261128",
    heroFit: "cover",
    color: "#efe2b8",
    desc: "",
  },
         {
    id: 96,
    name: "Mclaren",
    category: "Tazas Ceramicas",
    theme: "Deportes",
    price: 12000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      "images/products/f1-mclaren.jpg?v=20261128"
    ],
    carouselImage: "images/products/f1-mclaren.jpg?v=20261128",
    heroFit: "cover",
    color: "#efe2b8",
    desc: "",
  },
       {
    id: 97,
    name: "Taza Personalizada",
    category: "Tazas Ceramicas",
    theme: "personalizados",
    price: 15000,
    capacity: "325ml",
    emoji: "📦",
    images: [
      ""
    ],
    color: "#efe2b8",
    desc: "Envianos tu diseño y lo plasmamos en tu taza.",
  },
];
function renderProducts() {
  const normalizedQuery = productSearchQuery
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es");
  const filtered = products.filter((product) => {
    const matchesCategory =
      !activeFilters.category.length || activeFilters.category.includes(product.category);
    const matchesTheme =
      !activeFilters.theme.length || activeFilters.theme.includes(product.theme);
    const searchableText = `${product.name} ${product.category} ${product.theme || ""} ${product.desc}`
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("es");
    return (
      matchesCategory &&
      matchesTheme &&
      searchableText.includes(normalizedQuery)
    );
  });

  const grid = document.getElementById("products-grid");
  if (!filtered.length) {
    grid.innerHTML = '<p class="products-empty">No encontramos productos con esa búsqueda.</p>';
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => {
        const images = getProductImages(p);
        return `
      <article class="product">
        <button class="product-open" type="button" onclick="openProductDetails(${p.id})">
          <div class="product-visual${images.length ? " has-image" : ""}" style="background: ${p.color}">
            ${images.length
              ? `<img src="${images[0]}" alt="${escapeHtml(p.name)}" loading="lazy" decoding="async" draggable="false">
                <span class="product-image-watermark" aria-hidden="true">Vetro Colore · Vetro Colore<br>Vetro Colore · Vetro Colore<br>Vetro Colore · Vetro Colore</span>`
              : `<span>${p.emoji || "📦"}</span>`}
          </div>
          <div class="product-info">
            <div class="tag">${escapeHtml(p.category)}</div>
            <h3>${escapeHtml(p.name)}</h3>
            <div class="desc">${escapeHtml(p.desc)}</div>
          </div>
        </button>
        <div class="product-purchase">
          <div class="buy-row">
            <div class="price">${money(p.price)}</div>
            <div class="product-actions">
              <button
                class="product-share"
                type="button"
                aria-label="Compartir ${escapeHtml(p.name)}"
                title="Compartir producto"
                onclick="shareProduct(${p.id})"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="18" cy="5" r="3"></circle>
                  <circle cx="6" cy="12" r="3"></circle>
                  <circle cx="18" cy="19" r="3"></circle>
                  <path d="m8.7 10.7 6.6-4.4m-6.6 7 6.6 4.4"></path>
                </svg>
              </button>
              <button class="add" aria-label="Agregar ${escapeHtml(p.name)}" onclick="addToCart(${p.id})">+</button>
            </div>
          </div>
        </div>
      </article>`;
      },
    )
    .join("");
}

function formatFilterValue(key, value) {
  if (key === "category") {
    return value
      .replace("Ceramicas", "Cerámicas")
      .replace("Plasticas", "Plásticas")
      .replace("Magicas", "Mágicas");
  }
  return value;
}

function renderFilterOptions() {
  const facets = [
    {
      key: "category",
      label: "Tipo de taza",
      defaults: ["Tazas Ceramicas", "Tazas Plasticas", "Tazas Magicas", "Mates"],
    },
    {
      key: "theme",
      label: "Temática",
      defaults: ["Series", "Películas", "Anime", "Deportes", "Videojuegos", "Personalizados","Terror"],
    },
  ];

  document.getElementById("filter-options").innerHTML = facets
    .map(({ key, label, defaults }) => {
      const values = [
        ...new Set([
          ...defaults,
          ...products.map((product) => product[key]).filter(Boolean),
        ]),
      ];
      if (!values.length) return "";

      return `
        <fieldset class="filter-option-group">
          <legend>${label}</legend>
          ${values
            .map(
              (value) => `
                <label class="filter-option">
                  <input
                    type="checkbox"
                    data-filter-key="${key}"
                    value="${escapeHtml(value)}"
                    ${draftFilters[key].includes(value) ? "checked" : ""}
                  >
                  <span>${escapeHtml(formatFilterValue(key, value))}</span>
                </label>`,
            )
            .join("")}
        </fieldset>`;
    })
    .join("");
}

function updateFilterButton() {
  const count = Object.values(activeFilters).reduce((total, values) => total + values.length, 0);
  const badge = document.getElementById("filter-count");
  badge.textContent = count;
  badge.hidden = count === 0;
  document
    .getElementById("open-product-filters")
    .classList.toggle("has-active-filters", count > 0);
}

function copyFilters(filters) {
  return {
    category: [...filters.category],
    theme: [...filters.theme],
  };
}

function applyProductFilters() {
  activeFilters = copyFilters(draftFilters);
  updateFilterButton();
  renderProducts();
  document.getElementById("product-filter-dialog").close();
}

function clearProductFilters() {
  activeFilters = { category: [], theme: [] };
  draftFilters = copyFilters(activeFilters);
  updateFilterButton();
  renderProducts();
  document.getElementById("product-filter-dialog").close();
}

function getProductImages(product) {
  const images = Array.isArray(product.images)
    ? product.images.filter(Boolean)
    : product.image
      ? [product.image]
      : [];
  return images.map(getOptimizedImagePath);
}

function getOptimizedImagePath(image) {
  const queryIndex = image.indexOf("?");
  const query = queryIndex < 0 ? "" : image.slice(queryIndex);
  let sourcePath = queryIndex < 0 ? image : image.slice(0, queryIndex);

  if (sourcePath.startsWith("images/productos/")) {
    sourcePath = sourcePath
      .replace("images/productos/", "images/products/")
      .replace(/\.(?:png|jpe?g)$/i, ".jpg");
  }
  if (!sourcePath.startsWith("images/products/")) return image;

  return sourcePath
    .replace("images/products/", "images/optimized/productos/")
    .replace(/\.(?:png|jpe?g)$/i, ".jpg") + query;
}

