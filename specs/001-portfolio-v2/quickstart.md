# Quickstart: rodar e validar o Portfólio v2

Guia de validação. Detalhes de comportamento estão nos contratos
([navigation](./contracts/navigation.md), [contact-email](./contracts/contact-email.md),
[intro](./contracts/intro.md)) e no [data-model](./data-model.md).

## Pré-requisitos

- Node.js 22 LTS e npm.
- Arquivo `.env` na raiz com `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` e
  `VITE_EMAILJS_PUBLIC_KEY` (modelo: `.env.example`).
- No painel do EmailJS: template com destinatário `willamesilvaop@gmail.com`,
  **Reply-To = `{{email}}`** e domínios permitidos incluindo `localhost` e o domínio da Netlify.

## Comandos

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # Vitest (uma vez)
npm run lint
npm run build      # gera dist/
npm run preview    # serve dist/ em http://localhost:4173 (use para Lighthouse)
```

Antes do primeiro commit: `git check-ignore .env` deve imprimir `.env`, e
`git status` não pode listar o `.env`.

## Ferramentas de verificação manual

- **Larguras**: DevTools → modo responsivo, testar 360, 390, 768, 1023, 1024, 1280, 1440,
  1680 e 1920px. Em cada uma, no console:
  `document.documentElement.scrollWidth <= innerWidth` → deve ser `true`.
- **Movimento reduzido**: DevTools → Rendering → "Emulate CSS prefers-reduced-motion: reduce".
- **Primeira visita**: DevTools → Application → Local Storage → apagar `samuraiIntroVista`
  (ou abrir com `?intro`).
- **Acessibilidade**: Lighthouse (modo celular e computador) sobre `npm run preview`.

---

## US1 (P1) — Navegar pelas sete telas

**Automático**: `npm test -- navigation content` — fidelidade dos textos a `conteudo.md`,
troca de tela pelo menu/paginação/setas, hash e `popstate`, setas ignoradas em campos,
paginação desabilitada nas pontas, menu recolhível no celular.

**Manual (computador, 1440×900)**:
1. Clicar em "Projetos" → as telas deslizam; "Projetos" destacado; paginação "04 / 07
   Projetos"; endereço termina em `#projetos`.
2. "próxima" → Habilidades vindo da direita; "anterior" → volta.
3. Clicar no fundo da página e usar ← / → → troca de tela. Na Home, ← não faz nada e
   "anterior" está desabilitada; em Contato, o mesmo com →.
4. "Voltar" do navegador → tela anterior; "Avançar" → volta.
5. Abrir `http://localhost:5173/#contato` em nova aba → abre direto em Contato.
6. Janela 1366×600, tela Experiência → só ela rola na vertical; menu e paginação fixos.
7. Apenas Tab: percorrer menu, paginação, botões e links da tela; o foco é sempre visível e
   não entra em telas ocultas.

**Manual (celular, 390×844)**:
8. Seções empilhadas, sem paginação; arrastar para o lado não faz nada.
9. Menu → "Habilidades" → menu fecha e a página rola até Habilidades; o item fica destacado.
10. `Esc` fecha o menu e o foco volta ao botão.

**Larguras**: checagem de overflow nas 9 larguras (SC-003).

## US2 (P1) — Links, currículo e certificados

**Automático**: `npm test -- links` — `href`, `target="_blank"` e `rel="noopener noreferrer"`
de cada link; só Tutela F.C e UAIfood com botão de projeto; "Código deste portfólio" ausente
enquanto `sourceRepoUrl` for `null`.

**Manual** (clicar em cada um e conferir):

| Onde | Link | Esperado |
|---|---|---|
| Home | Ver projetos | tela Projetos (celular: rola até a seção) |
| Home | Baixar currículo | currículo no Drive em nova aba |
| Formação | Para ver todos os certificados… | pasta do Drive em nova aba |
| Contato | E-mail | app de e-mail com `willamesilvaop@gmail.com` |
| Contato | WhatsApp | conversa com +55 98 98222-1376 em nova aba |
| Contato | LinkedIn / GitHub | perfis em nova aba |
| Projetos | Ver site (Tutela F.C) | https://tutelafc.com.br em nova aba |
| Projetos | Código no GitHub (UAIfood) | repositório `cardapio` em nova aba |
| Contato (rodapé) | Código deste portfólio | só aparece depois que o autor informar o repositório |

