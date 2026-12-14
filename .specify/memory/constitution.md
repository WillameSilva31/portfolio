<!--
Sync Impact Report
- Version change: (template, sem versão) → 1.0.0
- Princípios definidos (primeira ratificação):
  I. Spec Antes de Código
  II. Fidelidade ao Design e ao Conteúdo
  III. Só Mostrar Link que Funciona
  IV. Simplicidade
  V. Responsividade
  VI. Acessibilidade
  VII. Desempenho
  VIII. Segurança e Privacidade
  IX. Verificabilidade
  X. Código Legível
- Seções adicionadas: Restrições Técnicas e de Conteúdo; Fluxo de Desenvolvimento e Portões de
  Qualidade; Governança
- Seções removidas: nenhuma
- Templates: nenhum template foi alterado (lidos em tempo de execução pelos comandos Spec Kit)
- TODOs adiados: nenhum
-->

# Constituição do Portfólio Pessoal

## Core Principles

### I. Spec Antes de Código

- Nenhuma funcionalidade, tela, texto ou comportamento é implementado sem estar descrito na spec.
- Quando algo precisar mudar, a spec MUST ser atualizada primeiro; só depois o código.
- Código que não corresponde a nenhum requisito da spec MUST ser removido ou levado à spec.

**Justificativa**: a spec é o contrato do projeto; manter spec e código alinhados evita escopo
oculto e retrabalho.

### II. Fidelidade ao Design e ao Conteúdo

- As telas v2 no Figma são a fonte da verdade para layout, hierarquia visual e componentes.
- O arquivo `referencias/conteudo.md` é a fonte da verdade para todos os textos.
- É proibido inventar textos, datas, projetos, cargos, números ou links. Se uma informação
  faltar, ela MUST ser marcada como pendente na spec e confirmada pelo autor, nunca preenchida
  por suposição.
- Divergências entre Figma e `conteudo.md` MUST ser registradas e resolvidas antes da
  implementação.

**Justificativa**: o portfólio representa uma pessoa real; conteúdo inventado compromete a
credibilidade.

### III. Só Mostrar Link que Funciona

- Um projeto sem site publicado MUST NOT exibir o botão de site.
- Um projeto sem repositório público MUST NOT exibir o botão de repositório.
- Todo link exibido MUST abrir um destino válido e acessível publicamente no momento da entrega.
- Botões e links sem destino (`#`, vazios, "em breve") são proibidos.

**Justificativa**: um link quebrado transmite descuido e prejudica a avaliação do visitante.

### IV. Simplicidade

- O site é estático: sem backend próprio e sem banco de dados.
- Serviços de terceiros (por exemplo, envio do formulário) são permitidos apenas se configuráveis
  por variáveis de ambiente e justificados na spec ou no plano.
- Cada nova dependência MUST ter justificativa escrita no plano (o que resolve e por que não
  basta a plataforma nativa).

**Justificativa**: menos peças significam menos falhas, hospedagem barata e manutenção fácil.

### V. Responsividade

- O site MUST funcionar de 360px a 1920px de largura, sem barra de rolagem horizontal em nenhuma
  largura desse intervalo.
- No computador, as telas trocam na horizontal, acionadas pela navegação.
- No celular, a página é uma só e a rolagem é apenas vertical.
- O ponto de troca entre os dois modos MUST ser definido no plano e coberto por teste.

**Justificativa**: recrutadores acessam tanto pelo computador quanto pelo celular; a experiência
precisa ser íntegra em ambos.

### VI. Acessibilidade

- Toda interação MUST ser possível apenas com teclado, em ordem lógica.
- O foco MUST ser sempre visível.
- Toda imagem informativa MUST ter texto alternativo; imagens decorativas usam `alt=""`.
- Contraste de texto MUST atender WCAG 2.1 nível AA (4,5:1 para texto normal, 3:1 para texto
  grande e componentes de interface).
- Com `prefers-reduced-motion: reduce`, animações e transições não essenciais MUST ser
  desativadas ou reduzidas a trocas instantâneas.

**Justificativa**: o portfólio deve ser utilizável por qualquer pessoa, e acessibilidade também
demonstra competência técnica.

### VII. Desempenho

