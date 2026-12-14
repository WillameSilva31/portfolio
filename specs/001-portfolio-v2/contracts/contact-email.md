# Contrato: envio do formulário de contato (EmailJS)

Atende FR-050 a FR-056 e a US4.

## Configuração

| Variável | Onde | Exemplo em `.env.example` |
|---|---|---|
| `VITE_EMAILJS_SERVICE_ID` | `.env` local (fora do git) e painel da Netlify | vazio |
| `VITE_EMAILJS_TEMPLATE_ID` | idem | vazio |
| `VITE_EMAILJS_PUBLIC_KEY` | idem | vazio |

- As variáveis são embutidas no build pelo Vite. Na Netlify, precisam existir **antes** do
  build.
- A chave pública do EmailJS é visível no navegador por natureza. Proteções: domínios
  permitidos no painel do EmailJS (domínio da Netlify e `localhost`) e o limite de taxa do
  próprio EmailJS.
- Se alguma variável estiver vazia, `sendContactMessage` rejeita imediatamente
  (`reason: 'config'`) e o formulário mostra o estado de erro; a página não quebra.

## Interface do serviço (`src/services/sendContactMessage.ts`)

```ts
type ContactPayload = { name: string; email: string; message: string };
type SendResult = { ok: true } | { ok: false; reason: 'config' | 'network' | 'rejected' };
function sendContactMessage(payload: ContactPayload): Promise<SendResult>;
```

- Chama `emailjs.send(SERVICE_ID, TEMPLATE_ID, { name, email, message }, { publicKey })`.
- Valores enviados já com `trim`.
- Resposta com status 200 → `{ ok: true }`; erro de rede/timeout (15 s) → `network`; resposta
  ≠ 200 → `rejected`. Nunca lança exceção para o componente.

## Parâmetros do template (já existente no EmailJS)

| Parâmetro | Conteúdo |
|---|---|
| `name` | nome digitado |
| `email` | e-mail digitado |
| `message` | mensagem digitada |

**Pré-requisito no painel do EmailJS** (verificar no quickstart): destinatário
`willamesilvaop@gmail.com` e campo **Reply-To = `{{email}}`**, para responder direto ao
visitante (FR-051).

## Comportamento do formulário

| Situação | Resultado esperado |
|---|---|
| Campo vazio (após `trim`) | não envia; mensagem junto ao campo; `aria-invalid="true"`; foco vai para o primeiro campo inválido |
| E-mail inválido | não envia; mensagem de formato junto ao campo E-mail |
| Envio válido | estado `sending`: botão desabilitado, texto de envio, `aria-busy` |
| Segundo clique/Enter durante `sending` | ignorado (nenhuma segunda chamada ao serviço) |
| Sucesso | mensagem de sucesso em `role="status"`; campos limpos |
| Falha | mensagem de erro em `role="alert"`; campos mantidos; botão volta a ficar ativo |
| Honeypot preenchido | não chama o serviço; mostra sucesso |
| Alertas do navegador | nunca usados (`alert`, `confirm`) |

## Textos das mensagens

Aprovados em 14/12/2026 e registrados em `referencias/conteudo.md` ("Textos de interface"),
que é a fonte para o código:

| Chave | Texto proposto |
|---|---|
| `required` | "Preencha este campo." |
| `invalidEmail` | "Digite um e-mail válido, como seu@email.com." |
| `sending` | "Enviando…" |
| `success` | "Mensagem enviada! Respondo em até dois dias úteis." |
| `error` | "Não foi possível enviar agora. Tente de novo ou me escreva em willamesilvaop@gmail.com." |
