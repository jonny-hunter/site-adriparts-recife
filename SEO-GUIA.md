# Checklist Final de Ativação: adriparts.com.br (Google, IAs e Tráfego Pago)

O código do site, o `CNAME`, `robots.txt`, `sitemap.xml`, `llms.txt`, o `Schema.org` (`@graph`) e o Guia de Diagnósticos para buscas no Google e IAs já estão 100% configurados para **`https://adriparts.com.br/`**.

Para concluir a ativação no ar e começar a aparecer no Google, ChatGPT Search, Gemini e Perplexity, siga estes passos rápidos na sua conta:

---

## Passo 1 — Apontar o DNS de `adriparts.com.br` no Registro.br para o GitHub Pages
No painel DNS do **Registro.br** (ou onde gerencia o DNS de `adriparts.com.br`), crie os seguintes registros:

### Registros tipo `A` (para `adriparts.com.br` raiz):
- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

### Registro tipo `CNAME` (para `www.adriparts.com.br`):
- **Nome / Host:** `www`
- **Valor / Destino:** `jonny-hunter.github.io`

*(Após salvar o DNS no Registro.br — leva de 15 minutos a algumas horas para propagar — entre no GitHub em **Settings → Pages**, confira o domínio `adriparts.com.br` e marque **Enforce HTTPS**.)*

---

## Passo 2 — Cadastrar no Google Search Console e no Bing Webmaster Tools
1. **Google Search Console** (`search.google.com/search-console`):
   - Adicione a propriedade `https://adriparts.com.br/`
   - Em **Sitemaps**, envie: `https://adriparts.com.br/sitemap.xml`
2. **Bing Webmaster Tools** (`bing.com/webmasters`) + **Bing Places** (`bingplaces.com`):
   - Cadastre `https://adriparts.com.br/` e envie `https://adriparts.com.br/sitemap.xml`
   - *(O ChatGPT Search e o Microsoft Copilot usam diretamente os dados do Bing.)*

---

## Passo 3 — Atualizar o Perfil da Empresa no Google (Google Meu Negócio)
- No campo **Website**, coloque: `https://adriparts.com.br/`
- Confira se Nome (`Adriparts`), Endereço (`R. Ver. Rodolfo Francelino Aragão - Nova Santa Cruz, Santa Cruz do Capibaribe - PE, 55190-000`), Telefone (`(81) 98651-2621`) e Horários (`Seg–Sex 07:00–18:00 | Sáb–Dom 07:00–13:00`) estão idênticos aos do site.
- Peça aos clientes satisfeitos para avaliarem citando **o serviço** e **Santa Cruz do Capibaribe** (meta: sair de 2 para 30+ avaliações).

---

## Passo 4 — Citações locais (Instagram, Apple Maps e Guias)
- Coloque `https://adriparts.com.br/` na bio do Instagram e Facebook junto com o endereço de Nova Santa Cruz.
- Cadastre no **Apple Business Connect** (`businessconnect.apple.com`) para fortalecer recomendações na Siri/Apple.
