# Backend (NestJS) — instrucciones

Este directorio contendrá la API en NestJS (GraphQL code-first) y los esquemas Mongoose.

Sugerencia para crear el proyecto:

```bash
# desde la raíz del repo
npx @nestjs/cli new backend --package-manager pnpm
cd backend
pnpm add @nestjs/graphql @nestjs/mongoose mongoose graphql apollo-server-express @nestjs/config
```

Recomendaciones iniciales:
- Configura `@nestjs/config` y carga variables desde el `.env`.
- Añade módulos `clients` y `orders` con sus schemas Mongoose.
- Implementa resolvers GraphQL y un guard para Auth0 (JWT validation).
- Usa `aws-sdk` (o `@aws-sdk/client-s3` + `@aws-sdk/s3-request-presigner`) para generar pre-signed URLs apuntando a Vultr.
