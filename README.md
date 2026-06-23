# Impressora3D (VoxelVault)

Marketplace demo de modelos STL para impressão 3D — monorepo com backend Express e frontend Angular.

**Demo alvo:** [demo.cosmunsoftwares.com.br](https://demo.cosmunsoftwares.com.br)

## Stack

| Camada    | Tecnologia                          |
|-----------|-------------------------------------|
| Backend   | Node.js, Express, TypeScript        |
| Frontend  | Angular 19, Tailwind CSS, Three.js  |
| Dados     | Mock in-memory (demo)               |

## Desenvolvimento local

```bash
# Instalar dependências (raiz + backend + frontend)
npm run install:all

# Subir backend (:3000) + frontend (:4200) em paralelo
npm run dev
```

- Frontend: http://localhost:4200  
- API: http://localhost:3000/api/health  

## Build de produção

```bash
npm run build    # compila backend + frontend
npm run start    # sobe Express servindo API + SPA
```

Acesse http://localhost:3000 — frontend e API no mesmo origin.

## Estrutura

```
impressora3d/
├── backend/          # API REST mock
├── frontend/         # SPA Angular (VoxelVault)
├── deploy/           # Nginx, PM2 e script de deploy
└── package.json      # scripts do monorepo
```

## Rotas da aplicação

| Rota        | Descrição                    |
|-------------|------------------------------|
| `/`         | Home com destaques           |
| `/catalog`  | Catálogo completo + filtros  |
| `/product/:id` | Detalhe do modelo + 3D    |
| `/creator`  | Publicar modelo (demo)       |
| `/profile`  | Biblioteca de downloads      |

## Deploy na VPS

Consulte [deploy/DEPLOY.md](./deploy/DEPLOY.md) para instruções completas de publicação em `demo.cosmunsoftwares.com.br`.

Resumo:

1. Clonar repo em `/var/www/impressora3d`
2. `npm run install:all && npm run build`
3. `pm2 start deploy/ecosystem.config.cjs`
4. Configurar Nginx + Certbot

## Repositório

```bash
git remote add origin https://github.com/SEU_USUARIO/impressora3d.git
git push -u origin main
```

Substitua `SEU_USUARIO` pela organização ou conta GitHub (ex.: `cosmunsoftwares`).

## Licença

Projeto privado — demo comercial Cosmun Softwares.
