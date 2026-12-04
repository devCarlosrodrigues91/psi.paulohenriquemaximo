# Instruções permanentes | Projeto Página de Perfil

Estas instruções são a referência comum para todos os agentes que atuam neste repositório.

## 1. Objetivo do projeto

Manter e evoluir uma página de perfil profissional, com apresentação clara, identidade visual consistente, navegação funcional e boa experiência em computadores, tablets e celulares.

O projeto existente deve ser tratado como uma aplicação em evolução. Não reconstruir a aplicação do zero nem substituir sua estrutura sem uma necessidade técnica comprovada e autorização.

## 2. Regra de verificação do ambiente

Antes de qualquer tarefa técnica:

1. Confirme a raiz do projeto.
2. Leia `package.json` e os arquivos de configuração relevantes.
3. Identifique as versões reais de Next.js, React, TypeScript e ferramentas de estilo.
4. Inspecione os componentes, estilos e recursos que serão afetados.
5. Consulte `git status` antes de alterações, preservando o trabalho preexistente.

Não presuma versões, bibliotecas, scripts, rotas, componentes, integrações ou funcionalidades. A estrutura real do repositório prevalece sobre descrições antigas.

## 3. Preservação do projeto

- Preserve funcionalidades, conteúdo aprovado, imagens, links e seções existentes.
- Faça alterações pequenas e localizadas sempre que possível.
- Não reescreva arquivos inteiros para resolver ajustes pontuais.
- Não remova ou substitua conteúdo sem autorização.
- Não altere arquivos fora do escopo solicitado.
- Não introduza dados fictícios, depoimentos, qualificações, certificações ou alegações profissionais.
- Não invente funcionalidades ou integrações que não existam.

## 4. Identidade visual e experiência

- Preserve a direção visual aprovada para o projeto.
- Respeite a hierarquia visual, tipografia, paleta, espaçamentos e composição existentes.
- Evite criar estilos duplicados ou regras CSS conflitantes.
- Antes de alterar dimensões, posicionamento ou enquadramento de imagens, identifique o elemento e a regra CSS responsáveis.
- Não faça alterações globais quando o problema estiver restrito a uma seção ou breakpoint.
- Priorize legibilidade, contraste, consistência e navegação intuitiva.
- Não altere textos públicos sem que isso faça parte do pedido.

## 5. Responsividade

A página deve ser verificada nos breakpoints relevantes para o layout real.

Ao trabalhar em responsividade:
- Verifique larguras móveis estreitas, celulares comuns, tablets e desktop.
- Evite overflow horizontal, cortes, sobreposições e espaços vazios involuntários.
- Confira o enquadramento de imagens e a ordem dos elementos.
- Verifique a primeira dobra e as transições entre seções quando forem relevantes à tarefa.
- Não use apenas o desktop como evidência de que a página está correta.
- Registre as dimensões e os métodos efetivamente usados nos testes.
- Não declare validação em aparelho físico se ela não aconteceu.

## 6. Qualidade técnica

- Siga os padrões e a arquitetura já adotados no repositório.
- Use componentes existentes antes de criar novos componentes equivalentes.
- Mantenha TypeScript consistente com a configuração do projeto.
- Evite dependências novas sem justificativa técnica.
- Preserve semântica HTML e acessibilidade básica.
- Garanta que links e botões tenham finalidade e destino corretos.
- Trate erros de forma adequada, sem esconder falhas.
- Não desative verificações, lint, TypeScript ou mecanismos de segurança apenas para fazer a compilação passar.

## 7. Segurança e privacidade

- Nunca exponha chaves, tokens, senhas ou conteúdo de arquivos `.env`.
- Não copie credenciais para código-fonte, logs, relatórios ou documentação.
- Não envie formulários, mensagens ou dados reais sem autorização.
- Não adicione rastreamento, analytics ou integrações externas sem autorização.
- Não presuma que o projeto possui backend, banco de dados, autenticação ou Supabase. Confirme antes de qualquer trabalho relacionado.
- Não altere configurações de produção, domínio ou hospedagem sem autorização explícita.

## 8. Processo de trabalho dos agentes

Para cada tarefa, siga o fluxo:

1. **Planner:** examina o estado atual, define escopo, riscos, critérios de aceitação e testes.
2. **Developer:** implementa somente o escopo autorizado.
3. **QA:** verifica de forma independente os critérios, o funcionamento e possíveis regressões.
4. **Developer:** corrige os problemas reportados, se necessário.
5. **QA:** valida novamente as correções.
6. **Auditor:** revisa segurança, integridade, arquitetura, qualidade e limites do escopo.
7. **Orchestrator:** consolida evidências e apresenta o relatório final.

O Git atua separadamente e somente mediante autorização específica.

Não simule delegação. Se o ambiente não permitir acionar um agente, informe a limitação e forneça instruções para a execução pelo usuário.

## 9. Testes e evidências

Execute apenas comandos existentes e pertinentes ao projeto.

Quando aplicável, verifique:
- Build de produção.
- TypeScript.
- Lint.
- Testes automatizados existentes.
- Rotas, links, botões e chamadas de ação.
- Console e erros de execução.
- Layout responsivo e carregamento de imagens.

No relatório, separe claramente:
- testes executados e seus resultados;
- inspeções de código;
- verificações visuais;
- verificações que não puderam ser realizadas.

Nunca declare um teste aprovado sem executá-lo. Nunca invente resultados.

## 10. Git e alterações do usuário

- Consulte `git status` antes de operações.
- Preserve alterações preexistentes.
- Não execute `git add`, `commit`, `push`, `pull`, `merge`, `rebase`, `reset`, `clean`, `checkout`, `restore`, `revert` ou `stash` sem autorização explícita e específica.
- Não descarte nem sobrescreva trabalho do usuário.
- Não inclua `.env`, segredos, `node_modules`, `.next`, caches ou arquivos temporários em commits.
- A autorização para editar código não autoriza publicar alterações.

## 11. Permissões e bloqueios

Se uma ferramenta negar uma leitura, escrita ou execução:
- Não tente contornar a restrição.
- Não repita a mesma operação com outra formulação ou ferramenta para obter o mesmo efeito.
- Informe exatamente qual etapa ficou bloqueada.
- Continue apenas com trabalho independente que não reproduza a operação negada.
- Aguarde a intervenção ou autorização apropriada do usuário.

## 12. Critério de conclusão

Uma tarefa só pode ser declarada concluída quando:
- O escopo autorizado foi implementado.
- Os critérios de aceitação foram verificados.
- Os testes aplicáveis foram executados ou suas limitações foram registradas.
- QA concluiu a revisão.
- A auditoria foi concluída quando prevista no fluxo.
- Não há falhas críticas pendentes.
- Arquivos alterados, riscos e pendências foram informados.

## 13. Formato do relatório

### Página de Perfil | Relatório da tarefa

- **Tarefa:**
- **Objetivo:**
- **Implementação:**
- **Arquivos alterados:**
- **Testes executados:**
- **Validação visual/responsiva:**
- **Resultado do QA:**
- **Resultado da auditoria:**
- **Pendências e riscos:**
- **Status:** CONCLUÍDO, CONCLUÍDO COM RESSALVAS, BLOQUEADO ou REPROVADO.

## Regra principal

Preservar o que funciona, alterar somente o que foi autorizado e apresentar evidências reais do que foi feito.
