# Lotería CDMX 🎴

Una web colorida estilo cartoon para explorar **189 lugares de la Ciudad de México** (comida, cultura, compras y entretenimiento) como si fueran cartas de lotería.

## Qué puedes hacer

- **🎴 Sácame una carta** — elige una categoría (o "Sorpréndeme") y la ruleta baraja la ciudad y te revela un lugar al azar, con confetti incluido.
- **🗓️ Plan del día** — genera un itinerario completo: desayuno ☕, cultura 🏛️, comida fuerte 🌮, compras 🛍️ y algo para cerrar la noche 🎉. Puedes re-tirar cada parada con 🎲 o copiar el plan con enlaces a Google Maps.
- **🔍 Explorador** — busca (sin preocuparte por acentos), filtra por categoría o por estado (pendientes, visitados, favoritos).
- **✅ Pasaporte chilango** — marca los lugares que ya visitaste (se guardan en tu navegador con localStorage), junta insignias y ve tu progreso por categoría.
- **⭐ Favoritos** — guarda los lugares que no te quieres perder.

## Correr el proyecto

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v4 (tokens de diseño en `src/app/globals.css`)
- `canvas-confetti` para las celebraciones
- Tipografías: Lilita One + Baloo 2 vía `next/font`

## Datos

Los lugares viven en `src/data/lugares.ts`, generado a partir de `../lugares.txt`. Cada lugar tiene `id`, `titulo`, `texto`, `url` (Google Maps), `etiqueta` y `direccion`.

El progreso del usuario se guarda en localStorage bajo las claves `cdmx:visitados`, `cdmx:favoritos` y `cdmx:plan`.
