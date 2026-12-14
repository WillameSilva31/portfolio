# Contrato: animação de entrada do samurai

Atende FR-060 a FR-066 e a US5. Referência de coreografia e tempos:
`referencias/intro/samurai-intro.js` (palco 1440×900).

## Regra de exibição (`shouldPlayIntro`, função pura)

```ts
type IntroInput = {
  isDesktop: boolean;          // largura ≥ 1024px
  hash: string;                // location.hash
  prefersReducedMotion: boolean;
  alreadySeen: boolean;        // localStorage.samuraiIntroVista === '1' (erro de acesso → false)
  forceReplay: boolean;        // URL contém ?intro
};
function shouldPlayIntro(i: IntroInput): boolean;
```

Toca somente quando **todas** as condições valem:

1. `isDesktop`;
2. `hash` vazio ou `#home`;
3. `!prefersReducedMotion`;
4. `!alreadySeen || forceReplay`.

| Caso | Toca? |
|---|---|
| 1ª visita, computador, sem hash | sim |
| 2ª visita | não |
| 2ª visita com `?intro` | sim |
| Movimento reduzido (mesmo com `?intro`) | não |
| Celular (qualquer visita) | não, e não marca como vista |
| 1ª visita por `#projetos` | não, e não marca como vista |

A chave `samuraiIntroVista` é gravada **quando a animação começa**. `?t=<segundos>`
(congelar quadro) só existe em desenvolvimento (`import.meta.env.DEV`).

## API da animação (`src/intro/playSamuraiIntro.ts`)

```ts
type IntroOptions = {
  getTarget: () => { x: number; y: number; width: number; height: number }; // caixa final do samurai, em px da janela (lida a cada quadro, para acompanhar o redimensionamento)
  onTextReveal: () => void;   // chamado no pouso (~4,5 s): textos da Home começam a surgir
  onDone: () => void;         // chamado ao fim: sobreposto removido, samurai "respirando" assume
};
function playSamuraiIntro(opts: IntroOptions): () => void; // devolve função de limpeza
```

## Sequência (tempos da referência)

| t (s) | Evento |
|---|---|
| 0 | tela preta `#0a0a0a` (aplicada já no primeiro quadro pelo `index.html`) |
| 0,6–1,0 | feixe branco atravessa a diagonal **uma vez**; some até 1,45 |
| 1,1–2,1 | metades pretas se abrem ao longo do corte |
| ~2,1–2,3 | samurai com a espada erguida (`p1`) |
| 2,3–3,1 | pose do corte (`p2`, a mais longa) |
| 3,1–3,95 | mortal em arco até o canto, diminuindo de tamanho (`p3`) |
| 3,95–4,5 | aterrissagem e levantar (`p4`, `p5`) → pose final (`p6`) |
| ~4,5–5,5 | textos da Home surgem em sequência (linha de apoio → título → subtítulo → botões, ~150 ms entre eles) |
| fim | sobreposto removido; `BreathingSamurai` continua no mesmo lugar |

## Proibições (verificadas no quickstart)

- Nenhum quadro branco ou piscada; o elemento `flash` da referência é removido.
- Sprites `p1claro`/`p2claro` não são copiados para `src/assets`.
- O feixe não reaparece.

## Acessibilidade e desempenho

- Sobreposto com `aria-hidden="true"` e `pointer-events: none`; conteúdo da Home no DOM desde
  o início (só `opacity`), navegável por Tab e leitor de tela durante a animação.
- Sprites pré-carregados apenas quando `shouldPlayIntro` é verdadeiro.
- Redimensionar durante a animação recalcula a posição final; a animação não é iniciada nem
  interrompida pelo redimensionamento (spec › Casos-limite).

## Samurai parado ("respirando")

- Computador: caixa 316×264 a ~92px da borda direita e ~129px da base da Home (proporcional à
  janela, ver `design.md`); animação CSS de escala 1 → 1,02 em ~4 s, infinita,
  `transform-origin: bottom center`; desligada com movimento reduzido.
- Celular: estático, ~140px de largura, no canto inferior direito da seção Home, sem sobrepor
  textos nem botões.
- Decorativo: `alt=""`.
