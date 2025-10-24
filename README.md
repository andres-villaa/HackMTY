# my-app

Proyecto React con Tailwind CSS y componentes de Material Tailwind.

## Descripción

Este repositorio contiene una app creada con Create React App, con Tailwind CSS y algunos componentes de `@material-tailwind/react`. Incluye ejemplos de sidebar, tarjetas y un componente `LineChart` implementado con ApexCharts.

Estructura relevante:
- `src/` — código fuente React
- `src/components/` — componentes (CardDefault, SidebarWithContentSeparator, LineChart, etc.)
- `tailwind.config.js`, `postcss.config.js` — configuración Tailwind/PostCSS

## Scripts útiles

Instalar dependencias:

```bash
npm install
```

Desarrollo:

```bash
npm start
```

Build de producción:

```bash
npm run build
```

## Notas importantes

- Se añadió `LineChart` usando `apexcharts` + `react-apexcharts`.
- Tailwind está configurado para procesar también las clases dentro de `@material-tailwind/react` (ver `tailwind.config.js`).

## Subir a GitHub (opcional)

Puedes crear un repositorio remoto en GitHub y subir este proyecto con:

```bash
# crea el repo usando la CLI de GitHub (opcional)
gh repo create <usuario>/<repo-name> --public --source=. --remote=origin --push

# o, si creas el repo en github.com manualmente:
git remote add origin git@github.com:<usuario>/<repo-name>.git
git push -u origin main
```

Si quieres que cree el repositorio remoto por ti, dime y te guío o lo intento con la CLI si autorizas.

---

El resto del README original de Create React App se conserva más abajo si lo necesitas.
