# ¿Qué Mexología Eres?

Quiz identitario de **Indio Mexología** — 6 preguntas que clasifican al usuario en uno de cuatro arquetipos mexólogos y generan una tarjeta de identidad compartible como imagen PNG.

## Stack

- React 18 + Vite
- CSS puro con custom properties (tokens del branding oficial)
- `html2canvas` para exportar la tarjeta como PNG
- Web Share API (con fallback de descarga)
- 100% client-side, sin backend
- PWA (manifest.json incluido)

## Arquetipos

| Letra | Nombre | Sabor | Color principal |
|-------|--------|-------|-----------------|
| A | Guerrero Chamoyero | Chamoy Tamarindo | `#A4123F` |
| B | Relajo Fresco | Limón y Hierbabuena | `#00843D` |
| C | Fuego Tropical | Piña Picante | `#CF7F00` |
| D | Noche Oscura | Espresso Intenso | `#653024` |

Colores tomados de la paleta secundaria oficial del Playbook Brandworld (Pantone 7426 C, 348 C, 145 C, 483 C).

## Tipografías

- **Display:** Damn Regular (oficial, en `/public/fonts`)
- **Script:** Century of Brush (oficial, en `/public/fonts`)
- **Body:** Oswald (Google Fonts, sustituto oficial de Lektorat según el Playbook)
- **Web fallbacks:** Protest Anton, Protest Riot (Google Fonts, sustitutos oficiales)

## Estructura

```
src/
├── data/            # Preguntas, arquetipos, recetas
├── utils/           # Clasificador, generador de códigos, exportador de tarjeta
├── components/      # Logo, ProgressBar, QuestionCard, OptionButton, ShareCard
├── screens/         # Landing, Quiz, Loading, Result, Recipe
├── styles/          # tokens.css, global.css, animations.css
├── App.jsx          # Máquina de estados de las 5 pantallas
└── main.jsx
public/
├── brand/           # Logos y vitroleros (PNG/JPG oficiales)
├── fonts/           # Damn-Regular.ttf, CenturyOfBrush-Regular.otf
├── manifest.json    # PWA
└── favicon.svg
```

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de producción en /dist
npm run preview  # preview del build
```

## Deploy en Vercel

El proyecto está pre-configurado (`vercel.json`). Opciones:

**A. Vía CLI:**
```bash
npm i -g vercel
vercel              # primer deploy (preview)
vercel --prod       # producción
```

**B. Vía Dashboard (recomendado):**
1. Sube el repo a GitHub
2. En vercel.com → New Project → Import Git Repository
3. Vercel detecta automáticamente Vite. Solo confirma `npm run build` y `dist`
4. Deploy

## Personalización rápida

- Cambiar **preguntas:** `src/data/questions.js`
- Cambiar **copy de arquetipos:** `src/data/archetypes.js`
- Cambiar **recetas:** `src/data/recipes.js`
- Cambiar **colores:** `src/styles/tokens.css`
- Cambiar **reglas de desempate:** `src/utils/classifier.js`
