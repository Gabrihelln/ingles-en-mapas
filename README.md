# Inglés en Mapas: página de venta (LATAM, US$ 5 / US$ 9)

Site estático (HTML, CSS e JS puros), pronto para a Vercel. Não precisa de build.

## Publicar na Vercel
1. Em vercel.com, clique em **Add New → Project** e importe este repositório.
2. Framework Preset: **Other**. Deixe Build Command e Output Directory vazios.
3. Clique em **Deploy**. Cada push na branch `main` publica de novo sozinho.

## Pendências antes de anunciar
- **Checkout:** vazio. Colar os links em `CHECKOUT` no `site.js` (`basico` US$ 5 e `completo` US$ 9). Os botões da oferta levam as UTMs do anúncio junto.
- **Meta Pixel:** ainda não instalado. Colar o código no `<head>` do `index.html`, no lugar do comentário "Meta Pixel". O evento CliqueCheckout já está pronto no `site.js`.
