// Los 4 arquetipos mexólogos.
// Colores alineados con la paleta secundaria oficial del Playbook Brandworld.

export const ARCHETYPES = {
  A: {
    id: "chamoyero",
    key: "A",
    name: "Guerrero Chamoyero",
    subtitle: "El que se avienta sin pensarlo dos veces",
    tagline: "Intenso, leal y con sabor a tradición. Donde hay chamoy, hay plan.",
    description:
      "La Mexología es tu lenguaje natural — la inventaste antes de que tuviera nombre. No lees recetas porque ya sabes: le echas lo que hay y siempre sale bien. Eso es ser Guerrero Chamoyero.",
    sabor: "Chamoyada con Chiltepín",
    saborTag: "Chamoy Tamarindo",
    territorio: "Tianguis · Mercado · Fiesta en patio",
    destilado: "Tequila blanco o Mezcal joven",
    hashtag: "#GuerreroChamoyero",
    stat: "38% de Mexólogos",
    color: {
      primary: "#A4123F",   // Pantone 7426 C
      dark:    "#6E0A2A",
      accent:  "#DA291C",   // Pantone 485 C
      light:   "#FAECE7",
      text:    "#FFFFFF",
    },
    image: "/brand/vitrolero-tamarindo.png",
    vitroleroImage: "/brand/vitrolero-tamarindo.png",
  },
  B: {
    id: "fresco",
    key: "B",
    name: "Relajo Fresco",
    subtitle: "El que junta a todos sin hacer escándalo",
    tagline: "Tranquilo, buen pedazo y siempre al cien. La Mexología del que junta a todos.",
    description:
      "Tú eres el que avisa, el que trae, el que organiza. Y cuando hay buen trago para todos, eso también fue idea tuya. Sin protagonismo, pero sin ti no hay reunión.",
    sabor: "Jamaiquita con Limón y Hierbabuena",
    saborTag: "Limón y Hierbabuena",
    territorio: "Azotea · Cancha · Dominguera en parque",
    destilado: "Vodka o Ron blanco",
    hashtag: "#RelajoFresco",
    stat: "29% de Mexólogos",
    color: {
      primary: "#00843D",   // Pantone 348 C
      dark:    "#006030",
      accent:  "#43B02A",   // Pantone 361 C
      light:   "#E1F5EE",
      text:    "#FFFFFF",
    },
    image: "/brand/vitrolero-tamarindo.png",
    vitroleroImage: "/brand/vitrolero-tamarindo.png",
  },
  C: {
    id: "fuego",
    key: "C",
    name: "Fuego Tropical",
    subtitle: "El alma de la fiesta que nadie pidió pero todos necesitaban",
    tagline: "Atrevido, ruidoso y alma de fiesta. Si hay mojito y chiltepín, hay Fuego Tropical.",
    description:
      "Eres el que descubrió la receta esta semana y ya la trajo al festival. La foto ya está en stories. El sabor ya lo copió la mitad del grupo. Tú no esperas tendencias — las haces.",
    sabor: "Mojito Mexo con Indio Oscura",
    saborTag: "Mojito Mexo",
    territorio: "Festival · Vive Latino · Concierto · Antro de día",
    destilado: "Mezcal joven o Tequila reposado",
    hashtag: "#FuegoTropical",
    stat: "21% de Mexólogos",
    color: {
      primary: "#CF7F00",   // Pantone 145 C
      dark:    "#8B4500",
      accent:  "#FFCD00",   // Pantone 116 C
      light:   "#FAEEDA",
      text:    "#FFFFFF",
    },
    image: "/brand/vitrolero-tamarindo.png",
    vitroleroImage: "/brand/vitrolero-tamarindo.png",
  },
  D: {
    id: "oscuro",
    key: "D",
    name: "Noche Oscura",
    subtitle: "El que sabe por qué la cerveza oscura hace la diferencia",
    tagline: "Preciso, intenso y sin apología. La Mexología del que sabe por qué funciona.",
    description:
      "Sabes por qué la Indio oscura aguanta lo que otras no aguantan. Tienes receta propia y razones para defenderla. Eso no es pretensión — es criterio. La Noche Oscura no improvisa: investiga.",
    sabor: "Espresso con Indio Oscura",
    saborTag: "Espresso Intenso",
    territorio: "Bar de barrio · Cantina moderna · After",
    destilado: "Whisky, Mezcal añejo o Ron oscuro",
    hashtag: "#NocheOscura",
    stat: "12% de Mexólogos",
    color: {
      primary: "#653024",   // Pantone 483 C
      dark:    "#2A150E",
      accent:  "#C6AA76",   // Dorado Indio
      light:   "#EFE5DD",
      text:    "#FFFFFF",
    },
    image: "/brand/vitrolero-tamarindo.png",
    vitroleroImage: "/brand/vitrolero-tamarindo.png",
  },
};

export const ARCHETYPE_LIST = Object.values(ARCHETYPES);
