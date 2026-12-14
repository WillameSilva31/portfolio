# Data Model: Portfólio Pessoal v2

**Fonte dos valores**: `referencias/conteudo.md` (textos) e `referencias/design.md` (visual).
Os tipos ficam em `src/content/types.ts`; os dados, em `src/content/*.ts`. Componentes nunca
contêm texto de conteúdo fixo, só recebem estes dados por props.

## Entidades de conteúdo

### Screen (tela/seção)

| Campo | Tipo | Regra |
|---|---|---|
| `id` | `'home' \| 'sobre' \| 'experiencia' \| 'projetos' \| 'habilidades' \| 'formacao' \| 'contato'` | único; também é o hash (`#id`) e o `id` da seção |
| `number` | `1..7` | ordem fixa; exibido como `NN` com dois dígitos |
| `label` | `string` | rótulo do menu e da paginação (ex.: "Projetos") |
| `menuLabel` | `string` | igual a `label`, exceto Home, que não aparece como item (a marca leva à Home) |

Ordem: home, sobre, experiencia, projetos, habilidades, formacao, contato. Paginação:
`` `${pad2(number)} / 07 ${label}` ``.

### SiteInfo

| Campo | Tipo | Regra |
|---|---|---|
| `ownerName` | `string` | "Willame Silva" (marca) |
| `resumeUrl` | `string` (URL https) | currículo no Drive |
| `certificatesUrl` | `string` (URL https) | pasta de certificados no Drive |
| `sourceRepoUrl` | `string \| null` | **`null` até o autor informar o repositório** (FR-033); `null` oculta o link |
| `footer` | `string` | "© 2026 Willame Silva Oliveira Filho · Tijolo por tijolo. 🧱" |

### HomeContent

`tagline`, `title`, `subtitle`, `primaryCta: { label: 'Ver projetos', target: 'projetos' }`,
`secondaryCta: { label: 'Baixar currículo' }` (destino = `SiteInfo.resumeUrl`).

### AboutContent

`title: 'Sobre mim'`, `paragraphs: [string, string]`,
`photo: { src, alt, width, height }` — `alt` obrigatório, texto de `conteudo.md` ("Textos
alternativos das imagens").

### Experience

| Campo | Tipo | Regra |
|---|---|---|
| `period` | `string` | exatamente como em `conteudo.md` (ex.: "jan. 2026 — atual") |
| `role` | `string` | cargo |
| `company` | `string` | ex.: "Porto do Itaqui · Residente Portuário em Inovação" (sem o ponto final do Markdown) |
| `description` | `string` | |
| `tags` | `string[]` | 1 a 6 itens |

Lista com 6 itens, na ordem do arquivo.

### Project

| Campo | Tipo | Regra |
|---|---|---|
| `id` | `string` (slug) | único |
| `origin` | `string` | ex.: "Porto do Itaqui · 2026", "Projeto pessoal" |
| `title` | `string` | |
| `description` | `string` | |
| `tags` | `string[]` | 1 a 6 |
| `media` | `{ kind: 'image'; src; alt } \| { kind: 'label'; text }` | `alt` vem de "Textos alternativos das imagens" em `conteudo.md`; projetos 1–2: label "Projeto interno · Porto do Itaqui"; Tutela F.C: label "Tutela F.C"; demais: imagem |
| `links` | `{ site?: string; code?: string }` | **só preenchido se o destino é público e funciona** (Princípio III). Tutela F.C → `site`; UAIfood → `code`; demais → `{}` |

Textos dos botões: `site` → "Ver site"; `code` → "Código no GitHub". Lista com 6 itens.

### SkillGroup

`name: string` (Front-end, Back-end, Dados, IA aplicada, DevOps, Arquitetura),
`skills: string[]`. Mais `howIWork: { title: 'Como trabalho'; text: string }`.

### Education

`course`, `institution`, `period` (ex.: "nov. 2026 — nov. 2027 · em andamento").
`certificates: string[]` (5 itens), `certificatesCta: 'Para ver todos os certificados, basta clicar aqui ↑'`.

### ContactChannel

| Campo | Tipo | Regra |
|---|---|---|
| `kind` | `'email' \| 'whatsapp' \| 'linkedin' \| 'github'` | |
| `label` | `string` | "E-mail", "WhatsApp", "LinkedIn", "GitHub" |
| `display` | `string` | valor exibido (Figma): `willamesilvaop@gmail.com`, `(98) 98222-1376`, `linkedin.com/in/willamesilvadev`, `github.com/WillameSilva31` |
| `href` | `string` | `mailto:willamesilvaop@gmail.com`, `https://wa.me/5598982221376`, `https://linkedin.com/in/willamesilvadev`, `https://github.com/WillameSilva31` |
| `newTab` | `boolean` | `false` só para e-mail |

Mais `ContactContent`: `title: 'Vamos conversar?'`, `intro: string`,
`form: { nameLabel, namePlaceholder, emailLabel, emailPlaceholder, messageLabel,
messagePlaceholder, submitLabel }`.

## Entidades de estado (não persistidas)

### ContactMessage (envio do formulário)

| Campo | Regra de validação |
|---|---|
| `name` | obrigatório; após `trim`, 1 a 100 caracteres |
| `email` | obrigatório; após `trim`, formato `algo@dominio.tld` (sem espaços, um `@`, domínio com ponto); até 254 caracteres |
| `message` | obrigatório; após `trim`, 1 a 5000 caracteres; emoji e acentos preservados |

Os três campos usam `maxLength` com o limite de cada um (100, 254, 5000), então não é
possível digitar além dele.
| `company` (honeypot) | campo oculto; deve ficar vazio |

Não é armazenada pelo site: é enviada ao EmailJS e descartada (ver
[contracts/contact-email.md](./contracts/contact-email.md)).

### FormStatus (máquina de estados)

```text
idle ──enviar (válido)──▶ sending ──ok──▶ success ──digitar──▶ idle
  ▲                          │
  │                          └──falha──▶ error ──enviar (válido)──▶ sending
  └── enviar (inválido): permanece idle, mostra erros por campo
```

- `sending`: botão desabilitado com texto de envio; novos envios ignorados.
- `success`: campos limpos; mensagem de sucesso (`role="status"`).
- `error`: campos preservados; mensagem de erro com alternativa de contato (`role="alert"`).
- Honeypot preenchido: vai direto para `success` sem chamar o EmailJS.

### NavigationState

| Campo | Regra |
|---|---|
| `mode` | `'desktop'` (≥ 1024px) ou `'mobile'` |
| `currentIndex` | 0–6; no computador vem do hash (desconhecido/ausente → 0) |
| `direction` | `-1 \| 1` (sentido do deslizamento) |

Transições no computador: `goTo(i)` com `0 ≤ i ≤ 6` → `pushState('#' + id)`;
`popstate`/`hashchange` → `currentIndex` do hash; `goTo` fora do intervalo é ignorado.

### CarouselState

`page: 0 | 1` (cards 1–3 ou 4–6). `prev` desabilitado em 0; `next` desabilitado em 1.
Contador: `"1–3 de 6"` ou `"4–6 de 6"` (travessão "–"). Só existe no modo computador.

### IntroState

`'idle' | 'playing' | 'done'`. Regra de exibição em
[contracts/intro.md](./contracts/intro.md). Nada é persistido: a regra vale a cada carregamento da página.
