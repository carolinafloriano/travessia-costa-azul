# Travessia Costa Azul — Site Institucional

Site estático institucional para a **Travessia Costa Azul**, uma regata de vela fictícia entre os portos de Cascais, Setúbal, Sines e Lagos, realizada de 12 a 18 de setembro de 2026.

---

## Estrutura do Projeto

```
institutional-nautical/
├── index.html            # Página inicial (hero, percursos, calendário)
├── regulamento.html      # Regulamento oficial estruturado com índice lateral
├── classificacoes.html   # Tabela de resultados ordenável por coluna
├── equipas.html          # Grid de equipas e embarcações com filtros
├── contactos.html        # Formulário de contacto + mapa embutido
│
├── css/
│   └── style.css         # Estilos partilhados (único ficheiro CSS)
│
├── js/
│   ├── main.js           # Navbar (scroll + menu mobile + link ativo)
│   ├── classificacoes.js # Ordenação de tabela (JS puro)
│   └── contactos.js      # Validação de formulário (JS puro)
│
└── README.md
```

---

## Tecnologias Utilizadas

| Tecnologia | Detalhe |
|------------|---------|
| HTML5 | Semântica completa (`header`, `main`, `footer`, `article`, `nav`, `section`) |
| CSS3 | Custom Properties (variáveis), Grid, Flexbox, `clamp()`, `@media` queries |
| JavaScript ES6+ | Vanilla puro — zero dependências externas |
| Google Fonts | Montserrat (títulos) + Lora (corpo de texto) via `@import` |
| OpenStreetMap | Mapa embutido via `<iframe>` sem chave de API |
| SVG inline | Todos os ícones e ilustrações são SVG inline — sem bibliotecas de ícones |

**Nenhuma dependência externa de runtime.** Sem React, Vue, jQuery, Bootstrap, nem qualquer npm package.

---

## Funcionalidades

### Navegação
- Menu fixo no topo com scroll behaviour (transparente → sólido ao fazer scroll)
- Menu hambúrguer para mobile com animação CSS
- Link ativo detetado automaticamente via `location.pathname`

### Página Inicial (`index.html`)
- Hero section com gradiente CSS, ilustração SVG e efeito de ondas
- Cards de estatísticas (milhas, equipas, percursos)
- 3 cards de percurso (Leg 1-2-3) com detalhes
- Timeline de datas-chave do evento
- Grid de cards de destaque do evento

### Regulamento (`regulamento.html`)
- Layout de 2 colunas (TOC lateral sticky + conteúdo)
- 8 secções com subsecções, listas e notas destacadas
- TOC (table of contents) com links de âncora

### Classificações (`classificacoes.html`)
- 3 tabelas separadas por classe (IRC, ORC, Cruzeiro)
- Ordenação por qualquer coluna (clique no cabeçalho) — ascendente/descendente
- Pesquisa em tempo real por equipa, skipper ou embarcação
- Filtro por classe
- Medalhas para os 3 primeiros classificados

### Equipas (`equipas.html`)
- Grid responsivo de cards (1 → 2 → 4 colunas)
- Filtro por classe e por país de origem
- Pesquisa por texto

### Contactos (`contactos.html`)
- Formulário com validação client-side completa (sem backend):
  - Nome (mín. 3 caracteres)
  - Email (formato válido)
  - Assunto (dropdown obrigatório)
  - Mensagem (mín. 20 caracteres)
  - Checkbox de Política de Privacidade
- Feedback de erro por campo (mensagem específica + estilo visual)
- Validação ao `blur` + limpeza de erros ao `input`
- Mensagem de sucesso após envio (com simulação de delay)
- Mapa OpenStreetMap embutido (Marina de Cascais)

### Footer
- Ícones SVG inline (Facebook, Instagram, YouTube, X/Twitter)
- Links de navegação e informação
- Responsivo (1 → 2 → 3 colunas)

---

## Design

### Paleta de Cores

| Token | Cor | Hex |
|-------|-----|-----|
| `--navy` | Azul marinho principal | `#1A3A5C` |
| `--navy-dark` | Azul marinho escuro | `#0D2336` |
| `--navy-mid` | Azul marinho médio | `#244D75` |
| `--blue` | Azul médio | `#2E6DA4` |
| `--blue-pale` | Azul claro (fundos) | `#D4E6F5` |
| `--gold` | Dourado (acentos, CTAs) | `#C9A84C` |
| `--white` | Branco puro | `#FFFFFF` |

### Tipografia
- **Montserrat** (Google Fonts) — todos os títulos, labels, botões, navegação
- **Lora** (Google Fonts, serif) — corpo de texto, parágrafos
- Tamanhos responsivos via `clamp()`

### Responsividade (Mobile-First)
| Breakpoint | Layout |
|-----------|--------|
| < 560px | 1 coluna, menu hamburger |
| ≥ 560px | Grid 2-3 colunas para cards |
| ≥ 768px | Menu desktop, layout 2 colunas para regulamento/contactos |
| ≥ 1024px | Grid 4 colunas para equipas |

---

## Como Correr Localmente

O site é 100% estático — basta abrir os ficheiros HTML num browser.

### Opção 1 — Abrir directamente
```bash
# Abrir a página inicial no browser padrão (Linux)
xdg-open index.html

# macOS
open index.html
```

### Opção 2 — Servidor local com Python (recomendado)
Evita problemas com CORS no mapa e nos scripts:

```bash
# Python 3
python3 -m http.server 8080

# Aceder em: http://localhost:8080
```

### Opção 3 — VS Code Live Server
Instalar a extensão [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) e clicar em **"Go Live"** na barra de estado.

### Opção 4 — Node.js (npx serve)
```bash
npx serve .
# Aceder em: http://localhost:3000
```

---

## Inicializar Repositório Git e Push para GitHub

### 1. Inicializar o repositório local

```bash
cd institutional-nautical
git init
git add .
git commit -m "feat: site institucional Travessia Costa Azul 2026"
```

### 2. Criar repositório no GitHub

Aceder a [github.com/new](https://github.com/new) e criar um repositório chamado `travessia-costa-azul` (ou o nome que preferir), **sem** inicializar com README.

### 3. Ligar e fazer push

```bash
git remote add origin https://github.com/SEU_UTILIZADOR/travessia-costa-azul.git
git branch -M main
git push -u origin main
```

### 4. Publicar com GitHub Pages (opcional)

No repositório GitHub, aceder a **Settings → Pages → Source** e selecionar `main / root`. O site ficará disponível em:

```
https://SEU_UTILIZADOR.github.io/travessia-costa-azul/
```

---

## Notas Técnicas

- O mapa (OpenStreetMap iframe) requer ligação à internet.
- A fonte Google Fonts requer ligação à internet; em modo offline, o browser aplica o fallback (`Georgia, serif` / `sans-serif`).
- O formulário de contacto **não tem backend** — os dados são apenas validados no cliente e não são enviados para nenhum servidor.
- Todos os links de redes sociais apontam para `#` (placeholder).

---

*Projeto fictício criado para fins educativos e demonstrativos.*