- Imagens MUST ser otimizadas (formato moderno, dimensões adequadas ao uso e carregamento
  preguiçoso fora da primeira dobra).
- A animação de entrada MUST NOT bloquear o acesso ao conteúdo: o conteúdo é navegável e lido
  por leitores de tela imediatamente, e a animação pode ser pulada ou não ocorre com movimento
  reduzido.

**Justificativa**: a primeira impressão depende de carregamento rápido; ninguém espera uma
animação para ver o conteúdo.

### VIII. Segurança e Privacidade

- Nenhuma chave, token ou segredo pode ser versionado no repositório.
- Configurações MUST vir de variáveis de ambiente, documentadas em um `.env.example` sem valores
  reais.
- `.env` e equivalentes MUST estar no `.gitignore`.
- Dados pessoais exibidos limitam-se aos presentes em `referencias/conteudo.md`.

**Justificativa**: um segredo publicado é comprometido para sempre; o repositório de portfólio é
público por natureza.

### IX. Verificabilidade

- Cada requisito da spec MUST ter um critério de aceite testável (observável e objetivo).
- Antes de concluir qualquer tarefa, todos os botões, links e o formulário afetados MUST ser
  testados, e o resultado registrado.
- Uma tarefa só é considerada concluída quando seus critérios de aceite passam.

**Justificativa**: "funciona na minha máquina" não é evidência; critérios testáveis tornam a
entrega objetiva.

### X. Código Legível

- Componentes MUST ser pequenos e com uma única responsabilidade.
- O conteúdo (textos, projetos, links) MUST ficar separado da apresentação, em arquivos de dados,
  e não espalhado pelos componentes.
- Commits MUST ser pequenos, um por tarefa, com mensagem descritiva.

**Justificativa**: código legível facilita atualizar o portfólio no futuro e serve de amostra da
qualidade do trabalho do autor.

## Restrições Técnicas e de Conteúdo

- Hospedagem: qualquer serviço de site estático; o build MUST gerar apenas arquivos estáticos.
- Fontes da verdade, em ordem: (1) `referencias/conteudo.md` para textos; (2) telas v2 no Figma
  para design; (3) materiais em `referencias/` (por exemplo, `foto.jpg`, `telas/`, `intro/`) para
  recursos visuais.
- Faixa de suporte de largura: 360px a 1920px.
- Acessibilidade alvo: WCAG 2.1 AA.
- Toda dependência adicionada MUST constar no plano com justificativa (Princípio IV).

## Fluxo de Desenvolvimento e Portões de Qualidade

1. **Spec** (`/speckit-specify`, `/speckit-clarify`): requisitos com critérios de aceite; nenhum
   conteúdo inventado.
2. **Plano** (`/speckit-plan`): o "Constitution Check" MUST verificar os dez princípios e
   justificar qualquer dependência ou exceção.
3. **Tarefas** (`/speckit-tasks`): tarefas pequenas, cada uma ligada a requisitos da spec.
4. **Implementação** (`/speckit-implement`): um commit por tarefa.
5. **Portão de conclusão** — uma tarefa ou entrega só é concluída quando:
   - os critérios de aceite relacionados passam;
   - botões, links e formulário afetados foram testados;
   - não há rolagem horizontal entre 360px e 1920px;
   - navegação por teclado, foco visível e `prefers-reduced-motion` foram verificados;
   - nenhum segredo foi adicionado ao repositório.

## Governance

- Esta constituição prevalece sobre quaisquer outras práticas do projeto.
- Emendas MUST ser feitas editando este arquivo (via `/speckit-constitution`), com Sync Impact
  Report, e só então refletidas em specs e planos.
- Versionamento semântico:
  - MAJOR: remoção ou redefinição incompatível de princípios ou da governança;
  - MINOR: novo princípio ou seção, ou ampliação material de orientação;
  - PATCH: esclarecimentos, redação e correções sem mudança de significado.
- Conformidade: todo plano MUST passar pelo Constitution Check; toda revisão de tarefa MUST
  verificar os portões de qualidade acima. Violações exigem justificativa registrada no plano
  (tabela de complexidade) ou correção antes da conclusão.

**Version**: 1.0.0 | **Ratified**: 2026-12-14 | **Last Amended**: 2026-12-14
