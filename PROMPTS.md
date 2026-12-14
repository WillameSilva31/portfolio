# Prompts da demonstração de SDD: portfólio v2

## Apoio visual
- Design no Figma: https://www.figma.com/design/XgcV7iYxH5Woe0OzNp2Z5T/
- Protótipo (começa na animação de entrada): https://www.figma.com/proto/XgcV7iYxH5Woe0OzNp2Z5T?node-id=25-529&starting-point-node-id=25%3A529&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1

## Antes de começar
1. Nesta pasta: `specify init --here --integration claude`
2. Abra o Claude Code com `claude --chrome`, com a extensão do Claude conectada no Chrome e o Figma logado na conta que edita o arquivo.
3. Confira se `referencias/conteudo.md` e `referencias/intro/` estão na pasta.
4. Os comandos aparecem como `/speckit.nome` ou `/speckit-nome`, conforme a versão do Spec Kit.

---

## 1. Constituição

```
/speckit.constitution Crie a constituição do meu portfólio pessoal com estes princípios:

1. Spec antes de código: nada é implementado sem estar na spec. Se algo mudar, atualize a spec primeiro.
2. Fidelidade ao design: as telas v2 no Figma e os textos em referencias/conteudo.md são a fonte da verdade. Não inventar textos, datas, projetos nem links.
3. Só mostrar link que funciona: projeto sem site ou sem repositório público não exibe o botão correspondente.
4. Simplicidade: site estático, sem backend próprio e sem banco de dados. Cada dependência nova precisa de justificativa.
5. Responsivo: funciona de 360px a 1920px, sem barra de rolagem horizontal. No computador, as telas trocam na horizontal pela navegação; no celular, a página é uma só e a rolagem é apenas vertical.
6. Acessibilidade: navegação por teclado, foco visível, textos alternativos, contraste adequado e respeito a prefers-reduced-motion.
7. Desempenho: imagens otimizadas; a animação de entrada não pode atrasar o acesso ao conteúdo.
8. Segurança e privacidade: nenhuma chave ou segredo no repositório; configurações em variáveis de ambiente, com um .env.example.
9. Verificável: cada requisito tem um critério de aceite testável; botões, links e formulário são testados antes de concluir.
10. Código legível: componentes pequenos, conteúdo separado da apresentação, commits pequenos por tarefa.

Escreva em português.
```

---

## 2. Spec (o quê e por quê, sem tecnologia)

```
/speckit.specify Quero a nova versão do meu portfólio, para recrutadores e clientes conhecerem meu trabalho e entrarem em contato. Os textos completos estão em referencias/conteudo.md e o layout são as telas v2 deste arquivo do Figma: https://www.figma.com/design/XgcV7iYxH5Woe0OzNp2Z5T/

Estrutura: sete telas (Home, Sobre, Experiência, Projetos, Habilidades, Formação e Contato), com menu no topo que destaca a tela atual e paginação embaixo com anterior, próxima e posição (ex.: "04 / 07 Projetos"). No celular, o menu vira um menu recolhível.

No computador, a paginação é horizontal: as telas ficam lado a lado e deslizam para a esquerda ou para a direita, pelo menu, pela paginação ou pelas setas do teclado. Se o conteúdo de uma tela não couber na altura, só aquela tela rola na vertical.

No celular não há nada na horizontal: as sete seções ficam uma abaixo da outra, a rolagem é apenas vertical, não há paginação embaixo nem gesto de arrastar para o lado, e os itens do menu recolhível rolam a página até a seção.

Animação de entrada (apenas na primeira visita):
- a tela começa preta;
- um feixe branco corta a tela uma única vez;
- aparece um samurai, sempre em preto (nunca claro sobre fundo preto), primeiro com a espada erguida e depois na pose do corte, que dura mais;
- ele dá um mortal, diminui para dar profundidade e pousa no canto inferior direito, espelhando o botão "Ver projetos";
- os textos surgem aos poucos depois do samurai;
- o samurai fica "respirando" no canto para sempre;
- sem piscadas, sem fundo branco no início e sem o feixe reaparecer;
- quem já visitou, ou pediu menos movimento no sistema, vai direto para a Home.

Botões e links:
- "Ver projetos" leva à tela Projetos.
- "Baixar currículo" abre o currículo em nova aba.
- Os certificados abrem em nova aba a minha pasta no Drive, a mesma do portfólio atual:
  https://drive.google.com/drive/folders/1uCLxlQ3Y3JfNJSDtWRPXsOw4WggxJZGs?usp=drive_link
- O rodapé da tela Contato tem o link "Código deste portfólio": https://github.com/WillameSilva31/portfolio
- LinkedIn, GitHub, e-mail e WhatsApp são clicáveis.

Projetos: seis cartões. No computador, três por vez: as setas deslizam os cartões para o lado com suavidade, o contador mostra "1–3 de 6", a seta sem destino fica desabilitada, e título, descrição, tags e link começam na mesma altura em todos os cartões. No celular, os seis ficam um abaixo do outro, sem setas nem contador.

Formulário de contato: Nome, E-mail e Mensagem, todos obrigatórios. Ao enviar, a mensagem precisa chegar de verdade no meu e-mail. Mostrar os estados de enviando, sucesso e erro dentro da página (sem alert). Impedir envio duplicado e e-mail inválido. Em caso de erro, manter o que foi digitado.

Fora do escopo: painel administrativo, login, blog e vários idiomas.

Escreva as histórias de usuário com prioridade (P1 = conteúdo, navegação e links; P2 = formulário; P3 = animação de entrada) e critérios de aceite testáveis.
```

