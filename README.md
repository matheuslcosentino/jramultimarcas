# JRA Multimarcas — Mecânica Automotiva — Landing page

Site estático (HTML + CSS + JS, sem build) da oficina JRA Multimarcas, em São Domingos, Navegantes – SC.
Bibliotecas via CDN: GSAP 3.13 + ScrollTrigger e Lenis 1.3.

## Visualizar

Dê dois cliques em `index.html`, ou rode o comando abaixo e acesse `http://localhost:5580`.

```bash
python -m http.server 5580
```

Para ver com animações num PC que está com "efeitos de animação" desligados, use `index.html?animacoes=on`.
A faixa vermelha com os serviços roda sempre, como letreiro, e pausa ao passar o mouse.

## Editar

Tudo fica em `assets/js/config.js`: WhatsApp, Facebook, endereço, horários, nota, serviços, sintomas, avaliações, comodidades e FAQ.

- O status "Aberto / Fechado" usa os horários e roda no fuso de Brasília.
- Cada serviço e cada sintoma abre o WhatsApp com uma mensagem pronta.
- O formulário de orçamento monta a mensagem (nome, carro, ano, serviço e problema) e abre o WhatsApp. Nada é salvo no site.

## Fontes (conferidas em 02/12/2026)

- **Logo:** enviada pelo cliente (original em `_originais/`). O fundo preto foi tirado para a logo funcionar sobre qualquer cor.
- **Google Maps ("Jra multimarcas navegantes"):** endereço, WhatsApp (47) 99931-1801, horários, nota 5,0 (5 avaliações), 3 avaliações com texto, serviços citados numa avaliação, acessibilidade, banheiro, pagamentos e "é recomendado marcar hora".
- **Receita Federal (via Solutudo):** razão social Jose Rodrigues Alves - JRA Multimarcas, CNPJ 24.843.753/0001-27, aberta em 20/05/2016.
- **Texto enviado pelo cliente:** "atuação na área desde 1986" (usado no "40 anos na mecânica").

## O que confirmar com o cliente

1. **Horário de sexta:** no Google aparece "03:30 às 18:30", o que parece erro de digitação. O site usa 06:30, como nos outros dias. Vale corrigir também na ficha do Google.
2. **Desde 1986:** veio de divulgação local; a empresa atual foi aberta em 2016. Se não for exato, mude `since` no `config.js`.
3. **CEP:** o Google mostra 88370-700 e a Receita, 88370-750. O site usa o do Google.
4. **Número de WhatsApp:** a primeira mensagem dizia "9931-1801"; o Google confirma (47) 99931-1801, que é o usado.

## Antes de publicar

Domínio atual: `https://jramultimarcas.vercel.app`. Se mudar, troque em `index.html` (meta tags e JSON-LD), `robots.txt` e `sitemap.xml`. A imagem de prévia do WhatsApp (`assets/img/og-image.jpg`) usa esse endereço.

Envie tudo para a hospedagem, exceto `_originais/` e `.claude/`.
