# Portfólio — Adrian Jaquier

Portfólio profissional de infraestrutura e cibersegurança. React + Vite, Tailwind CSS v4, GSAP e OGL.

## Rodando localmente

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção em dist/
npm run preview  # serve o build local
npm run lint     # oxlint
```

## Deploy na Cloudflare Pages

Ao conectar o repositório, a configuração é:

| Campo | Valor |
| --- | --- |
| Framework preset | Vite |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | 20 ou superior |

Não há variáveis de ambiente a definir — o site é totalmente estático.

## Estrutura

```
src/
  components/    seções da página (Hero, About, Skills, Services, Portfolio, Contact, Footer)
  data/          profile.js (contato e redes) e translations.js (pt-BR e en)
  hooks/         animações de scroll e rolagem suave
  context/       troca de idioma
public/          favicon e foto
```

Textos dos dois idiomas ficam em `src/data/translations.js`; contato e redes sociais,
em `src/data/profile.js`.
