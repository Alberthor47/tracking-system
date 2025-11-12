# Frontend (Next.js) — instrucciones

Este directorio contendrá la aplicación Next.js (TypeScript) para el admin dashboard y la vista pública.

Sugerencia para crear el proyecto:

```bash
# desde la raíz del repo
npx create-next-app@latest frontend --typescript --eslint
cd frontend
pnpm add -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
pnpm add @apollo/client graphql
```

Recomendaciones:
- Usa `@auth0/nextjs-auth0` para autenticar el dashboard.
- Integra Tailwind CSS para un workflow rápido de UI.
- Configura `NEXT_PUBLIC_API_URL` apuntando al endpoint GraphQL del backend.
 
Nota sobre localización:
- La UI pública (la página que ven los clientes) debe mostrarse en español. El contenido del admin/dashboard puede permanecer en inglés.