## US3 (P1) — Carrossel de projetos

**Automático**: `npm test -- carousel` — contador "1–3 de 6"/"4–6 de 6", setas desabilitadas
nas pontas, cartões fora da vista inertes, celular sem setas nem contador.

**Manual**:
1. 1440px: cards 1–3, "anterior" apagada; "próxima" desliza suavemente para 4–6.
2. Conferir que título, descrição, tags e link começam na mesma altura nos três cards (régua
   do DevTools ou captura de tela).
3. Projetos internos e Tutela F.C com rótulo sobre fundo escuro; os demais com imagem.
4. 390px: seis cards em coluna, sem setas nem contador.

## US4 (P2) — Formulário de contato

**Automático**: `npm test -- contact-form` (EmailJS simulado) — obrigatórios, e-mail inválido,
estado "enviando", bloqueio de duplo envio, sucesso limpa os campos, erro mantém os campos,
honeypot, ausência de `window.alert`.

**Manual — envio real (obrigatório antes de concluir)**:
1. Em `npm run preview`, enviar: Nome "Teste quickstart", seu e-mail, mensagem com acento e
   emoji ("Olá, teste ✅").
2. Ver "Enviando…" e depois a mensagem de sucesso; campos limpos.
3. Confirmar o e-mail em `willamesilvaop@gmail.com` em até 5 minutos, com os três campos, e
   que "Responder" endereça o e-mail digitado.
4. DevTools → Network → Offline; enviar de novo → mensagem de erro, campos mantidos.
5. Repetir o passo 1 no site publicado na Netlify.

## US5 (P3) — Animação de entrada

**Automático**: `npm test -- intro` — tabela de casos de `shouldPlayIntro`.

**Manual (computador, 1440×900, Local Storage limpo)**:
1. Recarregar: tela preta desde o primeiro quadro → feixe branco uma vez → samurai com a
   espada erguida → pose do corte (mais longa) → mortal diminuindo → pouso no canto inferior
   direito → textos surgem em sequência. Tempo total ≤ 6 s.
2. Gravar a tela (ou DevTools → Performance com capturas) e conferir quadro a quadro: nenhum
   quadro branco, samurai sempre escuro, feixe só uma vez.
3. Durante a animação, apertar Tab e clicar no menu → funciona.
4. Após o fim, o samurai "respira" continuamente.
5. Recarregar → Home direto, samurai parado no canto. Com `?intro` → a animação toca de novo.
6. Com movimento reduzido emulado (e `?intro`) → sem animação e sem respiração.
7. Celular (390px), Local Storage limpo → sem animação; samurai pequeno e parado no canto
   da Home, sem cobrir nada.
8. Local Storage limpo, abrir `/#projetos` → sem animação; voltar à Home e recarregar → a
   animação ainda toca (a visita anterior não contou).

## Qualidade final (antes do deploy)

- `npm test`, `npm run lint` e `npm run build` sem erros.
- Lighthouse em `npm run preview`: Accessibility 100 e Performance ≥ 90 (celular e
  computador); sem erros de contraste nem de texto alternativo (SC-008).
- Conteúdo da Home acionável em ≤ 2 s com throttling "Fast 4G" (SC-006).

## Deploy na Netlify

1. Conectar o repositório (quando o autor informar qual é) ou fazer deploy manual de `dist/`.
2. Site configuration → Environment variables: cadastrar as três `VITE_EMAILJS_*` **antes**
   do primeiro build.
3. Build command `npm run build`, publish `dist` (já em `netlify.toml`).
4. No EmailJS, adicionar o domínio `*.netlify.app` (ou o domínio final) aos permitidos.
5. Repetir US2 (links) e US4 passo 5 (envio real) no endereço publicado.
