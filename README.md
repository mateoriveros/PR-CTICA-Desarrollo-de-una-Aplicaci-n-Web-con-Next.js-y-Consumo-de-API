This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Preguntas de Reflexión

**1. ¿Qué ventajas tiene usar componentes reutilizables?**

Los componentes reutilizables permiten escribir el código una sola vez y usarlo en múltiples partes de la aplicación.

**2. ¿Qué diferencia hay entre CSS global y CSS por componente?**

El CSS global afecta a toda la aplicación, mientras que el CSS por componente solo aplica estilos a ese componente específico, evitando conflictos entre estilos.

**3. ¿Qué sucede si la API falla?**

Si la API falla, el bloque catch captura el error y muestra un mensaje al usuario indicando que no se pudieron cargar los productos.
**4. ¿Por qué es importante separar lógica y presentación?**

Separar la lógica de la presentación hace que el código sea más fácil de leer, mantener y modificar. Si algo falla, es más fácil encontrar el problema ya que cada parte tiene una responsabilidad específica.