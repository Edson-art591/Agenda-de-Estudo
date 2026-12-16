# Agenda de Estudos

**Aluno:** Edson Matheus Pereira de Assis Silva
**Curso:** Tecnologia em Sistemas para Internet – IFPI Campus São Raimundo Nonato (2º módulo)
**Disciplina:** Desenvolvimento Front-End II – Prof. Me. Igor Bezerra Reis
**Trabalho:** Trabalho Complementar – Prova Final (15/12/2026)

## Como abrir
Baixe ou clone o repositório e abra o arquivo `index.html` no navegador. É preciso internet apenas para carregar o Bootstrap 5.3 (CDN).

## O que funciona
- **R1:** formulário com Disciplina, Atividade, Data de entrega (`type="date"`) e Prioridade (select com Alta, Média e Baixa), cada campo com seu `label`.
- **R2:** validação ao enviar: nenhum campo vazio e Disciplina/Atividade com pelo menos 3 caracteres. A mensagem aparece em um `<small>` abaixo do campo e o que foi digitado continua no formulário.
- **R3:** cadastro válido adiciona a atividade ao array com id incremental (1, 2, 3...) que nunca é reutilizado, limpa o formulário e mostra um alert do Bootstrap.
- **R4:** o array começa com 3 atividades de exemplo; cada uma aparece em um card criado com `createElement`, mostrando disciplina, atividade, data e prioridade.
- **R5:** botão Concluir (o card fica com borda verde e texto riscado) e botão Excluir, que abre um modal do Bootstrap pedindo confirmação.
- **R6:** busca por texto (evento `input`) combinada com filtro por prioridade (evento `change`); sem resultados, aparece "Nenhuma atividade encontrada.".
- **R7:** contadores de Total, Pendentes e Concluídas sempre atualizados.
- **R8:** navbar, container e grid, form-control/form-select, botões, cards, alert e modal do Bootstrap; sem rolagem horizontal em 375 px; nome no rodapé.

## O que não funcionou
Nenhum problema conhecido. Conforme o enunciado, os dados não são salvos: ao atualizar a página, tudo volta ao início.
