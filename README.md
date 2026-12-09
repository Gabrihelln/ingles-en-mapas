# Inglés en Mapas: página de venta (LATAM, US$ 5 / US$ 9)

Site estático (HTML, CSS e JS puros), pronto para a Vercel. Não precisa de build.

## Publicar na Vercel
1. Em vercel.com, clique em **Add New → Project** e importe este repositório.
2. Framework Preset: **Other**. Deixe Build Command e Output Directory vazios.
3. Clique em **Deploy**. Cada push na branch `main` publica de novo sozinho.

## Pendências antes de anunciar
- **Checkout:** Básico (US$ 5) na Kiwify, https://pay.kiwify.com/BbmMLlx. Falta o Completo (US$ 9), em `CHECKOUT.completo` no `site.js`. Os botões da oferta levam as UTMs do anúncio junto.
- **Meta Pixel:** ainda não instalado. Colar o código no `<head>` do `index.html`, no lugar do comentário "Meta Pixel". O evento CliqueCheckout já está pronto no `site.js`.
