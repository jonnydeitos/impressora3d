# Deploy na VPS — demo.cosmunsoftwares.com.br

Guia para publicar a demo do marketplace VoxelVault (Impressora3D) em produção.

## Requisitos na VPS

- Ubuntu 22.04+ (ou similar)
- Node.js 20+
- Nginx
- PM2 (`npm install -g pm2`)
- Git
- Certbot (HTTPS com Let's Encrypt)

## 1. DNS

Aponte o subdomínio para o IP da VPS:

| Tipo | Nome | Valor        |
|------|------|--------------|
| A    | demo | IP_DA_VPS    |

Aguarde a propagação antes de emitir o certificado SSL.

## 2. Clonar o repositório

```bash
sudo mkdir -p /var/www
sudo chown $USER:$USER /var/www
git clone https://github.com/SEU_USUARIO/impressora3d.git /var/www/impressora3d
cd /var/www/impressora3d
npm run install:all
npm run build
```

## 3. PM2 (processo Node)

```bash
pm2 start deploy/ecosystem.config.cjs
pm2 save
pm2 startup   # siga as instruções exibidas para iniciar no boot
```

A aplicação sobe na porta **3000** e serve o frontend Angular + API Express no mesmo processo.

Teste localmente na VPS:

```bash
curl http://127.0.0.1:3000/api/health
```

## 4. Nginx (proxy reverso)

```bash
sudo cp deploy/nginx-demo.cosmunsoftwares.com.br.conf \
  /etc/nginx/sites-available/demo.cosmunsoftwares.com.br

sudo ln -s /etc/nginx/sites-available/demo.cosmunsoftwares.com.br \
  /etc/nginx/sites-enabled/

sudo nginx -t
sudo systemctl reload nginx
```

## 5. HTTPS (Let's Encrypt)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d demo.cosmunsoftwares.com.br
```

O Certbot atualiza o bloco `server` do Nginx automaticamente.

## 6. Atualizações futuras

Na VPS, dentro do diretório do projeto:

```bash
chmod +x deploy/deploy.sh
./deploy/deploy.sh
```

Ou manualmente:

```bash
cd /var/www/impressora3d
git pull
npm run install:all
npm run build
pm2 reload impressora3d
```

## Estrutura em produção

```
Internet → Nginx (:443) → Node/Express (:3000)
                              ├── /api/*   → rotas da API
                              └── /*       → Angular (SPA)
```

## Variáveis de ambiente

| Variável   | Padrão       | Descrição              |
|------------|--------------|------------------------|
| NODE_ENV   | production   | Ativa serve do Angular |
| PORT       | 3000         | Porta do Express       |

Copie `.env.example` para `.env` se preferir carregar variáveis por arquivo (PM2 já define as principais).

## Troubleshooting

- **502 Bad Gateway:** PM2 parado ou porta errada — `pm2 logs impressora3d`
- **Página em branco:** build ausente — `npm run build` na raiz
- **API 404:** confirme que `NODE_ENV=production` está definido no PM2
- **Rotas Angular 404 ao recarregar:** Nginx deve proxy tudo para Node (config incluída)