Depois, rode `/speckit.clarify`. É um bom momento para mostrar ao público a IA perguntando em vez de supor.

---

## 3. Plano (o como)

```
/speckit.plan Use:
- Para o layout, use o Claude in Chrome: abra o arquivo do Figma, leia as telas v2 (medidas, cores, fontes e espaçamentos) e salve um resumo em referencias/design.md, para não depender do navegador nas próximas etapas. Somente leitura: não altere nada no Figma.
- Vite + React + TypeScript + Tailwind CSS
- Fontes Shojumaru e Arimo; cores #333333, #fffdd0 e #d31717
- Conteúdo em arquivos de dados tipados, separados dos componentes
- Formulário com EmailJS (@emailjs/browser), sem backend. IDs em VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID e VITE_EMAILJS_PUBLIC_KEY, com .env fora do git e um .env.example. O template já existe e espera os campos name, email e message. Crie você mesmo o .env com VITE_EMAILJS_SERVICE_ID=<valor removido>, VITE_EMAILJS_TEMPLATE_ID=<valor removido> e VITE_EMAILJS_PUBLIC_KEY=<valor removido>. Coloque o .env no .gitignore antes do primeiro commit e deixe o .env.example sem os valores.
- Animação de entrada: adapte referencias/intro/samurai-intro.js e os sprites, em vez de recriar do zero. A primeira visita é controlada por localStorage; ?intro força a repetição (útil na demonstração).
- Testes com Vitest e Testing Library (EmailJS simulado nos testes) e um teste manual de envio real no final
- Deploy na Netlify, com as variáveis de ambiente configuradas lá

Inclua no plano a estrutura de pastas, as decisões técnicas com justificativa e um quickstart com os passos para validar cada história de usuário.
```

---

## 4. Tasks

```
/speckit.tasks Gere tarefas pequenas, cada uma verificável em poucos minutos, agrupadas por história de usuário e em ordem de prioridade:
1. base do projeto (configuração, cores, fontes, dados);
2. P1: menu, paginação, sete telas, carrossel e links;
3. P2: formulário com envio real e seus estados;
4. P3: animação de entrada;
5. acabamento: responsividade, acessibilidade, desempenho, testes e deploy.
Ao fim de cada grupo o site precisa estar funcionando e demonstrável. Marque com [P] as tarefas que podem ser feitas em paralelo.
```

Depois, rode `/speckit.analyze`, que confere se constituição, spec, plano e tarefas batem entre si.

---

## 5. Implementação (ao vivo)

```
/speckit.implement Implemente somente a base e a história P1. Ao terminar, rode os testes, diga como ver o resultado e espere minha validação antes de seguir.
```

---

## Checklist antes do workshop
- [ ] Enviar o código para o repositório `portfolio` no GitHub (hoje está vazio).
- [ ] Conferir se o agente criou o `.env` e cadastrar os mesmos três valores na Netlify.
- [ ] No EmailJS, se o plano permitir, restringir o envio ao domínio do site.
- [ ] Conferir se o currículo no Drive é a versão mais recente.
- [ ] Testar a pasta de certificados em uma aba anônima.
- [ ] Ensaiar uma vez e guardar uma branch pronta, como plano B caso a geração demore ao vivo.
