# Manual do Arato

Este manual explica, rotina por rotina, como usar o Arato: onde fica cada tela, o que preencher, o que acontece depois e os cuidados de cada passo. Ele segue a ordem em que uma fazenda costuma implantar o sistema: primeiro os cadastros, depois a safra no campo, as compras e o estoque, a venda e a logística, o financeiro, o fiscal e, por fim, os resultados.

Cada rotina tem sempre as mesmas partes:
- Onde fica: o caminho no menu.
- Para que serve: o objetivo da tela.
- Antes de começar: o que precisa estar cadastrado antes.
- Passo a passo: as ações na ordem, com o nome dos botões e campos como aparecem na tela.
- O que acontece depois: o efeito no restante do sistema.
- Cuidados: regras e pegadinhas.

Quando um ponto não foi conferido na prática, o texto diz "Não verificado nas aulas".

## Como a tela do Arato funciona

Onde fica: em todas as telas.

Para que serve: saber se orientar antes de começar qualquer rotina.

Passo a passo:
1. No topo fica o Contexto de trabalho: o cliente, o produtor ou empresa, a fazenda e o ano-safra que você está usando. Confira antes de lançar qualquer coisa, porque a maior parte das telas filtra por esse contexto.
2. Embaixo fica o dock, a barra com os grandes grupos do sistema: Início, Cadastros, Produção, Documentos Fiscais, Comercial & Logística, Financeiro, Fiscal, Resultados, Configurações e Ajuda.
3. Clique num grupo do dock para abrir o menu dele. Alguns grupos têm subgrupos (por exemplo, Cadastros → Cadastros — Entidades → Produtores). Clique no item final para abrir a tela.
4. Na lateral esquerda ficam atalhos para as rotinas mais usadas.
5. Muitas listas têm o botão Movimentos, que mostra tudo o que foi lançado para aquele cadastro.
6. Os botões que gravam dados pedem confirmação numa janela "Confirmar ação". Leia a mensagem e clique em Confirmar.
7. O canto inferior direito tem a Olívia, a assistente do Arato, para tirar dúvidas.

Cuidados:
- Botões vermelhos ou com o ícone de lixeira excluem. Algumas exclusões não têm volta; a janela de confirmação avisa quando é o caso.
- Fichas de cadastro grandes têm, à esquerda, a Navegação da ficha: clique num campo da lista para ir direto até ele.

## Ordem recomendada para implantar

1. Produtor, fazenda, documentos da fazenda e talhões.
2. Culturas, produtos, safras e ciclos.
3. Pessoas e entidades (fornecedores, compradores, armazéns, bancos), arrendamentos.
4. Contas bancárias, formas de pagamento, centros de custo e operações gerenciais.
5. Insumos, depósitos, máquinas, funcionários, empresas e usuários.
6. Orçamento da safra; depois as operações de campo, a colheita e os romaneios.
7. Pedidos de compra e notas de fornecedores; estoque.
8. Contratos de venda, expedição, notas de saída, transporte (CT-e, MDF-e, CIOT).
9. Contas a pagar e a receber, folha, tesouraria, conciliação, contratos financeiros.
10. Fiscal: certificado digital, parâmetros fiscais, obrigações (LCDPR, eSocial, SPED).
11. Resultados: DRE, custos, produtividade.

## Conceitos que aparecem no manual todo

- Produtor: a pessoa física (CPF) ou jurídica (CNPJ) que é dona da atividade rural. O tipo do produtor muda regras: o LCDPR, por exemplo, só considera produtor pessoa física.
- Empresa: uma pessoa jurídica do grupo (Cadastros → Empresas). Cada empresa tem finalidades: Produtor Rural, Controladora / Holding, Parceira / Imobilizado e Transportadora. Só a empresa marcada como Transportadora aparece como emitente de CT-e e MDF-e.
- Fazenda e talhões: o imóvel e as áreas de plantio dentro dele.
- Safra e ciclo: a safra é o ano agrícola (por exemplo, 2026/2027). O ciclo é uma cultura dentro da safra numa fazenda (por exemplo, soja 26/27 numa fazenda). Custos, colheita e resultados são apurados por ciclo.
- Centro de custo e operação gerencial: classificam cada gasto e receita para os relatórios. As regras de rateio distribuem um centro de custo entre os ciclos.
- CP e CR: Contas a Pagar e Contas a Receber. Muitas rotinas geram CP ou CR sozinhas (nota de fornecedor, folha, contrato de venda, acerto de frete).
- Rascunho, autorizado e transmitido: notas e documentos fiscais (NF-e, CT-e, MDF-e) são salvos primeiro como rascunho. Só o botão de autorizar envia à SEFAZ. Enquanto for rascunho, dá para editar ou excluir.
- Romaneio: o registro da pesagem de uma carga (peso bruto, tara, peso líquido, umidade, impureza e sacas).
- CIOT: código da ANTT obrigatório em todo frete remunerado. Pode ser gerado pelo Arato via ANTT ou informado, quando já foi emitido fora do sistema.
- TAC: Transportador Autônomo de Cargas, o motorista autônomo. Os fretes dele são acertados mês a mês no Acerto de Frete.
- Competência: o mês a que um valor pertence (folha, DRE por Empresa), que pode ser diferente da data de pagamento.

# Sumário

- 1. Implantação: a base
  - Cadastrar o produtor
  - Cadastrar a fazenda
  - Cadastrar os documentos da fazenda (matrícula, CAR, NIRF, ITR e CCIR)
  - Cadastrar os talhões
  - Cadastrar uma cultura
  - Ligar os produtos agrícolas às culturas
  - Criar o ano-safra e o ciclo de produção
  - Cadastrar pessoas e entidades (fornecedores, compradores, bancos, armazéns, arrendantes)
  - Cadastrar um arrendamento
  - Gerar as parcelas do arrendamento por safra
  - Pagar o arrendamento em sacas
  - Arrendamento pago em reais
  - Cadastrar uma conta bancária
  - Cadastrar uma forma de pagamento
  - Cadastrar um centro de custo
  - Consultar e criar operações gerenciais
  - Consultar o plano de contas
  - Cadastrar um depósito ou armazém
  - Cadastrar um insumo
  - Grupos de insumos, unidades de medida, princípios ativos e itens gerais
  - Cadastrar uma máquina ou veículo
  - Cadastrar uma bomba ou tanque de combustível
  - Cadastrar um funcionário
  - Cadastrar uma benfeitoria
  - Empresas, imóveis urbanos e bens com alienação
  - Criar um grupo de acesso (permissões)
  - Incluir um usuário
  - Consultar a auditoria
  - Perguntas frequentes
- 2. Planejamento e lavoura
  - Montar o orçamento da safra
  - Comparar planejado × realizado
  - Registrar uma ordem de tratamento de sementes
  - Registrar o plantio
  - Registrar a correção de solo
  - Registrar a adubação de base
  - Registrar uma pulverização terrestre
  - Registrar uma aplicação aérea (avião ou drone)
  - Registrar uma recomendação agronômica
  - Registrar o monitoramento de pragas, doenças e plantas daninhas
  - Lançar a chuva (pluviometria)
  - Abrir a colheita e lançar os romaneios
  - Finalizar a colheita do talhão
  - Corrigir um romaneio lançado errado (estornar romaneio)
  - Lançar o saldo inicial de combustível (ajuste de estoque)
  - Registrar o abastecimento de uma máquina
  - Perguntas frequentes
- 3. Compras, notas e estoque
  - Pedido de compra
  - Nota de fornecedor digitada
  - Nota de fornecedor por XML
  - Conversão de unidade na entrada
  - Regras de classificação automática
  - Devolução de compra ao fornecedor
  - Retornos recebidos
  - Notas próprias
  - Kardex (ficha de estoque)
  - Transferência entre fazendas
  - Rastreabilidade do item
  - Auditor Fiscal × Físico
  - Entradas fiscais por produto
  - Relatório de pedidos de compra
  - Romaneios de saída
  - Posição de estoque dos contratos
  - Perguntas frequentes
- 4. Comercialização e logística
  - Contrato de venda de grãos
  - Aditivos do contrato de grãos
  - Novo contrato pelo saldo
  - Compromissos em grãos
  - Compra de terra paga em sacas
  - Produtor pronto para emitir NF-e
  - Parâmetros fiscais do emitente (NF-e)
  - Transportadora, motorista e caminhão
  - Empresa transportadora do grupo
  - Motorista autônomo (TAC)
  - Expedição de grãos: registrar a carga
  - Emitir a NF-e de venda pela carga
  - Venda por contrato sem carga (faturar direto)
  - Remessa para armazém geral
  - CT-e com CIOT
  - MDF-e com CIOT
  - Acerto de frete do motorista autônomo (TAC)
  - Peso no destino e NF complementar
  - Cargas em trânsito
  - Migração de NF entre contratos
  - Retorno de armazém
  - Perguntas frequentes
- 5. Financeiro
  - Lançar uma conta a pagar
  - Pagar (baixar) uma conta a pagar
  - Lançar uma conta a receber
  - Receber (baixar) uma conta a receber
  - Lançar um adiantamento a fornecedor
  - Lançar uma previsão de gastos
  - Comparar o previsto com o realizado
  - Cadastrar um funcionário
  - Fazer a folha de pagamento do mês
  - Fazer a folha de uma empresa do grupo
  - Lançar o 13º salário
  - Fazer a rescisão de um funcionário
  - Transferir dinheiro entre contas (tesouraria)
  - Criar uma conta de investimento
  - Registrar uma aplicação financeira
  - Conciliar o extrato bancário
  - Conferir a posição bancária
  - Cadastrar um contrato financeiro
  - Acompanhar o endividamento
  - Cadastrar um seguro (apólice)
  - Registrar um sinistro
  - Cadastrar um consórcio
  - Registrar a contemplação do consórcio
  - Ver o fluxo de caixa
  - Ver os gastos por classificação
  - Ver os movimentos de tesouraria
  - Gerar o relatório de contas a pagar e a receber
  - Perguntas frequentes
- 6. Fiscal e obrigações
  - Certificado digital
  - Certidões negativas (CND)
  - Pendências fiscais
  - GNRE
  - Triangulação de notas (venda a ordem)
  - LCDPR: visão geral
  - Cadastro LCDPR (imóveis, contas e contador)
  - Cadastrar o produtor pessoa física
  - Produtores e participações
  - Lançamento manual no LCDPR
  - Livro Caixa
  - Auditoria do LCDPR
  - Importação de lançamentos no LCDPR
  - Exportação do LCDPR
  - Preparação contábil
  - Configurar dados contábeis
  - eSocial Rural
  - Parcerias agrícolas
  - IBS e CBS (reforma tributária)
  - Parâmetros fiscais do emitente
  - Tributação por NCM
  - Operações fiscais e CFOP
  - Histórico fiscal (CFOPs por operação gerencial)
  - Relatório de processamento de notas
  - Notas canceladas pelo emitente
  - Perguntas frequentes
- 7. Resultados
  - DRE Agrícola
  - Margens por Safra
  - DRE por Empresa
  - Custos Totais
  - Custo por hectare
  - Regras de rateio
  - Produtividade
  - Aplicações por ciclo
  - Manutenção de máquinas
  - Taxas de referência
  - Tela de Início
  - Perguntas frequentes
- 8. Ajuda e suporte
  - Olívia, a assistente do Arato
  - Arato Academy (aprendizado)
  - Suporte remoto
  - App Campo
  - Módulo Algodão
  - Perguntas frequentes

# 1. Implantação: a base

Este bloco cobre os cadastros que o Arato precisa antes de qualquer lançamento do dia a dia. Faça nesta ordem: produtor, fazenda, documentos da fazenda e talhões; culturas e produtos agrícolas; safras e ciclos; pessoas e entidades e arrendamentos; contas bancárias e formas de pagamento; centros de custo e operações gerenciais; depósitos e insumos; máquinas e combustível; funcionários e patrimônio; por fim, usuários e permissões.

## Cadastrar o produtor

Onde fica: Cadastros → Cadastros — Entidades → Produtores

Para que serve: o produtor é a pessoa física (CPF) ou jurídica (CNPJ) dona da atividade rural. Toda fazenda pertence a um produtor, por isso ele é o primeiro cadastro da implantação.

Passo a passo:
1. Clique em Cadastros, no menu de baixo (dock).
2. Pare o mouse em Cadastros — Entidades e clique em Produtores.
3. Clique em Novo Produtor.
4. Em Nome completo, digite o nome do produtor ou a razão social da empresa.
5. No campo de tipo, escolha Pessoa Jurídica (CNPJ) ou Pessoa Física (CPF), conforme o produtor.
6. Preencha o Município e escolha a UF.
7. Clique em Salvar.
8. Na janela Confirmar ação, confira os dados e clique em Confirmar.

O que acontece depois: o produtor aparece na lista de Produtores e passa a aparecer para escolher no cadastro da fazenda (campo Produtor / Empresa responsável), nas matrículas, nas contas bancárias e no cadastro de funcionários.

Cuidados:
- O cadastro só é gravado depois do Confirmar. Se fechar a janela de confirmação, nada fica salvo.
- Para emitir nota fiscal (NF-e), o produtor precisa ter também CNPJ ou CPF, endereço e inscrição estadual. Isso se completa depois, no Editar do produtor (aba Inscrições Estaduais), e está explicado na parte de comercialização e fiscal do manual.
- O tipo do produtor (PF ou PJ) define a entidade contábil da fazenda e interfere no LCDPR, que só considera produtor pessoa física.

## Cadastrar a fazenda

Onde fica: Cadastros → Cadastros — Entidades → Fazendas e Talhões

Para que serve: a fazenda é o imóvel rural onde ficam os talhões, os depósitos, as máquinas e os ciclos. Quase todas as telas do Arato filtram pela fazenda.

Antes de começar: o produtor (ou a empresa) dono da fazenda precisa estar cadastrado.

Passo a passo:
1. Clique em Cadastros, no dock.
2. Pare o mouse em Cadastros — Entidades, vá para a direita e clique em Fazendas e Talhões.
3. Clique em + Nova Fazenda.
4. Em Nome da fazenda, digite o nome.
5. Em Produtor / Empresa responsável, clique em Selecione… e escolha o produtor.
6. Confira o campo Entidade contábil: ele é preenchido sozinho a partir do produtor (PF ou PJ — Empresa).
7. Em Área total, digite a área contando os centavos. Por exemplo, para 2.400 ha, digite 240000 (ou 2400,00 com a vírgula).
8. Preencha o Município e confira a UF.
9. Clique em Salvar Fazenda.
10. Na janela Confirmar ação, clique em Confirmar.

O que acontece depois: a fazenda aparece na lista em forma de card, com os botões Editar e ▼ Talhões / Matrículas. A partir daí você cadastra os documentos (pelo Editar) e os talhões (pelo ▼ Talhões / Matrículas).

Cuidados:
- A área total da fazenda conta os centavos: digitar 2400 resulta em 24,00 ha. Digite 240000 ou 2400,00.
- A fazenda não salva sem o Produtor / Empresa responsável.
- No menu, se o mouse cruzar outro grupo na diagonal, o submenu troca e Fazendas e Talhões some. Pare em Cadastros — Entidades, vá para a direita e só então desça.
- A fazenda fica em Cadastros — Entidades, não em Cadastros — Agrícola.

## Cadastrar os documentos da fazenda (matrícula, CAR, NIRF, ITR e CCIR)

Onde fica: Cadastros → Cadastros — Entidades → Fazendas e Talhões → Editar (na fazenda) → abas Matrículas, CAR, NIRF, ITR e CCIR

Para que serve: guardar os documentos do imóvel. As matrículas são usadas nos talhões e nas garantias de contratos financeiros; o ITR mostra o vencimento e avisa quando venceu.

Antes de começar: a fazenda e o produtor cadastrados.

Passo a passo:
1. Abra Fazendas e Talhões e, no card da fazenda, clique em Editar.
2. Matrícula: abra a aba Matrículas e clique em + Adicionar Matrícula. Preencha o Nº da matrícula, o Cartório e a área (em hectares, número inteiro). Em seguida, escolha o Produtor dono da matrícula. Confira a área matriculada e marque Em garantia se a matrícula estiver dada em garantia.
3. CAR: abra a aba CAR, clique em + Adicionar CAR e preencha o Número do CAR e a Área declarada.
4. NIRF: abra a aba NIRF, clique em + Adicionar NIRF e preencha o Número do NIRF.
5. ITR: abra a aba ITR, clique em + Adicionar ITR, confira o Exercício e preencha o NIRF vinculado, o Vencimento (só os números da data, por exemplo 30092026 para 30/09/2026) e o Valor apurado.
6. CCIR: abra a aba CCIR, clique em + Adicionar CCIR e preencha o Número do CCIR e a Área (ha).
7. Depois de preencher as abas que quiser, clique em Salvar Fazenda.
8. Na janela Confirmar ação, clique em Confirmar.

O que acontece depois: os documentos ficam gravados na fazenda. As abas mostram a quantidade de registros entre parênteses ao lado do nome. As matrículas também aparecem ao cadastrar os talhões, para você marcar a qual matrícula cada talhão pertence. Se o vencimento do ITR já passou, a tela mostra a etiqueta VENCIDO.

Cuidados:
- Nas abas de documentos, a área entra inteira (2400 vira 2.400), ao contrário da área da fazenda, que conta os centavos.
- A matrícula não salva sem o Produtor, mesmo sem asterisco no campo. Escolha sempre o produtor.
- Nada é gravado até clicar em Salvar Fazenda e Confirmar. Você pode preencher várias abas e salvar uma vez só.
- O resumo do card da fazenda (▼ Talhões / Matrículas) pode continuar mostrando CAR: —, ITR: — e NIRF: — mesmo com os documentos gravados. Para conferir, abra Editar e veja as abas CAR, NIRF e ITR.
- Antes de cadastrar uma matrícula, confira no card se ela já existe, para não duplicar.
- Se o Valor apurado do ITR conta os centavos: Não verificado nas aulas. Confira o valor exibido depois de digitar.

## Cadastrar os talhões

Onde fica: Cadastros → Cadastros — Entidades → Fazendas e Talhões → ▼ Talhões / Matrículas (no card da fazenda) → + Novo Talhão

Para que serve: o talhão é a área de plantio dentro da fazenda. Custos, plantio, aplicações e colheita são lançados por talhão, e a produtividade é calculada por talhão.

Antes de começar: a fazenda cadastrada. Para ligar o talhão aos documentos, cadastre antes a matrícula e o CAR.

Passo a passo:
1. Abra Fazendas e Talhões e, no card da fazenda, clique em ▼ Talhões / Matrículas.
2. Confira a contagem Talhões (0) e clique em + Novo Talhão.
3. Em Nome, digite o nome do talhão (por exemplo, Talhão 01).
4. Em Área Total, digite a área do talhão em hectares.
5. Escolha a situação da área: Próprio ou Arrendado.
6. Marque a matrícula a que o talhão pertence e o CAR correspondente.
7. Deixe os campos de GPS (Latitude e Longitude) em branco por enquanto (veja os cuidados).
8. Clique em Salvar Talhão.
9. Na janela de confirmação, clique em Confirmar.
10. Repita para cada talhão da fazenda.

O que acontece depois: o talhão aparece na lista da fazenda. A barra Área cadastrada em talhões mostra quanto da área da fazenda já foi dividido em talhões e quantos hectares ainda estão disponíveis. Quando a soma dos talhões fecha a área da fazenda, a barra fica verde, com ✓ Completo. Os talhões passam a aparecer no ciclo de produção e em todas as operações de campo.

Cuidados:
- Barra amarela com "ha disponível" significa que a soma dos talhões é menor que a área da fazenda. Cadastre os talhões que faltam ou ajuste a área.
- O campo de GPS do talhão hoje não aceita o sinal de menos nem o ponto decimal (uma latitude como -13.8283 vira 138.283). Como no Brasil a latitude e a longitude são negativas, deixe o GPS em branco por enquanto.
- O Mapa de Talhões (Produção → Monitoramento → Mapa de Talhões) depende das coordenadas e não foi usado. Não verificado nas aulas.
- Se a área do talhão conta os centavos como a da fazenda: no uso testado, digitar a área em hectares inteiros (1200) gravou 1.200 ha. Confira o valor exibido antes de salvar.

## Cadastrar uma cultura

Onde fica: Cadastros → Cadastros — Agrícola → Culturas

Para que serve: a cultura (soja, milho, algodão, cobertura de solo etc.) define o que é plantado em cada ciclo e qual produto a colheita gera.

Passo a passo:
1. Clique em Cadastros, no dock.
2. Pare em Cadastros — Agrícola e clique em Culturas.
3. Confira a lista: as culturas mais comuns já vêm cadastradas, e algumas podem estar como Inativa.
4. Para criar uma nova, clique em + Nova Cultura.
5. No campo de nome, digite a cultura (por exemplo, Crotalária).
6. Escolha a categoria. Para plantas de cobertura, escolha Cobertura de Solo.
7. Deixe marcada a opção Cultura ativa.
8. Clique em Criar cultura.
9. Se aparecer a janela Confirmar ação, clique em Confirmar.

O que acontece depois: a cultura aparece na lista e fica disponível para escolher nos ciclos e para ligar aos produtos agrícolas.

Cuidados:
- Só as culturas da categoria Cobertura de Solo aparecem no ciclo auxiliar (cobertura). As demais aparecem no ciclo principal.
- Uma cultura marcada como inativa não aparece para escolher. Deixe Cultura ativa marcada.

## Ligar os produtos agrícolas às culturas

Onde fica: Cadastros → Cadastros — Agrícola → Produtos Agrícolas

Para que serve: o produto agrícola é o grão que entra no estoque e é vendido (soja em grão, milho, sorgo, trigo). Ele precisa estar ligado à sua cultura para que a colheita e os contratos de venda encontrem o grão certo.

Antes de começar: as culturas cadastradas.

Passo a passo:
1. Clique em Cadastros, no dock, pare em Cadastros — Agrícola e clique em Produtos Agrícolas.
2. Se a lista estiver vazia, use o botão Carregar Padrões para trazer a lista padrão de produtos. O efeito exato desse botão: Não verificado nas aulas.
3. Olhe a coluna Cultura. Os produtos que mostram Outros não estão ligados a nenhuma cultura.
4. Na linha do produto, clique em Editar.
5. No campo Cultura, escolha a cultura correspondente (por exemplo, Sorgo para o produto sorgo).
6. Confira o NCM: ele é preenchido sozinho a partir da cultura.
7. Clique em Salvar e, na janela Confirmar ação, em Confirmar.
8. Repita para cada produto que estiver como Outros.

O que acontece depois: a coluna Cultura passa a mostrar a cultura certa. A colheita do ciclo dessa cultura dá entrada desse produto no estoque, e os contratos de venda passam a encontrá-lo.

Cuidados:
- Produtos carregados pelos padrões costumam vir com a cultura Outros. Ligue cada um à sua cultura antes da colheita.
- Depois de ligada, a cultura só pode ser trocada por outra, não deixada em branco.

## Criar o ano-safra e o ciclo de produção

Onde fica: Produção → Planejamento → Safras e Ciclos

Para que serve: o ano-safra é o ano agrícola (por exemplo, 2026/2027) e vale para a conta inteira, para todas as fazendas. O ciclo é uma cultura dentro do ano-safra, numa fazenda. O ciclo é a peça central do Arato: nele entram os custos, a colheita e a receita de cada cultura.

Antes de começar: fazenda, talhões e cultura cadastrados.

Passo a passo:
1. Clique em Produção, no dock.
2. Clique em Planejamento e depois em Safras e Ciclos.
3. À esquerda ficam os anos-safra. Se ainda não houver nenhum, clique em Pré-carregar safras: o Arato cria os próximos anos de uma vez.
4. Clique no ano-safra em que vai trabalhar.
5. À direita aparecem os ciclos desse ano. Clique em + Novo Ciclo.
6. Em Descrição, dê um nome que identifique cultura, safra e fazenda (por exemplo, Soja 26/27 e o nome da fazenda).
7. Escolha a Cultura do ciclo.
8. Confira o Produto colhido: ele vem da cultura e é o produto que a colheita vai lançar no estoque.
9. Informe a data de Início e a data de Fim do ciclo.
10. Informe a Produtividade esperada, em sacas por hectare, e o Preço esperado de venda por saca.
11. Escolha a Fazenda do ciclo.
12. Na tabela Talhões Plantados neste Ciclo, marque os talhões plantados.
13. Confira a Área plantada de cada talhão. Se plantou só parte do talhão, ajuste o número.
14. Clique em Salvar.
15. Confira os dados na janela de confirmação e clique em Confirmar.

O que acontece depois: o ciclo aparece na lista com a cultura, as datas e a área plantada. A partir dele você lança o orçamento, as operações de campo (plantio, adubação, pulverização) e a colheita. A produtividade e o preço esperados são usados no planejamento para estimar a receita da safra.

Cuidados:
- Sem ciclo, as telas de lavoura mostram "Nenhum ciclo cadastrado" e não deixam lançar operações.
- O ano-safra é da conta inteira; o ciclo pertence a uma fazenda. Se tiver duas fazendas com a mesma cultura, crie um ciclo para cada uma e use descrições diferentes.
- A área plantada de cada talhão é usada para dividir os custos por hectare. Ajuste-a se o talhão não foi plantado inteiro.

## Cadastrar pessoas e entidades (fornecedores, compradores, bancos, armazéns, arrendantes)

Onde fica: Cadastros → Cadastros — Entidades → Pessoas e Entidades

Para que serve: um cadastro único de todas as pessoas e empresas com quem a fazenda se relaciona. Ele é usado nas compras, nas vendas, nos contratos e no financeiro.

Passo a passo:
1. Clique em Cadastros, no dock, depois em Cadastros — Entidades e em Pessoas e Entidades.
2. Na lista, você pode filtrar por subcategoria, por tipo e por papel (cliente ou fornecedor). O botão Movimentos de cada pessoa mostra tudo o que já foi lançado com ela: compras, vendas e pagamentos.
3. Para cadastrar, clique em + Nova Pessoa.
4. Escolha o tipo: pessoa jurídica (CNPJ) ou pessoa física (CPF).
5. Digite o CNPJ (ou o CPF).
6. Para pessoa jurídica, clique em Buscar. O Arato consulta a Receita Federal e preenche a razão social, o telefone, o endereço e a atividade. Confira os dados.
7. Marque o papel: Cliente comprador (quem compra a sua produção), Fornecedor (quem vende para você ou presta serviço) ou os dois.
8. Se for um armazém ou cooperativa onde a sua produção fica guardada, marque Criar depósito de armazém vinculado.
9. Se quiser, preencha o e-mail, o nome do contato e o WhatsApp.
10. Mais abaixo, em tributação, preencha o regime tributário e a atividade principal.
11. Marque a subcategoria (por exemplo, Instituição Financeira para um banco, ou Arrendante para o dono de terra arrendada).
12. Se a subcategoria não existir, escreva o nome e clique em Adicionar.
13. Clique em Salvar e, se aparecer a janela Confirmar ação, em Confirmar.

O que acontece depois: a pessoa aparece na lista com o papel e a subcategoria e passa a aparecer para escolher nas compras, nas vendas, nos contratos e nas contas a pagar e a receber. Com Criar depósito de armazém vinculado marcado, o Arato passa a controlar o estoque que está nesse armazém.

Cuidados:
- O dono de terra arrendada precisa ter a subcategoria Arrendante. Sem ela, ele não aparece no cadastro do arrendamento.
- A busca na Receita (botão Buscar) foi testada com CNPJ. Para CPF, o preenchimento automático: Não verificado nas aulas.

## Cadastrar um arrendamento

Onde fica: Cadastros → Cadastros — Entidades → Fazendas e Talhões → Editar (na fazenda) → aba Arrendamentos

Para que serve: registrar a terra de outra pessoa que você planta e paga em sacas ou em reais. O Arato guarda o contrato, gera as parcelas de cada safra e reserva os grãos devidos ao dono da terra.

Antes de começar: o dono da terra cadastrado em Pessoas e Entidades com a subcategoria Arrendante, e a fazenda onde fica a área arrendada.

Passo a passo:
1. Clique em Cadastros, no dock, depois em Cadastros — Entidades e em Fazendas e Talhões.
2. Na fazenda onde fica a área arrendada, clique em Editar.
3. Abra a aba Arrendamentos.
4. Clique em + Novo Arrendamento.
5. Em Proprietário / Locador, escolha o dono da terra.
6. Em Área arrendada, digite a área contando os centavos (por exemplo, para 600 ha, digite 60000).
7. Escolha a forma de pagamento: sacas de soja, sacas de milho, as duas, ou valor em reais.
8. Se for em sacas, informe quantas sacas por hectare. Logo abaixo o Arato mostra o total de sacas por ano.
9. Informe a data de início e a data de vencimento do contrato.
10. Se o contrato renova sozinho no fim do prazo, marque Renovação automática.
11. Confira o Agricultor responsável: é quem lança o arrendamento no Livro Caixa do Produtor Rural (LCDPR).
12. Clique em Salvar Fazenda.
13. Na janela Confirmar ação, clique em Confirmar.

O que acontece depois: o contrato passa a aparecer em Comercial & Logística → Comercialização → Contratos de Arrendamento, com o dono da terra, a área e as sacas por hectare. As parcelas ainda não existem: elas são geradas na rotina seguinte (Gerar por Safra).

Cuidados:
- A área arrendada conta os centavos: digitar 600 resulta em 6,00 ha.
- Se o campo Proprietário / Locador vier vazio, falta a subcategoria Arrendante no cadastro da pessoa.
- O arrendamento só é gravado ao clicar em Salvar Fazenda e Confirmar.

## Gerar as parcelas do arrendamento por safra

Onde fica: Comercial & Logística → Comercialização → Contratos de Arrendamento

Para que serve: transformar o contrato em parcelas, uma por safra, com a quantidade de sacas (ou o valor) e o vencimento de cada uma.

Antes de começar: o arrendamento cadastrado na fazenda.

Passo a passo:
1. Clique em Comercial & Logística, no dock, depois em Comercialização e em Contratos de Arrendamento.
2. Localize o contrato (aparece com o dono da terra, a área e as sacas por hectare).
3. Clique em Gerar por Safra.
4. O Arato monta uma linha para cada safra do contrato, com as sacas por hectare e o total. Se precisar, ajuste em cada linha as sacas, o preço de referência (R$/sc) e o vencimento.
5. Clique no botão Gerar (ele mostra a quantidade, por exemplo Gerar 5 Safras).

O que acontece depois: as parcelas aparecem na aba Pagamentos do contrato, com o vencimento e a quantidade de sacas de cada safra. Quando o pagamento é em sacas, cada safra também vira um compromisso em grãos, com origem Arrendamento, em Comercial & Logística → Comercialização → Compromissos em Grãos.

## Pagar o arrendamento em sacas

Onde fica: Comercial & Logística → Comercialização → Contratos de Arrendamento → aba Pagamentos

Para que serve: registrar a entrega das sacas ao dono da terra e acompanhar quanto da produção já está comprometido.

Antes de começar: as parcelas geradas por safra.

Passo a passo:
1. Abra Contratos de Arrendamento e a aba Pagamentos.
2. Localize a parcela da safra que você está pagando.
3. Quando entregar as sacas ao dono da terra, clique em Baixar na parcela.
4. Para ver o total de grãos reservado ao dono da terra, abra Comercial & Logística → Comercialização → Compromissos em Grãos: cada safra aparece com origem Arrendamento.

O que acontece depois: a parcela é baixada. Os compromissos em grãos mostram quanto da produção já é do dono da terra, o que ajuda a planejar a venda.

Cuidados:
- Os campos da janela do Baixar e o efeito da baixa no estoque de grãos: Não verificado nas aulas (o botão foi apenas mostrado).

## Arrendamento pago em reais

Onde fica: Cadastros → Cadastros — Entidades → Fazendas e Talhões → Editar → aba Arrendamentos (cadastro); Financeiro → Contas a Pagar / Receber → Contas a Pagar (pagamento)

Para que serve: registrar o arrendamento cujo pagamento é em dinheiro, e não em sacas.

Antes de começar: o dono da terra com a subcategoria Arrendante.

Passo a passo:
1. Cadastre o arrendamento como na rotina Cadastrar um arrendamento, mas na forma de pagamento escolha Valor em reais.
2. Gere as parcelas em Contratos de Arrendamento → Gerar por Safra.
3. Para pagar, abra Financeiro → Contas a Pagar / Receber → Contas a Pagar, localize a parcela e clique em Baixar.

O que acontece depois: no pagamento em reais, as parcelas vão para as contas a pagar, e o pagamento é feito pela baixa no Contas a Pagar.

Cuidados:
- Os campos que aparecem ao escolher Valor em reais (valor por hectare ou total, índice de reajuste): Não verificado nas aulas.

## Cadastrar uma conta bancária

Onde fica: Cadastros → Cadastros — Financeiro → Contas Bancárias

Para que serve: as contas bancárias alimentam o fluxo de caixa, as contas a pagar e a receber, a conciliação bancária e o LCDPR. O dinheiro em espécie também é cadastrado aqui, com o tipo Caixa.

Antes de começar: o produtor (titular) e a fazenda cadastrados.

Passo a passo:
1. Clique em Cadastros, no dock, depois em Cadastros — Financeiro e em Contas Bancárias.
2. Clique em + Nova Conta.
3. Escolha a Fazenda da conta.
4. Em Nome / Apelido, dê um nome que identifique a conta (por exemplo, o banco e a finalidade, como Conta Movimento).
5. Escolha o Titular, o produtor dono da conta. Se a conta tiver mais de um titular, marque Conta conjunta.
6. Em Banco, digite o nome para buscar e escolha o banco. O código COMPE e o CNPJ do banco vêm sozinhos.
7. Informe a agência e a conta, com os dígitos.
8. Escolha o Tipo de conta (conta corrente, ou Caixa para dinheiro em espécie, entre outros).
9. Em Saldo inicial, informe o saldo da conta no dia em que você começa a usar o Arato, contando os centavos (para R$ 50.000,00, digite 5000000).
10. Clique em Salvar. Se aparecer a janela Confirmar ação, clique em Confirmar.

O que acontece depois: a conta aparece na lista com o banco, o tipo e o saldo inicial, e passa a aparecer nas baixas de contas a pagar e a receber, na tesouraria e na conciliação. O código COMPE e o CNPJ do banco são usados nos arquivos de remessa, na conciliação e no LCDPR.

Cuidados:
- O saldo inicial conta os centavos.
- Em alguns casos a conta bancária grava direto, sem a janela de confirmação. Isso é normal: confira se ela apareceu na lista.

## Cadastrar uma forma de pagamento

Onde fica: Cadastros → Cadastros — Financeiro → Formas de Pagamento

Para que serve: as formas de pagamento são as condições de prazo, como à vista ou 30/60/90 dias, usadas para parcelar compras e lançamentos.

Passo a passo:
1. Clique em Cadastros, no dock, depois em Cadastros — Financeiro e em Formas de Pagamento.
2. Clique em + Nova Forma.
3. Dê um nome para a condição (por exemplo, 30/60/90 dias).
4. Informe o número de parcelas e o prazo de cada uma, em dias.
5. Se quiser, escreva uma descrição.
6. Clique em Salvar e confirme.

O que acontece depois: a condição aparece na lista e fica disponível para escolher nos pedidos de compra, nos contratos e nos lançamentos financeiros.

## Cadastrar um centro de custo

Onde fica: Cadastros → Cadastros — Financeiro → Centros de Custo

Para que serve: o centro de custo agrupa despesas e receitas por área, atividade ou safra, para os relatórios de custo e resultado.

Antes de começar: a fazenda cadastrada.

Passo a passo:
1. Clique em Cadastros, no dock, depois em Cadastros — Financeiro e em Centros de Custo.
2. Confira a lista: alguns centros já vêm prontos, como Agricultura, Manutenção de Máquinas e Implementos e Administrativo.
3. Clique em + Novo.
4. Escolha a Fazenda.
5. Dê um Código, para organizar a lista.
6. Escolha o Tipo: despesa, receita ou neutro.
7. Dê o Nome (por exemplo, Lavoura e o nome da fazenda).
8. Se o centro fizer parte de um centro maior, escolha o Centro pai. Assim você monta uma árvore, como Agricultura e, dentro dela, cada lavoura.
9. Se for um centro de manutenção de máquinas, marque a opção de manutenção de máquinas.
10. Clique em Salvar e confirme.

O que acontece depois: o centro de custo aparece na lista e fica disponível nos lançamentos. Num centro marcado como manutenção de máquinas, o Arato pede também a máquina ao lançar o custo, e você vê o custo de cada máquina.

Cuidados:
- Regra de custo: insumo lançado direto no talhão vai inteiro para aquele talhão. Lançado só no centro de custo, sem talhão, o custo é rateado entre os talhões.

## Consultar e criar operações gerenciais

Onde fica: Configurações → Sistema → Operações Gerenciais

Para que serve: as operações gerenciais classificam cada lançamento (venda de soja, compra de defensivos, frete, salários) e já dizem em quais contas do plano de contas ele cai, a débito e a crédito. Assim a contabilidade e o LCDPR saem prontos.

Passo a passo:
1. Clique em Configurações, no dock, depois em Sistema e em Operações Gerenciais.
2. Confira a lista padrão: são mais de 380 operações, organizadas em níveis.
3. Veja, em cada operação, a coluna D → C (conta de débito e de crédito) e as telas habilitadas (nota fiscal, contas a pagar e a receber, pedido de venda, estoque).
4. Use os filtros para ver só as receitas ou só as despesas (botão Despesas).
5. Se precisar de uma operação nova, clique em + Nova Operação, escolha o nível acima, informe a descrição e o código e marque as telas em que ela vai aparecer. Depois salve.

O que acontece depois: a operação aparece para escolher nas telas marcadas e leva o lançamento para as contas contábeis configuradas.

Cuidados:
- Na maioria das fazendas, a lista padrão já basta. Crie só o que for específico do seu negócio.
- Salvar uma operação nova: Não verificado nas aulas (o formulário foi aberto e cancelado).

## Consultar o plano de contas

Onde fica: Configurações → Sistema → Plano de Contas

Para que serve: mostrar as contas contábeis (ativo, passivo, receitas, custos e despesas) usadas pelas operações gerenciais.

Passo a passo:
1. Clique em Configurações, no dock, depois em Sistema e em Plano de Contas.
2. Navegue pelas contas. A coluna LCDPR mostra quais contas entram no Livro Caixa do Produtor Rural.

O que acontece depois: nada é alterado; é uma tela de consulta. A inclusão ou alteração de contas: Não verificado nas aulas.

## Cadastrar um depósito ou armazém

Onde fica: Cadastros → Cadastros — Agrícola → Depósitos & Armazéns

Para que serve: os depósitos são os lugares onde você guarda insumos e grãos. O estoque é controlado por depósito.

Antes de começar: a fazenda cadastrada.

Passo a passo:
1. Clique em Cadastros, no dock, depois em Cadastros — Agrícola e em Depósitos & Armazéns.
2. Clique em + Novo Depósito.
3. Escolha a Fazenda.
4. Dê um nome ao depósito (por exemplo, Barracão de Insumos).
5. Escolha o tipo: depósito de insumo, armazém ou silo, almoxarifado ou oficina. Se os grãos ficam num armazém de terceiros, use Armazém ou Silo Terceiros.
6. Para armazéns e silos de grãos, informe a capacidade em sacas. Nos outros tipos, ela não é usada.
7. Clique em Salvar e confirme.

O que acontece depois: o depósito aparece na lista e fica disponível como depósito padrão dos insumos, como destino da colheita e nas movimentações de estoque.

Cuidados:
- Um armazém de terceiros também pode ser criado direto no cadastro da pessoa, marcando Criar depósito de armazém vinculado.
- Para a colheita, cadastre antes um depósito do tipo armazém ou silo, que será o destino dos grãos.

## Cadastrar um insumo

Onde fica: Cadastros → Cadastros — Agrícola → Catálogo de Insumos

Para que serve: cadastrar sementes, fertilizantes, corretivos, defensivos e combustíveis. Com eles, o Arato controla o estoque e o custo de cada aplicação.

Antes de começar: o depósito onde o insumo fica guardado.

Passo a passo:
1. Clique em Cadastros, no dock, depois em Cadastros — Agrícola e em Catálogo de Insumos.
2. Clique em + Novo Insumo.
3. Escolha o grupo: defensivos, fertilizantes, corretivos de solo ou sementes.
4. Informe o subgrupo (por exemplo, herbicida).
5. Digite o nome comercial e o fabricante.
6. Vincule o princípio ativo, se houver.
7. Escolha a unidade de estoque (litros, quilos etc.).
8. Informe o NCM, o código fiscal do produto.
9. Escolha o depósito padrão.
10. Se já tem o produto guardado, informe o estoque atual e o valor unitário, contando os centavos (200 litros = 20000; R$ 32,50 = 3250).
11. Informe o estoque mínimo, também contando os centavos.
12. Se tiver, informe o lote e a validade.
13. Clique em Salvar e confirme.

O que acontece depois: o insumo aparece no catálogo com a categoria, a unidade, o estoque e o valor. O estoque atual informado entra como saldo inicial na fazenda do depósito escolhido. Abaixo do estoque mínimo, o Arato avisa na tela inicial. Com o NCM, o Arato reconhece o insumo sozinho quando chega a nota do fornecedor.

Cuidados:
- Estoque, estoque mínimo e valor unitário contam os centavos.
- A unidade de estoque precisa ser a mesma das doses que você vai lançar (semente em kg para dose em kg/ha). Se a nota vier em outra unidade (bag, tonelada), faça a conversão na entrada da nota.
- Se o insumo ficar com estoque negativo, houve saída (plantio, aplicação) sem a entrada correspondente. Lance a nota de compra ou faça um ajuste de estoque.

## Grupos de insumos, unidades de medida, princípios ativos e itens gerais

Onde fica: Cadastros → Cadastros — Agrícola → Grupos de Insumos; Unidades de Medida; Princípios Ativos (BOT); Itens Gerais

Para que serve: são cadastros de apoio ao catálogo de insumos. Os grupos, as unidades e os princípios ativos já vêm com uma lista padrão.

Passo a passo:
1. Clique em Cadastros, no dock, depois em Cadastros — Agrícola e escolha a tela.
2. Consulte a lista padrão.

Cuidados:
- A inclusão ou alteração nessas telas: Não verificado nas aulas.

## Cadastrar uma máquina ou veículo

Onde fica: Cadastros → Cadastros — Patrimônio → Máquinas e Veículos (também em Produção → Máquinas → Máquinas e Veículos)

Para que serve: cadastrar tratores, colheitadeiras, pulverizadores, caminhões e implementos. Com eles, o Arato controla abastecimentos, horas trabalhadas e o custo de cada máquina.

Antes de começar: a fazenda cadastrada.

Passo a passo:
1. Clique em Cadastros, no dock, depois em Cadastros — Patrimônio e em Máquinas e Veículos.
2. Clique em + Nova Máquina / Veículo.
3. Escolha a Fazenda.
4. Dê um nome curto, do jeito que a equipe chama a máquina (por exemplo, Trator 01).
5. Escolha o tipo (trator, colheitadeira etc.).
6. Informe a marca, o modelo e o ano de fabricação.
7. Informe o patrimônio ou a placa. O chassi é opcional.
8. Informe o horímetro atual, em horas.
9. Deixe marcado Consome combustível para a máquina aparecer no abastecimento. Para implementos, desmarque.
10. Se quiser, abra a aba Aquisição / Financiamento e informe o proprietário, a nota de compra, o valor e se a máquina está financiada.
11. Clique em Salvar e confirme.

O que acontece depois: a máquina aparece na lista e, se consome combustível, fica disponível na tela de abastecimento. A partir do horímetro informado, o Arato acompanha as horas a cada abastecimento.

Cuidados:
- O campo Ano de fabricação mostra separador de milhar (2022 aparece como 2.022). O ano é gravado certo; é só a exibição.
- O patrimônio ou a placa identifica a máquina nos lançamentos: use um código que a equipe reconheça.

## Cadastrar uma bomba ou tanque de combustível

Onde fica: Cadastros → Cadastros — Agrícola → Combustíveis & Bombas

Para que serve: cadastrar as bombas e tanques da fazenda (e postos de fora), para que cada abastecimento baixe o estoque de combustível e lance o custo na máquina.

Antes de começar: o combustível cadastrado como insumo no catálogo (por exemplo, diesel S10), e a fazenda.

Passo a passo:
1. Clique em Cadastros, no dock, depois em Cadastros — Agrícola e em Combustíveis & Bombas.
2. Clique em + Nova Bomba.
3. Escolha a Fazenda.
4. Dê um nome que diga onde fica o tanque (por exemplo, Tanque da Sede).
5. Escolha o combustível.
6. Informe a capacidade do tanque, em litros.
7. Deixe marcado Controla estoque interno para os tanques da fazenda. Para postos de fora, desmarque.
8. Em insumo vinculado, escolha o combustível do almoxarifado.
9. Clique em Salvar e confirme.

O que acontece depois: o tanque aparece na lista e na tela de Abastecimento de Máquinas. Com o insumo vinculado, cada abastecimento baixa o estoque de combustível sozinho.

Cuidados:
- Depois de criada, a bomba não pode ser editada nem excluída: a lista só tem o botão Movimentos. Confira o combustível e o insumo vinculado antes de salvar.
- O saldo da bomba vem do estoque do combustível na fazenda da bomba. Se o tanque já tinha diesel na implantação, lance o saldo inicial pela rotina Lançar o saldo inicial de combustível (bloco 2).

## Cadastrar um funcionário

Onde fica: Cadastros → Cadastros — Entidades → Funcionários

Para que serve: os funcionários entram na folha de pagamento, no custo das operações e no Livro Caixa.

Antes de começar: o produtor ou a empresa empregadora cadastrado. Para a função, os cargos cadastrados na aba Funções.

Passo a passo:
1. Clique em Cadastros, no dock, depois em Cadastros — Entidades e em Funcionários.
2. Se precisar cadastrar cargos, use a aba Funções.
3. Clique em + Novo.
4. Digite o nome completo.
5. Preencha os documentos: CPF, RG, data de nascimento, PIS e carteira de trabalho. Eles são usados na folha e no eSocial.
6. Escolha o vínculo: CLT, diarista, empreiteiro ou outro.
7. Escolha a função.
8. Escolha o produtor ou a empresa que contrata.
9. Escolha a área de trabalho: operacional (campo) ou administrativa (escritório). Isso separa o custo da lavoura do custo de gestão.
10. Informe a data de admissão.
11. Abra a aba Remuneração.
12. Informe o salário base da carteira, contando os centavos (para R$ 3.500,00, digite 350000). O líquido é calculado sozinho.
13. Confira os benefícios e encargos (FGTS, INSS, provisão de 13º e de férias). Os percentuais já vêm preenchidos; ajuste se precisar.
14. Clique em Salvar Funcionário e confirme.

O que acontece depois: o funcionário aparece na lista com o vínculo, a função e o custo estimado, e fica disponível na folha de pagamento.

Cuidados:
- O salário base conta os centavos.
- Sem os documentos, o funcionário é salvo, mas eles serão necessários para a folha e o eSocial.

## Cadastrar uma benfeitoria

Onde fica: Cadastros → Cadastros — Patrimônio → Benfeitorias

Para que serve: registrar as construções da fazenda (casa, barracão, cerca, silo, escritório, alojamento), que formam o patrimônio da propriedade.

Antes de começar: a fazenda cadastrada.

Passo a passo:
1. Clique em Cadastros, no dock, depois em Cadastros — Patrimônio e em Benfeitorias.
2. Clique em + Nova Benfeitoria.
3. Escolha a Fazenda.
4. Dê um nome e escolha o tipo: casa, barracão, cerca, silo, escritório ou alojamento.
5. Informe a área, o ano de construção e a vida útil, em anos.
6. Informe o valor de construção e o valor atual.
7. Clique em Cadastrar.

O que acontece depois: a benfeitoria aparece na lista do patrimônio.

Cuidados:
- Se os valores contam os centavos neste formulário: Não verificado nas aulas. Confira o valor exibido antes de cadastrar.

## Empresas, imóveis urbanos e bens com alienação

Onde fica: Cadastros → Cadastros — Entidades → Empresas; Cadastros → Cadastros — Entidades → Imóveis Urbanos; Cadastros → Cadastros — Patrimônio → Bens (Alienação)

Para que serve: cadastrar as empresas do grupo, os imóveis urbanos e os bens com alienação fiduciária.

Cuidados:
- O passo a passo destas telas: Não verificado nas aulas (foram apenas citadas). O cadastro de empresa com finalidade Transportadora está na parte de logística do manual.

## Criar um grupo de acesso (permissões)

Onde fica: Configurações → Usuários → Usuários e Permissões

Para que serve: o grupo de acesso reúne as permissões de uma equipe (gerência, campo, financeiro). Primeiro você cria os grupos; depois coloca cada usuário num grupo.

Passo a passo:
1. Clique em Configurações, no dock, depois em Usuários e em Usuários e Permissões.
2. Veja os cartões dos grupos: cada um mostra quantos módulos o grupo acessa.
3. Clique em + Novo Grupo.
4. Dê um nome ao grupo.
5. Se quiser, escreva uma descrição.
6. Para começar rápido, escolha um perfil predefinido: o Arato marca as permissões sozinho.
7. Ajuste a Matriz de Permissões: cada linha é um módulo e cada coluna é uma ação (Ver, criar, editar, excluir, exportar, aprovar e Reprocessar). Uma equipe financeira, por exemplo, pode criar e editar Contas a Pagar e só ver a lavoura.
8. Clique em Salvar e confirme.

O que acontece depois: o grupo aparece na lista e fica disponível para escolher no cadastro de usuários.

## Incluir um usuário

Onde fica: Configurações → Usuários → Usuários e Permissões → aba Usuários

Para que serve: dar acesso ao Arato a uma pessoa da equipe, com as permissões do grupo escolhido.

Antes de começar: o grupo de acesso criado.

Passo a passo:
1. Abra Usuários e Permissões e a aba Usuários.
2. Confira a lista: cada usuário aparece com o e-mail e o grupo.
3. Clique em + Novo Usuário.
4. Informe o nome e o e-mail da pessoa.
5. Escolha o grupo de acesso.
6. Salve.

O que acontece depois: a pessoa passa a entrar no Arato com o e-mail cadastrado e vê só o que o grupo permite. O envio de convite ou senha: Não verificado nas aulas (nenhum usuário foi criado).

Cuidados:
- O e-mail do login precisa ser exatamente o do cadastro. Quem tem dois e-mails costuma entrar com o errado.
- Na mesma aba fica o quadro do acesso de suporte, com o botão Desativar Acesso. Você pode desativar o acesso de suporte quando quiser.

## Consultar a auditoria

Onde fica: Configurações → Usuários → Auditoria

Para que serve: ver as criações, alterações, exclusões e cancelamentos feitos no sistema: quando, quem e o que aconteceu.

Passo a passo:
1. Clique em Configurações, no dock, depois em Usuários e em Auditoria.
2. Filtre pelo período, pela tabela e pelo tipo de ação.
3. Leia as colunas (data, quem, tabela, ação e O QUE ACONTECEU).

O que acontece depois: nada é alterado; é uma tela de consulta.

## Perguntas frequentes

P: Digitei 2400 na área da fazenda e apareceu 24,00. O que fiz de errado?
R: A área da fazenda conta os centavos. Digite 240000 (aparece 2.400,00) ou digite com vírgula, 2400,00. O mesmo vale para a área arrendada, o saldo inicial da conta bancária, o estoque e o valor unitário do insumo e o salário base.

P: Nos documentos da fazenda o 2400 ficou 2.400, mas na fazenda virou 24,00. Por quê?
R: Os campos não seguem a mesma regra. Na fazenda, a área conta os centavos (digite 240000). Na matrícula, CAR, NIRF, ITR e CCIR, o número entra inteiro (digite 2400).

P: Não consigo salvar a fazenda, ela pede Produtor / Empresa responsável.
R: A fazenda precisa pertencer a um produtor já cadastrado. Cadastre primeiro o produtor em Cadastros → Cadastros — Entidades → Produtores e depois a fazenda. A ordem é: produtor, fazenda, talhões, safra e ciclos.

P: Cliquei em Salvar, fechei a tela e o cadastro não ficou gravado.
R: Depois do Salvar, o Arato abre a janela Confirmar ação. Só ao clicar em Confirmar os dados são gravados.

P: Não acho onde cadastrar a fazenda.
R: Fica em Cadastros → Cadastros — Entidades → Fazendas e Talhões (não em Cadastros — Agrícola). Clique em + Nova Fazenda. Os talhões são cadastrados dentro da fazenda, pelo ▼ Talhões / Matrículas.

P: Passei o mouse no menu Cadastros e o Fazendas e Talhões sumiu.
R: Ao cruzar outro grupo na diagonal, o submenu troca. Pare o mouse em Cadastros — Entidades, vá para a direita e só então desça até o item.

P: Escolhi o produtor e o campo Entidade contábil mudou sozinho.
R: É esperado. O Arato puxa do produtor se ele é PF ou PJ, para a escrituração (LCDPR e SPED) sair certa.

P: A matrícula não salva e não aparece erro.
R: Escolha o Produtor da matrícula. Ele é obrigatório, mesmo sem asterisco.

P: Cadastrei CAR, NIRF e ITR, mas o card da fazenda mostra CAR: — / ITR: — / NIRF: —.
R: O resumo do card ainda não lê os documentos das abas. Eles estão gravados: confira em Editar, nas abas CAR, NIRF e ITR.

P: Apareceu uma barra amarela "Área cadastrada em talhões … ha disponível".
R: A soma dos talhões é menor que a área da fazenda. Cadastre os talhões que faltam ou ajuste a área até a barra ficar verde, com ✓ Completo.

P: Digito a latitude do talhão com sinal de menos e aparece um número estranho.
R: O campo de GPS do talhão ainda não aceita o sinal de menos nem o ponto decimal. Deixe o GPS em branco por enquanto.

P: Em Produtos Agrícolas, a coluna Cultura mostra Outros.
R: O produto não está ligado a nenhuma cultura, e assim a colheita e os contratos não acham o grão. Clique em Editar, escolha a Cultura (o NCM vem sozinho), Salvar e Confirmar.

P: Cadastrei crotalária (ou braquiária) e ela não aparece no ciclo.
R: Para plantas de cobertura, a cultura precisa ter a categoria Cobertura de Solo e estar com Cultura ativa marcada. Elas aparecem no ciclo auxiliar, não no principal.

P: A lavoura mostra "Nenhum ciclo cadastrado".
R: As operações dependem de um ciclo. Crie o ano-safra e o ciclo em Produção → Planejamento → Safras e Ciclos. O ano-safra vale para a conta toda; cada ciclo é de uma fazenda.

P: No Proprietário / Locador do arrendamento não aparece ninguém.
R: Só aparecem as pessoas com a subcategoria Arrendante. Cadastre (ou edite) o dono da terra em Pessoas e Entidades com essa subcategoria e volte ao arrendamento.

P: Digitei 600 na área arrendada e ficou 6,00.
R: A área conta os centavos. Para 600 ha, digite 60000.

P: Cadastrei o arrendamento, mas não vejo as parcelas.
R: As parcelas são geradas à parte. Abra Comercial & Logística → Comercialização → Contratos de Arrendamento, clique em Gerar por Safra e depois em Gerar. Elas aparecem na aba Pagamentos.

P: O arrendamento é pago em reais. Onde pago?
R: Escolha Valor em reais na forma de pagamento. As parcelas vão para Financeiro → Contas a Pagar / Receber → Contas a Pagar, e você paga pela baixa ali.

P: Salvei a conta bancária e não apareceu a janela de Confirmar.
R: É normal: a conta bancária pode gravar direto. Confira se ela apareceu na lista.

P: No cadastro da máquina, digitei 2022 no ano e apareceu 2.022.
R: É só a exibição do campo, que usa separador de milhar. O ano é gravado certo.

P: Quero trocar o combustível de uma bomba e não acho o Editar.
R: Hoje a bomba não pode ser editada nem excluída depois de criada; a lista só tem Movimentos. Confira os dados antes de salvar. Se precisar de correção, procure o suporte.

P: Tenho diesel no catálogo, mas a bomba mostra 0 L.
R: O saldo da bomba vem do estoque do combustível na fazenda da bomba. Na implantação, lance o diesel que já estava no tanque em Comercial & Logística → Relatórios → Posição de Insumos → ± Movimentar → Ajuste de saldo / Inventário físico, escolhendo a fazenda da bomba. Depois disso, o combustível entra pela nota de compra.

P: Um insumo ficou com estoque negativo.
R: Houve saída (plantio, aplicação) sem a entrada correspondente. Lance a nota de compra do insumo ou faça um ajuste de estoque.

P: Entrei no Arato e só aparecem as cotações e as Certidões. Cadê o menu?
R: O seu usuário não está vinculado a nenhuma conta ou fazenda, ou você entrou com outro e-mail. Peça ao gestor para vincular o seu usuário em Configurações → Usuários → Usuários e Permissões, com um grupo de acesso, e confira se o e-mail do login é o mesmo do cadastro.

P: Troquei a senha e o Arato diz "E-mail ou senha incorretos".
R: Confira com qual e-mail você está cadastrado; muita gente tem dois e trocou a senha de um, mas entra com o outro. Se precisar, use Esqueceu a senha?.

# 2. Planejamento e lavoura

Este bloco cobre a safra no campo, do orçamento à colheita. Faça nesta ordem: orçamento da safra; tratamento de sementes e plantio; correção de solo e adubação; pulverizações e recomendações agronômicas; monitoramento de pragas e chuva; colheita e romaneios (com a correção de romaneio, se precisar); e, para as máquinas, o saldo inicial de combustível e os abastecimentos. Tudo aqui depende do ciclo criado em Safras e Ciclos e dos insumos cadastrados no catálogo.

## Montar o orçamento da safra

Onde fica: Produção → Planejamento → Planejamento de Safra

Para que serve: planejar quanto a safra vai gastar com sementes, adubo, defensivos, operações e arrendamento. Com o orçamento, o Arato calcula o custo por hectare, a margem e o ponto de equilíbrio, e depois compara com o realizado.

Antes de começar: o ano-safra e o ciclo criados.

Passo a passo:
1. Clique em Produção, no dock, depois em Planejamento e em Planejamento de Safra.
2. Escolha o ano-safra.
3. Escolha o ciclo.
4. Se a tela mostrar "Nenhum orçamento para este ciclo", clique em Criar Orçamento.
5. Dê um nome ao orçamento.
6. Informe a área total, contando os centavos (para 2.400 ha, digite 240000).
7. Informe a produtividade esperada (sc/ha) e o preço de referência por saca (o preço conta os centavos). O Arato já mostra a receita esperada.
8. Clique em Criar Orçamento.
9. Para lançar um custo, clique em + Item.
10. Escolha a categoria (por exemplo, sementes, defensivos ou arrendamento).
11. Descreva o item.
12. Informe a quantidade, a unidade e o valor unitário. O custo pode ser por quilo, por saca ou por hectare (quantidade = hectares e valor = custo por hectare).
13. Clique em Adicionar Item.
14. Repita os passos 9 a 13 para cada item da safra.

O que acontece depois: o Arato soma os itens por categoria e mostra o TOTAL GERAL e o custo por hectare. No alto aparecem os indicadores: Margem Líquida, Deduções Fiscais (Funrural e SENAR) e Ponto de Equilíbrio (quantas sacas por hectare você precisa colher para pagar os custos).

Cuidados:
- Área, preço e valor unitário contam os centavos. Produtividade e quantidade não.
- Lance o arrendamento como item do orçamento (categoria Arrendamento, em sacas e preço da saca) para que ele entre no custo.

## Comparar planejado × realizado

Onde fica: Produção → Planejamento → Orçamento Planejado × Realizado (ou a aba Planejado × Realizado dentro do Planejamento de Safra)

Para que serve: comparar o orçamento com o que já foi lançado nas operações de campo, nas compras e no financeiro.

Antes de começar: o orçamento do ciclo criado.

Passo a passo:
1. Abra o Planejamento de Safra, escolha o ano-safra e o ciclo.
2. Clique na aba Planejado × Realizado.
3. Compare, por categoria, o valor orçado com o valor realizado.

O que acontece depois: nada é alterado; é uma tela de consulta, atualizada conforme você lança operações, notas e pagamentos.

## Registrar uma ordem de tratamento de sementes

Onde fica: Produção → Operações de Campo → Tratamento de Sementes

Para que serve: a ordem de tratamento organiza o serviço da tratadora: qual semente, quantas sacas e quais produtos, com a dose de cada um.

Antes de começar: o ciclo criado e a semente cadastrada no catálogo de insumos, com estoque.

Passo a passo:
1. No seletor do alto da tela, confira a fazenda.
2. Clique em Produção, no dock, depois em Operações de Campo e em Tratamento de Sementes.
3. Veja as ordens separadas por situação: Planejadas, em tratamento e Concluídas.
4. Clique em + Nova Ordem.
5. Escolha o ano-safra e o ciclo.
6. A data prevista já vem com o dia de hoje; ajuste se precisar. Informe a cultivar.
7. Escolha a semente do estoque e o depósito de origem.
8. Informe a quantidade, em sacas.
9. Nos produtos do tratamento, escolha a categoria, o produto e a dose por 100 kg de semente (Dose/100kg). Por exemplo, um inoculante a 200 mL por 100 kg.
10. Se quiser, informe o operador e a tratadora.
11. Clique em Criar Ordem.

O que acontece depois: a ordem aparece em Planejadas. Quando a tratadora começar e terminar o serviço, atualize a situação da ordem. Como fazer essa atualização e se a ordem baixa estoque: Não verificado nas aulas. A baixa da semente com certeza acontece no registro do plantio.

Cuidados:
- O ciclo segue a fazenda escolhida no seletor do alto da tela. Se o ciclo da sua fazenda não aparece, troque a fazenda ali primeiro.
- No campo Dose/100kg, digitar tecla por tecla pode travar em um dígito antes da vírgula (200 vira 2,000). Contorno: cole o valor no campo (por exemplo, copie 200 e cole); colado, ele fica 200,000. Confira o valor antes de criar a ordem.

## Registrar o plantio

Onde fica: Produção → Operações de Campo → Plantio

Para que serve: registrar o plantio de cada talhão. Ao registrar, o Arato baixa a semente do estoque e lança o custo no talhão.

Antes de começar: o ciclo criado com os talhões e a semente cadastrada no catálogo de insumos, com estoque.

Passo a passo:
1. Clique em Produção, no dock, depois em Operações de Campo e em Plantio.
2. Clique em + Registrar Plantio.
3. Escolha a fazenda, o ano-safra, o ciclo e o talhão.
4. Escolha a semente do estoque. O Arato mostra quanto tem no depósito.
5. Informe a cultivar e a dose (kg/ha).
6. Informe a área plantada e a data do plantio.
7. Informe a projeção: colheita prevista, produtividade esperada e preço.
8. Leia o aviso de estoque: ao salvar, a semente é baixada pelo custo médio.
9. Clique em Registrar e baixar estoque.
10. Repita para cada talhão.

O que acontece depois: o plantio aparece na lista. A semente é baixada do estoque pelo custo médio (dose × área) e o custo vai para o talhão e o ciclo. Nenhuma conta a pagar é criada aqui: a conta a pagar nasce na nota de compra da semente.

Cuidados:
- Se a semente não tiver entrada (nota ou saldo inicial), o estoque fica negativo.
- Lance um plantio por talhão.

## Registrar a correção de solo

Onde fica: Produção → Operações de Campo → Correção de Solo

Para que serve: registrar aplicações de calcário, gesso, micronutrientes, orgânicos e outros corretivos. O Arato baixa o produto do estoque pelo custo médio e lança o custo no talhão.

Antes de começar: o ciclo criado e o corretivo cadastrado no catálogo de insumos, com estoque.

Passo a passo:
1. Clique em Produção, no dock, depois em Operações de Campo e em Correção de Solo.
2. Clique em + Registrar Aplicação.
3. Escolha a fazenda, o ano-safra, o ciclo e o talhão.
4. Escolha a finalidade: calcário, gesso, micronutrientes, orgânico ou outros.
5. Informe a área e a data da aplicação.
6. Escolha o produto do estoque e informe a dose, em toneladas por hectare (por exemplo, 2 t/ha de calcário). O Arato calcula o total.
7. Clique em Registrar e baixar estoque.

O que acontece depois: a correção aparece na lista, o corretivo é baixado do estoque pelo custo médio e o custo vai para o talhão.

Cuidados:
- Nesta tela, área e dose aceitam o número direto, sem contar os centavos (1200 = 1.200 ha; 2 = 2 t/ha).
- A unidade da dose precisa combinar com a unidade de estoque do insumo (calcário cadastrado em toneladas para dose em t/ha).

## Registrar a adubação de base

Onde fica: Produção → Operações de Campo → Adubação de Base

Para que serve: registrar a adubação do talhão. O Arato baixa o fertilizante do estoque pelo custo médio e lança o custo no talhão.

Antes de começar: o ciclo criado e o fertilizante cadastrado no catálogo de insumos, com estoque.

Passo a passo:
1. Clique em Produção, no dock, depois em Operações de Campo e em Adubação de Base.
2. Clique em + Registrar Aplicação.
3. Escolha a fazenda, o ano-safra, o ciclo e o talhão.
4. Escolha a modalidade: convencional, no sulco, a lanço, foliar ou fertirrigação.
5. Informe a área e a data.
6. Escolha o fertilizante do estoque e a dose, em quilos por hectare.
7. Se usar mais de um produto, clique em Adicionar fertilizante e repita o passo 6.
8. Clique em Registrar e baixar estoque.

O que acontece depois: a adubação aparece na lista, o fertilizante é baixado do estoque e o custo vai para o talhão.

Cuidados:
- Área e dose aceitam o número direto, sem contar os centavos.

## Registrar uma pulverização terrestre

Onde fica: Produção → Operações de Campo → Pulverização Terrestre

Para que serve: registrar a aplicação feita com o pulverizador da fazenda, com os talhões, os produtos e as doses. O Arato calcula o custo por hectare e baixa os produtos do estoque.

Antes de começar: o ciclo criado e os defensivos cadastrados no catálogo de insumos, com estoque.

Passo a passo:
1. Clique em Produção, no dock, depois em Operações de Campo e em Pulverização Terrestre.
2. Clique em + Registrar Aplicação.
3. Escolha a fazenda, o ano-safra e o ciclo.
4. Marque os talhões aplicados.
5. Escolha o tipo de aplicação (herbicida, fungicida etc.), se é pré ou pós-emergência e o estádio da cultura.
6. Informe a área aplicada e a data.
7. Se quiser, informe a calda: capacidade do tanque, vazão por hectare e número de tanques.
8. Nos produtos, escolha cada um do estoque e informe a dose por hectare (por exemplo, 2 L/ha). O Arato calcula o total e o custo.
9. Clique em Registrar e baixar estoque.

O que acontece depois: a pulverização aparece na lista, os produtos são baixados do estoque e o custo vai para os talhões do ciclo.

Cuidados:
- Confira se a quantidade total (dose × área) cabe no estoque. Se não houver entrada suficiente, o estoque fica negativo.

## Registrar uma aplicação aérea (avião ou drone)

Onde fica: Produção → Operações de Campo → Aplicação Aérea

Para que serve: registrar a aplicação feita por avião agrícola ou drone, com a empresa aplicadora, os produtos, a calda, o custo do serviço e a documentação.

Antes de começar: o ciclo criado.

Passo a passo:
1. Clique em Produção, no dock, depois em Operações de Campo e em Aplicação Aérea.
2. Escolha a fazenda.
3. Clique em + Nova Aplicação.
4. Escolha o tipo de aeronave: Avião Agrícola ou drone.
5. Escolha o ciclo, a data e o tipo de aplicação (por exemplo, fungicida).
6. Informe a empresa aplicadora e, se tiver, o modelo da aeronave ou do drone e o operador.
7. Marque os talhões aplicados.
8. Informe os produtos e a dose por hectare. Se o produto não estiver no estoque, escreva o nome dele.
9. Informe o volume de calda (L/ha) e o custo do serviço por hectare.
10. Mais abaixo, preencha, se quiser, as condições do tempo e a documentação: a ART do agrônomo e o certificado da empresa de aviação.
11. Clique em Registrar Aplicação.

O que acontece depois: a aplicação aérea aparece na lista, com o custo do serviço por hectare. Se a aplicação aérea baixa do estoque os produtos escolhidos do catálogo: Não verificado nas aulas (na aula o produto foi escrito pelo nome).

## Registrar uma recomendação agronômica

Onde fica: Produção → Monitoramento → Recomendações Agronômicas

Para que serve: registrar a receita do agrônomo para uma operação, com os talhões, os produtos, as doses e as condições mínimas de aplicação. Depois, a equipe de campo executa a recomendação pelo Modo Campo.

Antes de começar: o ciclo criado e os insumos cadastrados.

Passo a passo:
1. Clique em Produção, no dock, depois em Monitoramento e em Recomendações Agronômicas.
2. No alto, veja as recomendações Pendentes, em execução e Concluídas.
3. Clique em + Nova Recomendação.
4. Escolha o tipo de operação (por exemplo, Pulverização).
5. Escolha o ano-safra e o ciclo.
6. Informe o período previsto para a aplicação.
7. Informe o agrônomo responsável, com o CREA ou a ART.
8. Clique em Próximo.
9. Escolha o talhão. O Arato já traz a área.
10. Clique em Próximo.
11. Nos produtos, escolha o insumo do estoque, a dose e a unidade. Se quiser, informe a capacidade do tanque e a vazão.
12. Clique em Próximo.
13. Informe as condições mínimas: bico, vazão, pressão, velocidade, vento, umidade e temperatura.
14. Clique em Salvar Recomendação.

O que acontece depois: a recomendação aparece como Pendente. No celular, o Modo Campo mostra a recomendação para o operador marcar o início e a conclusão, e as condições aparecem para ele no campo. Ela também pode ser vinculada a um registro de monitoramento de pragas.

Cuidados:
- O uso do Modo Campo no celular (início e conclusão pelo operador): Não verificado nas aulas.

## Registrar o monitoramento de pragas, doenças e plantas daninhas

Onde fica: Produção → Monitoramento → Pragas & Doenças

Para que serve: guardar o histórico do que foi visto em cada talhão, para o agrônomo decidir a aplicação com base no campo.

Antes de começar: o ciclo criado com os talhões.

Passo a passo:
1. Clique em Produção, no dock, depois em Monitoramento e em Pragas & Doenças.
2. O histórico pode ser visto em Lista, no Mapa dos pontos ou no Relatório de Incidência.
3. Clique em + Novo Registro.
4. Escolha o talhão e o ciclo.
5. A data já vem com o dia de hoje. Escolha o tipo de ocorrência: Praga, doença ou planta daninha.
6. Escolha a ocorrência e o nível de infestação (por exemplo, Médio), comparado ao nível de controle.
7. Se quiser, informe o percentual de plantas afetadas e o estádio da cultura.
8. No celular, use Capturar GPS para gravar as coordenadas do ponto e tire até três fotos de campo.
9. Informe a ação recomendada. Se já houver uma recomendação agronômica para o caso, vincule-a aqui.
10. Clique em Salvar Registro.

O que acontece depois: o registro aparece no histórico do talhão, na lista, no mapa e no relatório de incidência.

Cuidados:
- Se duas fazendas têm ciclo da mesma cultura na mesma safra, a lista de ciclos pode mostrar o mesmo nome duas vezes, sem a fazenda. Confira a fazenda do talhão escolhido para identificar o ciclo certo.
- A captura de GPS e as fotos pelo celular: Não verificado nas aulas.

## Lançar a chuva (pluviometria)

Onde fica: Produção → Monitoramento → Pluviometria

Para que serve: registrar as leituras de chuva do pluviômetro e consultar os dados climáticos da fazenda.

Passo a passo:
1. Clique em Produção, no dock, depois em Monitoramento e em Pluviometria.
2. A primeira aba (Dados Climáticos) busca os dados de clima pela internet, a partir das coordenadas da fazenda. Para lançar o seu pluviômetro, clique em Leituras Manuais.
3. Clique em + Lançar Leitura.
4. Informe a data, a hora da leitura e, se quiser, o talhão.
5. Informe a chuva em milímetros.
6. Em Fonte / Equipamento, escolha a fonte: Pluviômetro, Medição manual / estimativa ou Estação meteorológica.
7. Clique em Registrar Leitura.

O que acontece depois: a leitura aparece na lista e fica no histórico de chuvas da fazenda.

Cuidados:
- A aba Dados Climáticos pode mostrar "Erro ao buscar dados climáticos" quando a fazenda não tem coordenadas GPS ou quando o serviço de clima está fora do ar. O conteúdo dessa aba: Não verificado nas aulas.

## Abrir a colheita e lançar os romaneios

Onde fica: Produção → Colheita → Colheita

Para que serve: a colheita é aberta por talhão, e cada caminhão que chega ao armazém vira um romaneio, com a pesagem e a classificação. O Arato soma as sacas, calcula a produtividade e dá entrada dos grãos no estoque.

Antes de começar: o ciclo com os talhões, o produto agrícola ligado à cultura e um depósito do tipo armazém ou silo para receber os grãos.

Passo a passo:
1. Clique em Produção, no dock, depois em Colheita e de novo em Colheita.
2. Clique em + Nova Colheita.
3. Escolha a fazenda, o ano-safra, o ciclo e o talhão.
4. Em Produto, escolha o grão na lista Produtos cadastrados.
5. Informe a cultivar e a área colhida, contando os centavos (para 1.200 ha, digite 120000).
6. Informe a data e o armazém de destino.
7. Clique em Criar Colheita.
8. A colheita aparece como Aguardando pesagem. Para lançar o primeiro caminhão, clique em + 1º Romaneio.
9. Informe o número do ticket, a placa, o motorista e a data.
10. Na pesagem, informe o Peso Bruto (kg) e a tara do caminhão. O Arato calcula o peso líquido e as sacas.
11. Em Classificação do Grão, confira umidade, impureza e avariados. O Arato traz o padrão e aplica os descontos sozinho. Se a balança do armazém mediu outro valor, ajuste.
12. Confira o depósito e clique em Confirmar Entrada no Estoque.
13. Para cada novo caminhão, clique em + Romaneio no card da colheita e repita os passos 9 a 12.

O que acontece depois: cada romaneio confirmado dá entrada dos grãos no estoque do depósito escolhido. O card da colheita mostra o peso, as sacas e as sacas por hectare até o momento. Os romaneios também aparecem em Produção → Colheita → Romaneios de Produção, com o ticket, a placa, o peso e a situação.

Cuidados:
- O campo Produto pode abrir já marcado com o nome do grão da lista de classificação padrão, que não vale. Se aparecer "Escolha o produto (grão) em Produtos cadastrados", escolha o mesmo grão no grupo Produtos cadastrados.
- A área colhida conta os centavos.
- Lance os romaneios de dentro da colheita (+ Romaneio). Um romaneio lançado solto, fora da colheita, não fica ligado ao talhão, e o DRE e a produtividade não o enxergam.
- Romaneio confirmado fica só para leitura. Para corrigir, use a rotina Corrigir um romaneio lançado errado.
- A tela Produção → Colheita → Classificação de Grãos (padrões de classificação): Não verificado nas aulas.

## Finalizar a colheita do talhão

Onde fica: Produção → Colheita → Colheita → botão Finalizar no card da colheita

Para que serve: fechar a colheita quando o talhão terminar, para o Arato fechar a produtividade do talhão.

Antes de começar: todos os romaneios do talhão lançados e confirmados.

Passo a passo:
1. Abra Produção → Colheita → Colheita.
2. No card da colheita do talhão, clique em Finalizar.
3. Confira as informações e confirme.

O que acontece depois: o Arato fecha a produtividade do talhão. A entrada dos grãos no estoque já foi feita pelos romaneios, e a janela do Finalizar avisa isso.

Cuidados:
- Só finalize quando o último caminhão do talhão tiver sido lançado.
- Os detalhes da janela de finalização e se dá para reabrir uma colheita finalizada: Não verificado nas aulas (o botão foi apenas mostrado).

## Corrigir um romaneio lançado errado (estornar romaneio)

Onde fica: Produção → Colheita → Romaneios de Produção

Para que serve: corrigir ou excluir um romaneio que já foi confirmado com algum erro (peso, talhão, ciclo).

Antes de começar: o romaneio confirmado que você quer corrigir.

Passo a passo:
1. Clique em Produção, no dock, depois em Colheita e em Romaneios de Produção.
2. Encontre o romaneio errado (pelo ticket, placa ou sacas) e clique em Abrir.
3. O romaneio confirmado fica só para leitura. Clique em ↩ Estornar entrada.
4. Na janela Estornar romaneio, clique em Estornar.
5. O romaneio volta para Em Pesagem (rascunho) e os campos ficam liberados.
6. Se o erro for de digitação: corrija o campo errado, como o Peso Bruto, e clique em Confirmar Entrada no Estoque de novo.
7. Se o romaneio não devia existir: clique em Fechar e, na lista, clique no ✕ da linha para excluir. Confirme.

O que acontece depois: o estorno tira a carga do estoque. Corrigido e confirmado de novo, o romaneio entra com os valores certos. Excluído, ele sai da lista. Em qualquer caso, o estoque volta a ficar certo. Os outros romaneios não são afetados.

Cuidados:
- Romaneio confirmado não se apaga direto: primeiro estorne a entrada, depois corrija ou exclua.
- O botão Estornar só desfaz a entrada; a exclusão é o ✕ da linha, depois.

## Lançar o saldo inicial de combustível (ajuste de estoque)

Onde fica: Comercial & Logística → Relatórios → Posição de Insumos → ± Movimentar

Para que serve: informar o combustível que já estava no tanque quando a fazenda começou a usar o Arato. Como esse diesel não entrou por uma nota lançada no sistema, ele é lançado como ajuste de estoque (saldo de implantação), e não como compra. O mesmo caminho serve para corrigir uma contagem física de qualquer insumo.

Antes de começar: a bomba ou tanque cadastrado, com o combustível vinculado.

Passo a passo:
1. Clique em Comercial & Logística, no dock, depois em Relatórios e em Posição de Insumos.
2. No alto da tela, escolha a fazenda onde fica a bomba.
3. Clique em ± Movimentar.
4. Em Item, escolha o combustível ligado à bomba.
5. Em Tipo, escolha Ajuste de saldo. Em Motivo, escolha Inventário físico.
6. Em Novo saldo, informe a quantidade medida no tanque, com o número direto (4000 = 4.000 litros). A faixa amarela mostra o saldo de antes, o de depois e a diferença.
7. Em Justificativa, escreva de onde veio o número (por exemplo, saldo inicial medido na implantação).
8. Clique em Registrar Ajuste e confirme.

O que acontece depois: o ajuste fica gravado no extrato do item (com a justificativa, para auditoria), a Posição de Insumos é atualizada e a bomba passa a mostrar o saldo na tela de Abastecimento de Máquinas.

Cuidados:
- A justificativa é obrigatória.
- Escolha a fazenda da bomba no alto da tela; o saldo da bomba vem do estoque dessa fazenda.
- Use o ajuste só para o saldo de implantação ou para corrigir uma contagem física. Combustível comprado entra pela nota fiscal do fornecedor.

## Registrar o abastecimento de uma máquina

Onde fica: Produção → Máquinas → Abastecimento de Máquinas

Para que serve: registrar cada abastecimento, ligando o custo do combustível à máquina e à lavoura e baixando o estoque da bomba.

Antes de começar: a máquina cadastrada com Consome combustível marcado, a bomba com saldo e o ciclo criado.

Passo a passo:
1. Clique em Produção, no dock, depois em Máquinas e em Abastecimento de Máquinas.
2. No alto, confira as bombas e tanques com o saldo atual.
3. Clique em Registrar Abastecimento.
4. Em Bomba / Tanque, escolha de onde saiu o combustível.
5. Em Destino, deixe Máquina e escolha a máquina abastecida.
6. Em Safra / Ciclo, escolha a lavoura a que o combustível pertence.
7. Informe a data, a quantidade (litros) e o valor por litro.
8. Se quiser, informe o horímetro. O Valor Total é calculado sozinho.
9. Clique em Confirmar Abastecimento.

O que acontece depois: o abastecimento é salvo, o saldo da bomba cai na quantidade abastecida e o custo do diesel fica ligado à máquina e ao ciclo. Com bomba interna, o custo vem do estoque e nenhuma conta a pagar nova é criada.

Cuidados:
- Digite o valor por litro com vírgula (6,20 fica 6,2000). Sem a vírgula, o número é lido errado (no teste, o valor sem vírgula virou 62.000). Confira o Valor Total antes de confirmar.
- A quantidade e o horímetro entram como número direto (300 = 300,00 litros; 1310 = 1.310 h).
- O horímetro é opcional, mas ajuda no controle de manutenção.
- Manutenções e Custos por Máquina (Produção → Máquinas): Não verificado nas aulas.

## Perguntas frequentes

P: Como monto o orçamento se o ciclo ainda não tem nenhum?
R: Em Produção → Planejamento → Planejamento de Safra, escolha o ano-safra e o ciclo e clique em Criar Orçamento. Depois lance cada custo com + Item e Adicionar Item.

P: O que é o ponto de equilíbrio do orçamento?
R: É quantas sacas por hectare você precisa colher para pagar os custos orçados, já descontando Funrural e SENAR.

P: Registrei o plantio e não apareceu conta a pagar.
R: É esperado. O plantio só baixa a semente do estoque e lança o custo no talhão. A conta a pagar nasce na nota de compra da semente.

P: No tratamento de sementes, o ciclo da minha fazenda não aparece.
R: O ciclo segue a fazenda escolhida no seletor do alto da tela. Escolha a sua fazenda ali primeiro.

P: Digito 200 na Dose/100kg do tratamento e aparece 2,000.
R: O campo trava ao digitar tecla por tecla. Cole o valor no campo (copie 200 e cole): ele fica 200,000. Confira antes de criar a ordem.

P: O produto da aplicação aérea não está no meu estoque. Posso lançar?
R: Sim. Na aplicação aérea, você pode escrever o nome do produto quando ele não estiver no estoque.

P: No monitoramento de pragas aparecem dois ciclos com o mesmo nome. Qual é o meu?
R: Quando duas fazendas têm ciclo da mesma cultura na mesma safra, a lista não mostra a fazenda. Confira pelo talhão escolhido, que pertence a uma fazenda só.

P: A aba Dados Climáticos mostra "Erro ao buscar dados climáticos".
R: Acontece quando a fazenda não tem coordenadas GPS ou o serviço de clima está fora do ar. As leituras do seu pluviômetro você lança na aba Leituras Manuais, que funciona independente disso.

P: Cliquei em Criar Colheita e apareceu "Escolha o produto (grão) em Produtos cadastrados".
R: O campo Produto veio marcado com o grão da lista de classificação padrão, que não vale. Abra o campo e escolha o mesmo grão no grupo Produtos cadastrados.

P: Lancei romaneio pela tela de romaneios e o DRE mostra produção zero.
R: O romaneio solto não fica ligado à colheita do talhão. Lance a colheita em Produção → Colheita → Colheita, com ciclo e talhão, e use + Romaneio dentro dela.

P: Lancei um romaneio errado e ele já está confirmado. Como apago?
R: Em Produção → Colheita → Romaneios de Produção, clique em Abrir, depois em ↩ Estornar entrada e em Estornar. As sacas saem do estoque e o romaneio volta para Em Pesagem. Aí corrija e confirme de novo, ou feche e exclua pelo ✕ da linha.

P: Quando clico em Finalizar a colheita?
R: Quando o último caminhão do talhão tiver sido lançado. A entrada no estoque já é feita por cada romaneio; o Finalizar fecha a produtividade do talhão.

P: Como informo o diesel que já estava no tanque quando comecei a usar o Arato?
R: Por ajuste de estoque: Comercial & Logística → Relatórios → Posição de Insumos, escolha a fazenda da bomba, ± Movimentar, Tipo Ajuste de saldo, Motivo Inventário físico, informe o Novo saldo e a justificativa, e Registrar Ajuste. Não lance como compra.

P: Digitei o valor do litro e o total do abastecimento ficou enorme.
R: Digite o valor por litro com vírgula (6,20). Sem vírgula, o número é lido errado. Confira o Valor Total antes de clicar em Confirmar Abastecimento.

P: O abastecimento da bomba da fazenda gera conta a pagar?
R: Não. Com bomba interna, o custo vem do estoque de combustível; a conta a pagar nasceu na nota de compra do diesel.

# 3. Compras, notas e estoque

Este bloco cobre o caminho dos insumos dentro da fazenda: o pedido de compra, a nota do fornecedor (digitada ou por XML), a conversão de unidade, a classificação automática, a devolução, o Kardex, a transferência entre fazendas e os relatórios de controle do estoque. Faça nesta ordem: primeiro o pedido, depois a nota que dá entrada no estoque, e só então use os relatórios para conferir.

## Pedido de compra

Onde fica: Comercial & Logística → Pedido de Compras.

Para que serve: registrar o que foi negociado com o fornecedor (produto, quantidade, preço e vencimento) antes de a nota chegar. Assim você sabe o que já foi comprado e o que ainda falta chegar.

Antes de começar:
- A fazenda, o ano-safra e a operação gerencial da compra precisam estar cadastrados.
- O insumo precisa existir no catálogo de insumos (Cadastros → Cadastros — Agrícola → Catálogo de Insumos).
- O fornecedor pode ser cadastrado na hora, dentro do próprio pedido.

Passo a passo:
1. No dock, clique em Comercial & Logística e depois em Pedido de Compras.
2. Use os filtros do topo se quiser separar os pedidos por safra, situação e moeda.
3. Clique em + Novo Pedido.
4. Escolha a fazenda e a operação gerencial. A operação diz em que conta o custo vai cair (por exemplo, Compra de Defensivos).
5. Escolha o ano-safra. A data de registro já vem com o dia de hoje. Se quiser, informe o vencimento.
6. Em Status, deixe Rascunho enquanto ainda está negociando e marque Aprovado quando o pedido for fechado.
7. Escolha o fornecedor. Se ele ainda não estiver cadastrado, clique em + Cadastrar novo.
8. Na janela Cadastrar Fornecedor, informe o nome e, se tiver, o CNPJ e o contato. Clique em Salvar e Usar no Pedido.
9. Escolha o meio de pagamento (boleto, por exemplo).
10. Nos itens, escolha o insumo do estoque, a quantidade e o valor unitário. O Arato calcula o total.
11. Se precisar, preencha as outras abas, que são opcionais: descontos e juros, datas e local de entrega, cobrança e observação.
12. Confira tudo e clique em Criar Pedido.

O que acontece depois: o pedido aparece na lista com a situação escolhida (Rascunho ou Aprovado). Quando a nota do fornecedor chegar, você vincula a nota a este pedido (veja a rotina "Nota de fornecedor digitada"), e o relatório de Pedidos de Compra passa a mostrar o que foi atendido e o saldo.

Cuidados:
- No valor unitário, digite com vírgula: 32,50 fica R$ 32,50. Sem a vírgula, 3250 vira 3.250.
- O vencimento pode ser digitado só com números (por exemplo, 10012027 para 10/01/2027).
- Ao cadastrar o fornecedor pelo pedido, informe o CNPJ sempre que tiver. Um fornecedor criado sem CNPJ pode acabar duplicado mais tarde, quando a nota dele for importada por XML (o XML procura o fornecedor pelo CNPJ).

## Nota de fornecedor digitada

Onde fica: Documentos Fiscais → Entradas → Notas de Fornecedores.

Para que serve: lançar a nota fiscal de compra. Ao processar a nota, o Arato dá entrada dos produtos no estoque com o custo da compra e lança a conta a pagar.

Antes de começar:
- Os insumos da nota precisam existir no catálogo de insumos.
- O depósito onde o produto vai entrar precisa estar cadastrado (Cadastros → Cadastros — Agrícola → Depósitos & Armazéns).
- A operação gerencial, o produtor, o ano-safra e o ciclo precisam estar cadastrados.
- Se a compra teve pedido, tenha o pedido lançado (veja "Pedido de compra").

Passo a passo:
1. No dock, clique em Documentos Fiscais, depois em Entradas e em Notas de Fornecedores. Aqui ficam todas as notas: lançadas à mão, importadas por XML ou buscadas pela SIEG.
2. Clique em + Nova NF de Produtos.
3. Em Como lançar, escolha a forma: manual, XML, chave de acesso ou SIEG. Para digitar, escolha manual.
4. Em Tipo de Entrada, deixe Insumos e Combustíveis, para a nota dar entrada no estoque.
5. Se a compra teve pedido, vincule o pedido. O Arato traz o fornecedor, a safra e o vencimento do pedido.
6. Informe o número e a série da nota, a data de emissão e a data de entrada.
7. Confira o emitente. Ele vem do pedido; se a nota não tiver pedido, escolha o fornecedor no cadastro.
8. Informe o Valor Produtos (o valor total dos produtos da nota).
9. Preencha o pagamento e a classificação: forma de pagamento, vencimento, operação gerencial, produtor, ano-safra e ciclo.
10. Clique em Próximo: Itens. Neste momento o Arato já salva a nota como rascunho.
11. Para cada item da nota, informe a descrição, associe o insumo do catálogo e informe a unidade, a quantidade e o valor unitário.
12. Escolha o depósito onde o produto vai entrar.
13. Confira o resumo: o total dos itens precisa bater com o valor da nota.
14. Clique em Processar NF e espere terminar.

O que acontece depois: a nota aparece na lista como Processada. Os produtos entram no estoque do depósito escolhido, com o custo da compra (confira em Comercial & Logística → Relatórios → Posição de Insumos ou no Kardex). A conta a pagar é lançada com a forma de pagamento e o vencimento informados, e o pedido vinculado é atualizado.

Cuidados:
- Depois de vincular o pedido, espere alguns segundos: o fornecedor, a safra, o vencimento e o emitente chegam um pouco depois. Só escolha o emitente no cadastro se ele não vier.
- Os itens do pedido não são copiados para a nota. Mesmo com o pedido vinculado, lance a descrição, associe o insumo e informe quantidade e valor de cada item.
- No Valor Produtos, digite com vírgula (por exemplo, 6500,00). No valor unitário do item, apague o conteúdo do campo antes de digitar, e use vírgula (32,50).
- O Processar NF mostra "Processando…" por alguns segundos, porque dá entrada no estoque, lança a conta a pagar e atualiza o pedido. Não feche a janela antes de terminar.
- Uma nota que ficou como rascunho (pendente) pode ser aberta pelo Abrir para continuar, ou excluída pelo ícone de lixeira.

## Nota de fornecedor por XML

Onde fica: Documentos Fiscais → Entradas → Notas de Fornecedores → + Nova NF de Produtos, com Como lançar em XML.

Para que serve: lançar a nota a partir do arquivo XML enviado pelo fornecedor. O Arato lê o arquivo e preenche o cabeçalho e os itens; você só confere, classifica e associa os produtos ao catálogo. Isso evita erros de digitação e guarda a chave de acesso da nota.

Antes de começar:
- Tenha o arquivo XML da nota no computador.
- Os insumos precisam existir no catálogo e o depósito precisa estar cadastrado.

Passo a passo:
1. No dock, clique em Documentos Fiscais → Entradas → Notas de Fornecedores.
2. Clique em + Nova NF de Produtos.
3. Em Como lançar, escolha XML e selecione o arquivo da nota.
4. Confira os campos preenchidos pelo Arato: número, datas, natureza da operação, nome e CNPJ do emitente, valor, vencimento e chave de acesso.
5. Em Emitente (Fornecedor), escolha o fornecedor no cadastro. Se ele ainda não existir, clique em Cadastro Fornecedor: o Arato cria o fornecedor com os dados do XML.
6. Complete o pagamento e a classificação: forma de pagamento, operação gerencial, produtor, ano-safra e ciclo.
7. Clique em Próximo: Itens. O Arato salva a nota como rascunho.
8. Os itens vieram do XML com descrição, unidade, quantidade e valor. Associe cada item ao insumo do catálogo.
9. Confira a conversão de unidade de cada item (veja os cuidados abaixo e a rotina "Conversão de unidade na entrada").
10. Escolha o depósito e confira se o total dos itens bate com o valor da nota.
11. Clique em Processar NF.

O que acontece depois: a nota aparece como Processada, com a chave de acesso guardada. O estoque e a conta a pagar são lançados como na nota digitada.

Cuidados:
- Se o Emitente (Fornecedor) ficar em branco, é porque o Arato não achou o fornecedor no cadastro pelo CNPJ. Escolha o fornecedor na lista ou use o botão Cadastro Fornecedor.
- Antes de clicar em Cadastro Fornecedor, procure o fornecedor pelo nome na lista. Se ele foi cadastrado antes sem CNPJ (por exemplo, pelo pedido de compra), o botão cria um segundo cadastro com o mesmo nome.
- O Arato sugere uma conversão pela unidade da nota. Se a nota vem em kg e o insumo do catálogo também é em kg, mas apareceu Kg → Ton marcado, troque para — sem conversão —. Senão a quantidade entra dividida por mil.

## Conversão de unidade na entrada

Onde fica: no passo de itens da nota de fornecedor (Documentos Fiscais → Entradas → Notas de Fornecedores → + Nova NF de Produtos → Próximo: Itens).

Para que serve: fazer a quantidade da nota entrar no estoque na unidade do cadastro. Se a semente está cadastrada em quilos e a nota vem em bags, sem a conversão o estoque entra errado, e o custo médio também.

Antes de começar:
- Saiba quanto pesa (ou quanto contém) cada embalagem da nota, por exemplo o peso de cada bag.

Passo a passo:
1. Lance a nota digitada ou por XML até o passo dos itens (Próximo: Itens).
2. Associe o item ao insumo do catálogo.
3. Repare no aviso que aparece quando a unidade da nota é diferente da unidade do cadastro, por exemplo "NF em BAG ≠ cadastro em kg".
4. Na conversão, escolha a opção da unidade da nota para a unidade do cadastro (por exemplo, Bag → Kg (manual)).
5. Informe o total na unidade do cadastro. Por exemplo, 50 bags de 40 kg são 2.000 kg.
6. Se o item é semente, informe também o lote e o peso de cada lote.
7. Escolha o depósito e clique em Processar NF.
8. Para conferir, abra o Kardex do insumo (Comercial & Logística → Relatórios → Kardex).

O que acontece depois: o estoque entra na unidade do cadastro, e o custo unitário é recalculado nessa unidade. No exemplo, 50 bags a R$ 240,00 entram como 2.000 kg a R$ 6,00 o quilo, o mesmo custo total.

Cuidados:
- Se você deixar — sem conversão — com unidades diferentes, a quantidade entra como se fosse a do cadastro: 50 bags entram como 50 kg, e o custo médio fica 40 vezes maior.
- A conversão vale para qualquer insumo, não só semente: confira sempre a unidade da nota e a do cadastro antes de processar.

## Regras de classificação automática

Onde fica: Documentos Fiscais → Classificação → Regras de Classificação Automática.

Para que serve: dizer ao Arato como classificar as notas que chegam pela SIEG. Pelo NCM, pelo fornecedor ou pela descrição do produto, o Arato sabe em que categoria a nota entra e já gera a conta a pagar.

Passo a passo:
1. No dock, clique em Documentos Fiscais → Classificação → Regras de Classificação Automática.
2. Se a lista estiver vazia, clique em Padrões Arato. Ele carrega as regras dos NCMs mais comuns do agronegócio (defensivos, fertilizantes, corretivos, sementes, combustíveis e peças), cada uma com o seu NCM e a sua categoria.
3. Para criar uma regra sua, clique em + Nova Regra.
4. Escolha o tipo de nota: produto ou serviço.
5. Dê um nome para a regra e informe os critérios (NCM, CNPJ do fornecedor, descrição do produto). Os critérios se somam: quanto mais critérios, mais específica a regra.
6. Na classificação de destino, escolha a categoria e, se quiser, a operação gerencial esperada, que serve para auditoria.
7. Clique em Criar Regra.

O que acontece depois: a regra aparece na lista com o número de vezes que foi aplicada. Nas notas de produto, a regra classifica a categoria da conta a pagar e manda a nota para Documentos Fiscais → Classificação → Pendências de Classificação, onde você completa o centro de custo e o insumo.

Cuidados:
- O botão Padrões Arato carrega as regras na hora, sem janela de confirmação. Se não queria alguma delas, exclua pela lista. Qualquer regra pode ser editada ou excluída.
- As regras agem sobre as notas que chegam pela SIEG. A SIEG é ligada em Comercial & Logística → Ligar / Desligar SIEG e precisa de uma chave contratada. A busca pela SIEG e a tela de Pendências de Classificação: Não verificado nas aulas.

## Devolução de compra ao fornecedor

Onde fica: Documentos Fiscais → Entradas → Notas de Fornecedores → Abrir (na nota original) → Ver Itens → Devolver.

Para que serve: devolver ao fornecedor parte ou toda a mercadoria de uma compra. A devolução tira o produto do estoque e gera uma conta a receber do fornecedor.

Antes de começar:
- A nota original de compra precisa estar lançada e processada no Arato.
- Tenha o número da nota de devolução, se ela já foi emitida em outro sistema.

Passo a passo:
1. No dock, clique em Documentos Fiscais → Entradas → Notas de Fornecedores.
2. Na nota original do fornecedor, clique em Abrir. A devolução sempre parte da nota original.
3. Clique em Ver Itens e depois em Devolver.
4. Escolha se a nota de devolução vai ser emitida pelo Arato, direto na SEFAZ, ou se já foi emitida em outro sistema (opção "Já emitida em outro sistema — só registrar").
5. Informe o número da nota de devolução, a data e o vencimento do crédito com o fornecedor.
6. Confira o CFOP (por exemplo, 5201 para devolução de compra dentro do estado).
7. Informe a quantidade devolvida de cada produto.
8. Clique em Registrar Devolução e espere terminar.

O que acontece depois: a devolução fica registrada, a quantidade devolvida sai do estoque (aparece como saída no Kardex) e é gerada uma conta a receber do fornecedor. A nota de devolução aparece em Documentos Fiscais → Painel de Notas, na aba de Nota de Devolução.

Cuidados:
- A opção de emitir a devolução pelo Arato direto na SEFAZ: Não verificado nas aulas. O que foi conferido é só o registro de uma devolução já emitida em outro sistema.

## Retornos recebidos

Onde fica: Documentos Fiscais → Entradas → Retornos Recebidos.

Para que serve: guardar as notas de retorno de mercadoria que a fazenda mandou para fora, por exemplo grãos mandados para um armazém ou uma máquina que foi para conserto.

Passo a passo:
1. No dock, clique em Documentos Fiscais → Entradas → Retornos Recebidos.
2. Consulte os retornos já registrados.

O que acontece depois: o retorno volta para o estoque ligado à remessa de origem, sem gerar conta a pagar.

Cuidados:
- Só aparecem para retorno as remessas com nota autorizada pela SEFAZ. Uma remessa ainda em rascunho não aparece em "Remessas aguardando retorno".
- O lançamento de um retorno: Não verificado nas aulas (veja "Retorno de armazém" no bloco 4).

## Notas próprias

Onde fica: Documentos Fiscais → Entradas → Notas Próprias.

Para que serve: arquivar no Arato as notas que a própria fazenda emitiu fora do sistema.

Passo a passo:
1. No dock, clique em Documentos Fiscais → Entradas → Notas Próprias.
2. Clique em + Nova Nota Própria.
3. Lance a nota digitando, pelo XML ou pela chave de acesso.
4. Se a nota movimenta o estoque, marque essa opção para o Arato dar baixa nos itens.

O que acontece depois: a nota fica arquivada. Se marcada para movimentar o estoque, os itens são baixados. A nota própria nunca gera conta a pagar nem a receber.

Cuidados:
- O preenchimento completo de uma nota própria: Não verificado nas aulas (a tela foi só apresentada).

## Kardex (ficha de estoque)

Onde fica: Comercial & Logística → Relatórios → Kardex (Ficha de Estoque).

Para que serve: ver cada entrada e saída de um produto no período, com a origem, o documento, o saldo, o custo médio e o valor total depois de cada movimento.

Passo a passo:
1. No dock, clique em Comercial & Logística → Relatórios → Kardex.
2. Escolha o produto e o período. Se quiser, filtre por depósito.
3. Clique em Gerar Kardex.
4. Leia as linhas: cada uma é um movimento (saldo inicial do cadastro, nota de entrada, ajuste de inventário, abastecimento, consumo nas operações, devolução), com a origem e o documento.
5. À direita, confira o saldo, o custo médio e o valor total depois de cada movimento.

O que acontece depois: nada é gravado; é só consulta. O saldo final do Kardex fecha com a Posição de Insumos.

Cuidados:
- Se uma saída foi lançada sem saldo, o Kardex mostra o saldo negativo e o custo dessa saída. Saldo negativo quer dizer que houve saída (plantio, aplicação, abastecimento) sem a entrada correspondente: lance a nota de entrada que falta ou faça o ajuste de estoque em Comercial & Logística → Relatórios → Posição de Insumos.

## Transferência entre fazendas

Onde fica: Comercial & Logística → Estoque → Transferência entre Fazendas.

Para que serve: mandar insumos do depósito de uma fazenda para o depósito de outra, com a nota de remessa.

Antes de começar:
- As duas fazendas e os seus depósitos precisam estar cadastrados, com os dados fiscais no cadastro de cada fazenda.
- O insumo precisa ter saldo no depósito de origem.

Passo a passo:
1. No dock, clique em Comercial & Logística → Estoque → Transferência entre Fazendas.
2. Clique em + Nova Transferência.
3. Escolha a fazenda e o depósito de origem, e a fazenda e o depósito de destino. Os dados fiscais vêm do cadastro de cada fazenda.
4. Confira a data e o CFOP da remessa (por exemplo, 5152, para mercadoria adquirida de terceiros).
5. Nos itens, escolha o insumo, a quantidade e o custo unitário. O campo "Neste depósito" mostra o saldo do insumo na origem, e o custo médio vem sozinho.
6. Clique em Salvar Transferência.
7. Para a mercadoria realmente sair da origem e entrar no destino, clique em Emitir NF na linha da transferência (emite a nota de remessa).
8. Se precisar desfazer, clique em Cancelar na linha da transferência.

O que acontece depois: ao salvar, a transferência fica como Rascunho e o estoque ainda não muda. Segundo a tela, o estoque só sai da origem e entra no destino ao Emitir NF. A emissão da nota de remessa e a movimentação do estoque: Não verificado nas aulas.

Cuidados:
- "Salvei a transferência e o estoque não mudou" é o comportamento normal: o rascunho não movimenta o estoque.
- Uma transferência cancelada continua na lista, marcada como cancelada.

## Rastreabilidade do item

Onde fica: Comercial & Logística → Relatórios → Rastreabilidade do Item.

Para que serve: mostrar de onde um insumo veio (nota, fornecedor, depósito) e para onde foi (consumos, transferências), e o saldo por depósito.

Passo a passo:
1. No dock, clique em Comercial & Logística → Relatórios → Rastreabilidade do Item.
2. Escolha o insumo e o período.
3. Leia o caminho: as entradas (por exemplo, a nota do fornecedor no depósito) e as saídas (por exemplo, o consumo de uma adubação).
4. Confira o saldo por depósito.

O que acontece depois: nada é gravado; é só consulta.

Cuidados:
- Um número negativo em vermelho no saldo por depósito mostra uma saída lançada num depósito que não tinha o produto, ou uma saída "Sem depósito". É o sinal para revisar aquele lançamento.

## Auditor Fiscal × Físico

Onde fica: Comercial & Logística → Relatórios → Auditor Fiscal × Físico.

Para que serve: comparar o fiscal (as notas de entrada) com o físico (o saldo do sistema) de cada item, para achar diferenças.

Passo a passo:
1. No dock, clique em Comercial & Logística → Relatórios → Auditor Fiscal × Físico.
2. Escolha a fazenda.
3. Leia a situação de cada item e os totais de cada situação no topo.

O que acontece depois: nada é gravado; é só consulta. Cada item recebe uma situação:
- Explicado: a diferença vem só de consumo e ajustes.
- Atenção: houve entrada sem nota, como um saldo inicial lançado no cadastro.
- Não fecha: a nota e o estoque não batem, ou o saldo ficou negativo.

Cuidados:
- Comece pelos itens Não fecha. Para os itens em Atenção, confira se a entrada sem nota foi intencional (saldo inicial ou inventário).

## Entradas fiscais por produto

Onde fica: Comercial & Logística → Relatórios → Entradas Fiscais por Produto.

Para que serve: listar as notas de entrada por produto, com fornecedor, quantidade e valor.

Passo a passo:
1. No dock, clique em Comercial & Logística → Relatórios → Entradas Fiscais por Produto.
2. Escolha o período, a fazenda e a visão (por exemplo, analítico, nota a nota).
3. Clique em Gerar relatório.
4. Se quiser, exporte em PDF ou Excel.

O que acontece depois: o relatório mostra cada nota por produto, com fornecedor, quantidade, valor e o total do período.

## Relatório de pedidos de compra

Onde fica: Comercial & Logística → Relatórios → Pedidos de Compra.

Para que serve: acompanhar cada pedido: o que foi pedido, o que já foi atendido pelas notas, o saldo e as parcelas pagas e pendentes.

Antes de começar:
- Ter pedidos de compra lançados.

Passo a passo:
1. No dock, clique em Comercial & Logística → Relatórios → Pedidos de Compra.
2. Clique em Abrir Filtro e Gerar.
3. Filtre, se quiser, por fornecedor, número do pedido, situação, grupo, item, safra e período.
4. Escolha a visão: Por Pedido, ou consolidado por insumo, que soma o pedido, o entregue e o saldo de um produto em todos os pedidos.
5. Escolha o tipo: Sintético, ou Analítico, que traz também as notas fiscais.
6. Em emissão, escolha PDF para imprimir ou XLSX para baixar a planilha.
7. Clique em Gerar Relatório.

O que acontece depois: o relatório abre numa aba nova do navegador, com cada pedido, os produtos com a quantidade pedida, atendida e o saldo, e as parcelas, com o que já foi pago.

## Romaneios de saída

Onde fica: Comercial & Logística → Expedição → Romaneios de Saída.

Para que serve: consultar as cargas de grãos que saíram da fazenda, agrupadas por contrato, com o peso e as sacas.

Passo a passo:
1. No dock, clique em Comercial & Logística → Expedição → Romaneios de Saída.
2. Filtre por fazenda e por período.
3. Clique no contrato para ver as cargas dele.
4. Se quiser, clique em Imprimir.

O que acontece depois: nada é gravado; é só consulta. Cada carga registrada na Expedição de Grãos aparece aqui como romaneio de saída.

## Posição de estoque dos contratos

Onde fica: Comercial & Logística → Comercialização → Contratos de Grãos → aba Posição de Estoque.

Para que serve: ver, por cultura, quanto foi contratado, quanto já foi entregue e o saldo a entregar.

Passo a passo:
1. No dock, clique em Comercial & Logística → Comercialização → Contratos de Grãos.
2. Abra a aba Posição de Estoque.
3. Leia, para cada cultura, o contratado, o entregue e o saldo.

O que acontece depois: nada é gravado; é só consulta.

Cuidados:
- O relatório Estoque de Grãos (Comercial & Logística → Relatórios → Estoque de Grãos) e a tela Romaneios de Terceiros (Comercial & Logística → Estoque → Romaneios de Terceiros) existem no menu: Não verificado nas aulas.

## Perguntas frequentes

P: Onde lanço a nota do fornecedor?
R: Em Documentos Fiscais → Entradas → Notas de Fornecedores → + Nova NF de Produtos. Escolha em Como lançar se vai digitar (manual), importar o XML, usar a chave de acesso ou a SIEG.

P: Vinculei o pedido de compra na nota, mas os itens da nota vieram vazios. É erro?
R: Hoje os itens do pedido não são copiados para a nota. Lance em cada item a descrição, associe o insumo do catálogo e informe a quantidade e o valor unitário.

P: Vinculei o pedido, mas o emitente demorou a aparecer.
R: Os dados do pedido (fornecedor, safra, vencimento, emitente) chegam alguns segundos depois do vínculo. Espere antes de escolher o emitente no cadastro.

P: Cliquei em Processar NF e ficou "Processando…". Travou?
R: Não. O processamento dá entrada no estoque, lança a conta a pagar e atualiza o pedido, e leva alguns segundos. Não feche a janela antes de terminar.

P: Importei o XML e o Emitente (Fornecedor) ficou em branco.
R: O fornecedor da nota não foi encontrado no cadastro pelo CNPJ. Escolha o fornecedor na lista ou clique em Cadastro Fornecedor, que cria o fornecedor com os dados do XML.

P: Apareceram dois cadastros do mesmo fornecedor.
R: Isso acontece quando o fornecedor foi criado antes sem CNPJ (por exemplo, no pedido de compra) e depois a importação do XML criou outro com o CNPJ. Para evitar, informe o CNPJ ao cadastrar o fornecedor e, na importação, procure o fornecedor pelo nome antes de clicar em Cadastro Fornecedor.

P: Importei o XML e o item veio com a conversão Kg → Ton marcada.
R: O Arato sugere uma conversão pela unidade da nota. Se o insumo do catálogo também é em kg, escolha — sem conversão —; senão a quantidade entra dividida por mil.

P: Comprei semente em bag, mas o cadastro é em kg. O estoque entrou errado.
R: Na entrada da nota, depois de associar o insumo, aparece o aviso "NF em BAG ≠ cadastro em kg". Escolha Bag → Kg (manual) e informe o total em kg (por exemplo, 50 bags de 40 kg = 2.000 kg). Para semente, informe também o lote e o peso. Se a nota já foi processada sem conversão, o estoque e o custo médio ficaram errados e precisam ser corrigidos.

P: No pedido de compra, digitei 3250 no valor unitário e virou 3.250.
R: Digite com vírgula: 32,50.

P: Não consigo excluir uma nota pendente.
R: Abra a nota pelo botão Abrir e exclua pelo ícone de lixeira.

P: Cliquei em Padrões Arato e as regras entraram na hora, sem perguntar.
R: O botão carrega as regras padrão direto, sem a janela de Confirmar. Se não queria alguma, exclua pela lista de regras.

P: O estoque de um insumo ficou negativo.
R: Houve saída (plantio, aplicação, abastecimento) sem a entrada correspondente. Lance a nota de entrada do insumo ou faça o ajuste de estoque na Posição de Insumos. O Kardex e a Rastreabilidade do Item mostram em que lançamento o saldo ficou negativo.

P: Salvei a transferência entre fazendas e o estoque não mudou.
R: É normal: a transferência fica como Rascunho. O estoque só sai da origem e entra no destino ao clicar em Emitir NF, que emite a nota de remessa. Para desfazer, use Cancelar.

P: A devolução de compra gera o quê?
R: Tira a quantidade devolvida do estoque e gera uma conta a receber do fornecedor. A nota de devolução aparece no Painel de Notas.

P: A nota própria gera conta a pagar?
R: Não. A nota própria nunca gera conta a pagar ou a receber. Ela só baixa o estoque se você marcar que ela movimenta o estoque.

P: Qual a diferença entre o Kardex e a Rastreabilidade do Item?
R: O Kardex lista cada movimento de um produto com o saldo, o custo médio e o valor depois de cada um. A Rastreabilidade mostra o caminho do produto (de que nota e depósito veio, para onde foi) e o saldo por depósito.

# 4. Comercialização e logística

Este bloco cobre a venda dos grãos e o transporte: o contrato de venda, os aditivos, os compromissos em grãos, a compra de terra em sacas, a preparação fiscal do produtor, os cadastros de transporte, a expedição com a nota de venda, a remessa para armazém, o CT-e, o MDF-e com CIOT e o acerto de frete do motorista autônomo. Faça nesta ordem: contrato; cadastro fiscal do produtor e parâmetros do emitente; transportadora, motorista e caminhão; carga na Expedição de Grãos e NF-e; e por fim CT-e, MDF-e e acerto de frete.

## Contrato de venda de grãos

Onde fica: Comercial & Logística → Comercialização → Contratos de Grãos.

Para que serve: registrar o comprador, o volume, o preço e os prazos de uma venda (ou compra, barter ou troca) de grãos. Depois, cada carga entregue abate o saldo do contrato.

Antes de começar:
- O produtor que vende e a safra precisam estar cadastrados.
- O comprador precisa estar cadastrado em Cadastros → Cadastros — Entidades → Pessoas e Entidades, como cliente comprador.
- O produto (por exemplo, soja) precisa existir em Produtos Agrícolas.

Passo a passo:
1. No dock, clique em Comercial & Logística → Comercialização → Contratos de Grãos. A lista mostra todos os contratos, com volume, entregue e saldo (inclusive os contratos de arrendamento).
2. Clique em Novo Contrato.
3. Se tiver o PDF do contrato, anexe: o Arato extrai os dados para você revisar. Se não tiver, digite.
4. Escolha a safra e o tipo: venda, compra, barter ou troca.
5. Marque Confirmado quando o contrato estiver assinado.
6. Escolha o produtor que vende e o comprador.
7. Informe o prazo de entrega e a data de pagamento.
8. Escolha a modalidade de preço (por exemplo, preço fixo), a moeda e a natureza das notas fiscais (por exemplo, venda de produção dentro do estado, CFOP 5101), e o frete.
9. Nos itens, informe o produto, o volume em sacas e o preço por saca. O Arato converte as sacas para quilos e calcula o total.
10. Clique em Salvar Contrato.

O que acontece depois: o contrato aparece na lista com todo o volume como saldo. Ele passa a aparecer em Compromissos em Grãos e em Contratos a entregar, na Expedição de Grãos. Cada carga entregue abate o saldo, e os botões Faturar e Encerrar acompanham o contrato até o fim.

Cuidados:
- No cadastro do contrato, o preço tem 4 casas decimais e conta todos os dígitos: para R$ 118,00 a saca, digite 1180000 (aparece 118,0000). Se digitar 118,00, vira 1,1800. Confira o total antes de salvar.
- O volume em sacas é digitado sem vírgula (10000 aparece 10.000,000), e o peso em kg vem sozinho.
- Se o contrato aparecer com a etiqueta "sem ciclo", ele foi salvo sem ciclo. O campo de ciclo não fica na aba Principal do contrato.
- Depois que o contrato tem romaneio ou nota, a quantidade, o preço e o comprador só mudam por aditivo (veja a próxima rotina).

## Aditivos do contrato de grãos

Onde fica: Comercial & Logística → Comercialização → Contratos de Grãos → Abrir (no contrato) → aba Aditivos.

Para que serve: registrar uma mudança combinada com o comprador depois que o contrato já está em andamento, como novo prazo de entrega ou novo preço, guardando o histórico.

Antes de começar:
- O contrato precisa estar lançado.
- Se tiver, deixe à mão o PDF do aditivo assinado.

Passo a passo:
1. No dock, clique em Comercial & Logística → Comercialização → Contratos de Grãos.
2. No contrato, clique em Abrir.
3. Clique na aba Aditivos.
4. Escolha o tipo de aditivo (por exemplo, Prazo de entrega ou Preço) e a data do aditivo.
5. Para prazo: informe a nova data. Para preço: informe o novo valor por saca, com vírgula (por exemplo, 120,00).
6. Se quiser, anexe o PDF e escreva uma observação (por exemplo, o motivo da mudança).
7. Clique em Registrar aditivo.

O que acontece depois: o aditivo entra no histórico do contrato. Num aditivo de prazo, o prazo do contrato muda. Num aditivo de preço, o valor do contrato é recalculado com o novo preço, e a tela avisa quanto o título a receber muda.

Cuidados:
- Contrato que já tem romaneio ou nota só muda quantidade, preço e comprador por aditivo.
- No aditivo de preço, digite sempre com vírgula (120,00). Só números (1200000) são lidos como inteiro: a saca iria a R$ 1.200.000,00, sem outro alerta além do aviso de quanto o título a receber muda. Leia esse aviso antes de confirmar. Repare que a máscara aqui é diferente da do cadastro do contrato.
- Aditivo não se exclui nem se estorna. Se registrou um aditivo errado, lance outro aditivo desfazendo o anterior; as duas linhas ficam no histórico.
- Se mudaram o volume e o preço ao mesmo tempo, use Novo contrato pelo saldo (próxima rotina).

## Novo contrato pelo saldo

Onde fica: Comercial & Logística → Comercialização → Contratos de Grãos → Abrir (no contrato) → Novo contrato pelo saldo.

Para que serve: quando mudam o volume e o preço juntos, encerrar o contrato original no que já foi entregue e levar o saldo não entregue para um contrato novo, com as novas condições.

Antes de começar:
- O contrato original precisa ter saldo a entregar.

Passo a passo:
1. Abra o contrato em Contratos de Grãos (botão Abrir).
2. Clique em Novo contrato pelo saldo.
3. O Arato abre um contrato novo com o mesmo comprador e o saldo que ainda não foi entregue. Confira o volume.
4. Escolha a natureza da operação (por exemplo, venda de produção dentro do estado).
5. Ajuste o que mudou, como o preço por saca (digite com vírgula).
6. Clique em Salvar Contrato.

O que acontece depois: o contrato original fica só com o volume já entregue, e na lista aparecem os dois contratos: o original e o novo, com o saldo.

Cuidados:
- O preço no contrato pelo saldo segue a mesma regra do aditivo: digite com vírgula (125,00). Só números são lidos como inteiro.

## Compromissos em grãos

Onde fica: Comercial & Logística → Comercialização → Compromissos em Grãos.

Para que serve: juntar tudo o que a fazenda deve entregar em grãos (contratos de venda, arrendamentos, compra de terra e barter), para você saber quanto da produção já está comprometido antes de vender o restante.

Passo a passo:
1. No dock, clique em Comercial & Logística → Comercialização → Compromissos em Grãos.
2. Leia a lista: cada compromisso, com a origem (contrato, arrendamento, compra de terra, barter) e o volume, e o total por produto.

O que acontece depois: nada é gravado; é só consulta. Os compromissos vêm sozinhos dos contratos de grãos, dos arrendamentos e das compras de terra pagas em sacas.

## Compra de terra paga em sacas

Onde fica: Comercial & Logística → Comercialização → Compra de Terra.

Para que serve: registrar a compra de uma área, com entrada e parcelas que podem ser em dinheiro ou em sacas de grãos.

Antes de começar:
- A fazenda precisa estar cadastrada.
- O vendedor precisa estar cadastrado em Pessoas e Entidades, e o comprador como produtor ou empresa.
- Para parcelas em sacas, a safra e o ciclo de cada parcela precisam existir.

Passo a passo:
1. No dock, clique em Comercial & Logística → Comercialização → Compra de Terra.
2. Clique em + Novo Contrato.
3. Na aba Imóvel, escolha a fazenda e identifique a área comprada: nome da área, município e área em hectares. O status começa em negociação; mude para assinado quando for o caso.
4. Na aba Partes, escolha o vendedor e o comprador.
5. Na aba Valor & Pagamento, informe o valor total, a entrada e a forma de pagamento (por exemplo, parcelado ao vendedor).
6. Defina as parcelas: quantidade, data da primeira parcela e moeda (por exemplo, sacas de soja). Para pagar em sacas, informe o preço de referência por saca.
7. Confira o cronograma: o Arato mostra quantas sacas vale cada parcela.
8. Ajuste a safra de cada parcela na grade, pelo botão Personalizar (ícone de lápis), para a safra em que ela vence.
9. Clique em Criar Contrato.

O que acontece depois: o contrato aparece na lista, com as parcelas na aba ao lado. As parcelas vão para Contas a Pagar, como investimento, e as parcelas em sacas entram em Compromissos em Grãos.

Cuidados:
- O ano-safra do rateio é o padrão para todas as parcelas. Se as parcelas vencem em anos diferentes, ajuste cada uma no Personalizar; senão todas ficam na mesma safra.

## Produtor pronto para emitir NF-e

Onde fica: Cadastros → Cadastros — Entidades → Produtores → Editar.

Para que serve: completar o cadastro do produtor com CNPJ ou CPF, endereço e inscrição estadual. Sem isso, a NF-e de venda ou de remessa não salva.

Passo a passo:
1. No dock, clique em Cadastros → Cadastros — Entidades → Produtores.
2. Na lista, passe o mouse sobre o produtor e clique em Editar.
3. Em Dados Cadastrais, informe o CNPJ ou CPF e o regime tributário (por exemplo, produtor rural pessoa jurídica).
4. Complete o endereço: CEP, logradouro, número e bairro.
5. Abra a aba Inscrições Estaduais.
6. Digite a inscrição estadual (só os números) e o município.
7. Informe o código IBGE do município.
8. Vincule a fazenda e clique em + Adicionar.
9. Clique em Salvar e, na janela de confirmação, em Confirmar.

O que acontece depois: com CNPJ ou CPF e inscrição estadual, o produtor pode ser emitente de NF-e. Ao emitir uma nota, o Arato usa a inscrição estadual da fazenda de origem.

Cuidados:
- Cada inscrição estadual corresponde a um imóvel rural. Se o produtor tem mais de uma fazenda com inscrição própria, cadastre uma inscrição para cada uma e vincule a fazenda certa.
- Além do cadastro do produtor, o emitente precisa de uma configuração em Parâmetros Fiscais (NF-e) com o mesmo CNPJ ou CPF (próxima rotina).

## Parâmetros fiscais do emitente (NF-e)

Onde fica: Configurações → Sistema → Parâmetros Fiscais (NF-e) → aba Fiscal — NF-e.

Para que serve: dar a cada produtor ou empresa que emite NF-e a sua configuração fiscal própria: ambiente, série, numeração, regime, endereço, CFOPs padrão e certificado digital.

Antes de começar:
- O produtor precisa ter CNPJ ou CPF e inscrição estadual (rotina anterior).
- Para transmitir, tenha o certificado digital A1 e a senha.

Passo a passo:
1. No dock, clique em Configurações → Sistema → Parâmetros Fiscais (NF-e).
2. Abra a aba Fiscal — NF-e. Cada emitente aparece numa linha. Clique no produtor para abrir a configuração.
3. Confira o CPF ou CNPJ e o nome, que vêm do cadastro do produtor.
4. Escolha o ambiente: Homologação, para testes (a nota não tem validade fiscal), ou Produção.
5. Informe a série e o próximo número da nota. Se já emitia notas em outro sistema, continue a numeração de onde parou.
6. Escolha o regime tributário (CRT) e informe a inscrição estadual.
7. Complete o endereço do emitente: CEP, logradouro, bairro, município e código IBGE.
8. Confira os CFOPs padrão sugeridos: venda dentro do estado, venda para outro estado e remessa para depósito.
9. Envie o certificado digital A1 com a senha.
10. Informe se o emitente é contribuinte de IBS e CBS.
11. Em Mato Grosso, clique em Pré-preencher padrões MT para incluir os textos legais, e marque o ICMS diferido nas vendas dentro do estado.
12. Clique em Salvar Configuração.

O que acontece depois: o emitente fica configurado e aparece para escolher nas notas de saída. Sem o certificado, a nota pode ser preparada e salva, mas não pode ser transmitida.

Cuidados:
- O ambiente é de cada emitente. A tela também tem um ambiente geral; confira se o emitente está no ambiente que você quer (Homologação ou Produção) antes de emitir.
- O botão Preencher do Cadastro abre primeiro a pergunta "Salvar os parâmetros conferidos?" e pode não trazer o endereço. Confira o endereço e preencha à mão o que faltar.
- Se a NF-e não salva com a mensagem "Escolha um emitente com configuração fiscal correspondente ao CPF/CNPJ", falta esta configuração para o CNPJ ou CPF do produtor.

## Transportadora, motorista e caminhão

Onde fica: Comercial & Logística → Fretes e Transporte → Transportadoras / Veículos.

Para que serve: cadastrar a transportadora, o motorista e o caminhão que aparecem nas cargas, no CT-e e no MDF-e.

Passo a passo:
1. No dock, clique em Comercial & Logística → Fretes e Transporte → Transportadoras / Veículos.
2. Comece pela transportadora: clique em + Nova Transportadora.
3. Informe a razão social, o CNPJ, a inscrição estadual e o RNTRC (o registro na ANTT).
4. Complete o município e o estado e clique em Salvar.
5. Para o motorista, abra a aba Motoristas e clique em + Novo Motorista.
6. Informe o nome, o CPF e os dados da CNH: número, categoria, estado de emissão e validade.
7. Em Transportadora, escolha a transportadora do motorista. Se ele for autônomo, deixe como autônomo (TAC). Clique em Salvar.
8. Para o caminhão, abra a aba Veículos e clique em + Novo Veículo.
9. Escolha o tipo de cadastro: cavalo (o que puxa a carga) ou implemento (a carreta). Informe a placa e o estado.
10. Escolha o tipo de veículo e de carroceria (por exemplo, carreta graneleira) e informe a tara, a capacidade de carga e os eixos.
11. Vincule a transportadora e o motorista habitual e clique em Salvar.

O que acontece depois: a transportadora, o caminhão e o motorista aparecem para escolher na carga da Expedição de Grãos, no CT-e e no MDF-e. Ao escolher o veículo, o motorista habitual vem junto.

Cuidados:
- Depois de preencher os eixos, confira se a capacidade de carga continua certa antes de salvar.
- Veículo não tem botão de excluir, só Editar. Se cadastrou errado, edite ou desmarque Ativo: com o filtro "Só ativos" marcado, ele some da lista.
- Motorista autônomo (TAC) exige CIOT em cada frete.
- Esta transportadora é um cadastro de terceiros para cargas e notas. Para a fazenda emitir o próprio CT-e e MDF-e, a transportadora do grupo precisa ser cadastrada como empresa (próxima rotina).

## Empresa transportadora do grupo

Onde fica: Cadastros → Cadastros — Entidades → Empresas.

Para que serve: cadastrar a empresa do grupo que presta o serviço de transporte e emite o CT-e e o MDF-e.

Passo a passo:
1. No dock, clique em Cadastros → Cadastros — Entidades → Empresas.
2. Clique em + Nova Empresa e informe a razão social e o nome fantasia.
3. Marque a finalidade Transportadora.
4. Informe o CNPJ, a inscrição estadual, o regime tributário (CRT) e o regime de apuração (por exemplo, lucro presumido).
5. Na aba Endereço, informe o CEP, o endereço, o município e o código IBGE.
6. Na aba Registros, informe o RNTRC, o registro da transportadora na ANTT.
7. Clique em Salvar empresa.

O que acontece depois: a empresa passa a aparecer como emitente no CT-e e no MDF-e. Segundo a tela, a série, a numeração, o ambiente e o certificado do CT-e ficam em Configurações, nos parâmetros do sistema.

Cuidados:
- O CT-e e o MDF-e só aceitam como emitente uma empresa com a finalidade Transportadora marcada. Sem essa finalidade, a empresa não aparece na lista de emitentes.
- A configuração de série, numeração, ambiente e certificado do CT-e: Não verificado nas aulas.

## Motorista autônomo (TAC)

Onde fica: Comercial & Logística → Fretes e Transporte → Transportadoras / Veículos → aba Motoristas.

Para que serve: cadastrar o caminhoneiro autônomo (Transportador Autônomo de Cargas) que presta frete para a fazenda e é pago pelo Acerto de Frete.

Passo a passo:
1. No dock, clique em Comercial & Logística → Fretes e Transporte → Transportadoras / Veículos.
2. Abra a aba Motoristas e clique em + Novo Motorista.
3. Informe o nome, o CPF e os dados da CNH.
4. Em Transportadora, deixe como autônomo. Assim ele fica cadastrado como TAC.
5. Clique em Salvar.

O que acontece depois: o motorista passa a aparecer no Acerto de Frete (TAC) da fazenda, para abrir o acerto do mês.

Cuidados:
- Para o TAC, o CIOT é obrigatório em cada frete.

## Expedição de grãos: registrar a carga

Onde fica: Comercial & Logística → Expedição → Expedição de Grãos → Contratos a entregar.

Para que serve: registrar a saída de uma carga de grãos de um contrato, com o peso da balança e a classificação. A carga é o romaneio de saída e é a partir dela que se emite a nota fiscal de venda. Este é o caminho principal para entregar e faturar um contrato.

Antes de começar:
- O contrato de grãos precisa estar lançado, com saldo a entregar.
- A transportadora, o caminhão e o motorista precisam estar cadastrados (Fretes e Transporte → Transportadoras / Veículos).
- Para emitir a nota depois, o produtor precisa de CNPJ ou CPF e inscrição estadual, e o emitente precisa estar configurado em Parâmetros Fiscais (NF-e).

Passo a passo:
1. No dock, clique em Comercial & Logística → Expedição → Expedição de Grãos.
2. Veja os indicadores do topo: quantas cargas estão aguardando nota, em trânsito ou faltando complementar.
3. Clique em Contratos a entregar. Cada contrato mostra o contratado, o entregue e o saldo.
4. No contrato, clique em + Nova carga.
5. Confira o preço e o saldo a entregar e escolha a rota (por exemplo, direto ao comprador, com nota de venda, ou transbordo pelo armazém).
6. Escolha a transportadora, o caminhão e o motorista.
7. Informe os pesos. Com a balança conectada, clique em Conectar e capture o peso bruto e a tara. Sem balança, digite o peso bruto e a tara. O peso líquido é calculado sozinho.
8. Confira a classificação do grão: umidade, impureza e avariados. Os descontos saem do peso.
9. Confira o resumo: peso líquido em kg, sacas e valor.
10. Deixe o peso no destino em branco; ele é informado depois, quando chegar o ticket do comprador.
11. Clique em Salvar carga.

O que acontece depois: a carga entra na lista de cargas na etapa Carregada, com o próximo passo no botão: Emitir NF-e. A carga aparece também em Expedição → Romaneios de Saída, agrupada pelo contrato, e a entrega é somada ao contrato.

Cuidados:
- Se você excluir uma carga, o título a receber gerado para ela não é apagado junto (o aviso de exclusão diz isso). Depois de excluir, localize o título em Financeiro → Contas a Pagar / Receber → Contas a Receber (a descrição traz o comprador e o número do romaneio) e trate-o lá.
- No detalhe do título da carga, a quantidade de sacas pode aparecer com a formatação errada (500 sacas aparecem como 500.000 sc). Confira pelo valor do título.

## Emitir a NF-e de venda pela carga

Onde fica: Comercial & Logística → Expedição → Expedição de Grãos → lista de cargas → Emitir NF-e (na linha da carga).

Para que serve: faturar a carga, gerando a nota fiscal de venda já preenchida com os dados da carga e do contrato.

Antes de começar:
- A carga precisa estar salva (etapa Carregada).
- O produtor precisa de CNPJ ou CPF e inscrição estadual, e o emitente precisa estar configurado em Parâmetros Fiscais (NF-e).
- Para transmitir à SEFAZ, o emitente precisa do certificado digital.

Passo a passo:
1. Na lista de cargas da Expedição de Grãos, clique em Emitir NF-e na linha da carga.
2. Na aba Emitente, confira o produtor, a inscrição estadual e a safra.
3. Na aba Destinatário, confira o comprador do contrato, com documento, inscrição estadual e endereço.
4. Na aba Itens e tributos, confira a operação fiscal, a natureza da operação, o CFOP (por exemplo, 5101), o NCM, o produto, a quantidade e o valor.
5. Na aba Transporte, confira a placa e os pesos, que vêm da carga. Confira também a transportadora.
6. Se quiser, preencha a aba de referências e observações da nota.
7. Clique em Salvar e enviar ao painel.
8. Para transmitir, abra a nota em Documentos Fiscais → Painel de Notas e clique em Emitir.

O que acontece depois: a nota fica no Painel de Notas como rascunho, ligada ao contrato, para conferência. Ela só vai para a SEFAZ quando alguém clicar em Emitir. Depois de autorizada, a carga segue para o MDF-e, as cargas em trânsito e o peso no destino.

Cuidados:
- Salvar e enviar ao painel não transmite a nota. O formulário também tem o botão Emitir agora, que manda a nota direto; use só quando tiver conferido tudo.
- A aba Transporte pode vir com a placa e os pesos, mas sem a transportadora. Confira e preencha a transportadora antes de salvar.
- A transmissão da nota à SEFAZ (Emitir) e o que acontece com a carga depois dela: Não verificado nas aulas.

## Venda por contrato sem carga (faturar direto)

Onde fica: Documentos Fiscais → Saídas → Venda por Contrato → + Nova NF-e por Contrato.

Para que serve: emitir a nota de venda a partir do contrato informando o peso direto, sem passar pela carga da Expedição de Grãos. O caminho principal é a Expedição de Grãos (rotinas anteriores); use este quando a venda não tem carga registrada no Arato.

Antes de começar:
- O contrato precisa ter saldo.
- O produtor precisa de CNPJ ou CPF e inscrição estadual, e o emitente precisa estar configurado em Parâmetros Fiscais (NF-e).

Passo a passo:
1. No dock, clique em Documentos Fiscais → Saídas → Venda por Contrato. A lista mostra as notas de venda feitas a partir de contratos, com a situação de cada uma.
2. Clique em + Nova NF-e por Contrato.
3. Escolha o contrato.
4. Escolha se vai faturar a partir de um romaneio de carga ou direto. Para faturar direto, informe o peso em kg.
5. Clique em Continuar.
6. Confira as abas Emitente, Destinatário e Itens e tributos, como na nota pela carga.
7. Se quiser, preencha Transporte (transportadora, placa) e as referências e observações.
8. Clique em Salvar e enviar ao painel.

O que acontece depois: a nota aparece no Painel de Notas como rascunho, para conferência, e só vai para a SEFAZ quando alguém clicar em Emitir.

Cuidados:
- Se a nota não salva com "Selecione o produtor e a inscrição estadual", complete o cadastro do produtor (CNPJ ou CPF e aba Inscrições Estaduais). Se a mensagem for "Escolha um emitente com configuração fiscal correspondente ao CPF/CNPJ", configure o emitente em Parâmetros Fiscais (NF-e).
- No Painel de Notas, a nota feita por Venda por Contrato pode aparecer com a origem "manual". Ela continua ligada ao contrato.

## Remessa para armazém geral

Onde fica: Cadastros → Cadastros — Entidades → Pessoas e Entidades (cadastro do armazém) e Documentos Fiscais → Saídas → Remessas → Grãos (nota de remessa).

Para que serve: mandar grãos para guardar num armazém geral de terceiros, com a nota de remessa, e manter o registro da produção guardada nesse armazém.

Antes de começar:
- O produtor precisa estar pronto para emitir NF-e (CNPJ ou CPF, inscrição estadual e Parâmetros Fiscais).

Passo a passo:
1. Cadastre o armazém: no dock, clique em Cadastros → Cadastros — Entidades → Pessoas e Entidades.
2. Clique em + Nova Pessoa e informe a razão social, o CNPJ e a inscrição estadual do armazém.
3. Marque o tipo do cadastro (o armazém foi cadastrado como fornecedor) e a opção Criar depósito de armazém vinculado. Assim o Arato cria um depósito para registrar a produção guardada nesse armazém.
4. Complete o endereço e o código IBGE do município.
5. Clique em Salvar e confirme.
6. Agora a nota: no dock, clique em Documentos Fiscais → Saídas → Remessas.
7. Clique em Grãos (armazém geral, entrega futura e venda à ordem).
8. Clique em + Nova Remessa / Retorno e escolha Remessa.
9. Na aba Emitente, escolha o produtor e a safra.
10. Na aba Destinatário, selecione o armazém no cadastro e marque que o destinatário é depósito ou armazém de terceiros.
11. Na aba Itens e tributos, escolha a operação Remessa para Armazém / Depósito e confira a natureza. Se o armazém fica no mesmo estado, escolha "Remessa para Armazém Geral — Interna (mesma UF) (CFOP 5.905)".
12. Clique em + Item, escolha o produto e informe a quantidade, a unidade e o valor unitário.
13. Clique em Salvar e enviar ao painel.

O que acontece depois: a remessa fica no Painel de Notas, na aba Notas de Remessa, como rascunho. Como na venda, a nota só vai para a SEFAZ quando alguém clicar em Emitir. Quando o armazém devolver os grãos, o retorno é registrado em Documentos Fiscais → Entradas → Retornos Recebidos.

Cuidados:
- Ao escolher a operação de remessa para armazém, a natureza vem como interestadual (CFOP 6.905), mesmo com o armazém no mesmo estado. Troque para a natureza interna, CFOP 5.905, quando o armazém for no mesmo estado do produtor.
- A transmissão da remessa e o retorno de armazém: Não verificado nas aulas.

## CT-e com CIOT

Onde fica: Comercial & Logística → Fretes e Transporte → CT-e — Conhecimento de Transporte (também em Documentos Fiscais → Transporte → CT-e — Conhecimento de Transporte).

Para que serve: emitir o Conhecimento de Transporte Eletrônico do frete prestado pela transportadora do grupo, com o CIOT.

Antes de começar:
- A empresa transportadora do grupo precisa estar cadastrada em Cadastros → Empresas, com a finalidade Transportadora e o RNTRC.
- O remetente e o destinatário precisam estar cadastrados.
- O veículo e o motorista precisam estar cadastrados em Transportadoras / Veículos.

Passo a passo:
1. No dock, clique em Comercial & Logística → Fretes e Transporte → CT-e — Conhecimento de Transporte.
2. Clique em + Emitir CT-e e escolha a empresa transportadora que emite o conhecimento.
3. Informe o tomador do serviço (quem paga o frete, por exemplo o remetente) e o CFOP (por exemplo, 5353, prestação para estabelecimento comercial).
4. Escolha o remetente e o destinatário.
5. Confira o percurso: os municípios de origem e de destino, com o código IBGE.
6. Informe a mercadoria: a quantidade, o valor e o peso.
7. Escolha o veículo. O motorista habitual vem junto.
8. Informe o valor do frete e o ICMS (por exemplo, CST 51, diferido).
9. No bloco do CIOT, informe a data do fim da viagem, a distância, a natureza da carga e os CEPs de origem e de destino.
10. Para gerar o CIOT, clique em Gerar CIOT via ANTT. Se o CIOT já foi emitido no site da ANTT, informe o número e o código verificador e clique em Usar este CIOT.
11. Se a carga tem nota fiscal emitida no Arato, escolha a nota no vínculo com NF-e; o CT-e é preenchido com os dados dela.
12. Clique em Salvar CT-e e confirme.
13. Na lista, depois de conferir o rascunho, clique em Autorizar SEFAZ para transmitir.

O que acontece depois: ao salvar, o CT-e fica como Rascunho na lista, para conferência. O CIOT fica no CT-e, com o número e o sinal de confirmado, e o MDF-e herda o mesmo número. Só o Autorizar SEFAZ transmite o CT-e. O botão Espelho mostra uma prévia do documento e não transmite.

Cuidados:
- Só uma empresa com a finalidade Transportadora aparece como emitente.
- O CIOT é obrigatório em todo frete remunerado. Ele pode ser gerado pelo Arato via ANTT ou informado, quando já foi emitido fora do sistema.
- Salvar CT-e grava só o rascunho. Só Autorizar SEFAZ transmite.
- O CT-e só pode ser vinculado ao MDF-e depois de autorizado.
- A geração do CIOT via ANTT, a autorização na SEFAZ e o vínculo com uma NF-e autorizada: Não verificado nas aulas.

## MDF-e com CIOT

Onde fica: Comercial & Logística → Fretes e Transporte → MDF-e — Manifesto de Cargas (também em Documentos Fiscais → Transporte → MDF-e — Manifesto de Cargas).

Para que serve: emitir o Manifesto Eletrônico de Documentos Fiscais, que acompanha o caminhão na viagem, com o CIOT, as notas da carga e o seguro.

Antes de começar:
- A empresa transportadora do grupo precisa estar cadastrada com a finalidade Transportadora.
- O veículo e o motorista precisam estar cadastrados.
- Tenha o CT-e autorizado ou a chave de acesso de cada NF-e da carga.
- Tenha os dados do seguro: seguradora, apólice e número da averbação.

Passo a passo:
1. No dock, clique em Comercial & Logística → Fretes e Transporte → MDF-e — Manifesto de Cargas.
2. Clique em + Emitir MDF-e.
3. Em CT-e vinculados, se o CT-e já estiver autorizado, marque o CT-e: o veículo, o motorista, a origem e o CIOT vêm dele. Se não houver CT-e autorizado, preencha à mão os passos seguintes.
4. Escolha o emitente (a transportadora) e confira o número e a série.
5. Informe o percurso: o estado e o município de início, com o código IBGE, e o estado de destino. Se a viagem passa por outros estados, marque os estados do percurso.
6. Escolha o veículo. O motorista habitual vem junto.
7. No bloco do CIOT, informe o valor do frete, a data do fim da viagem, a distância, os CEPs e os códigos IBGE de origem e destino, a natureza da carga e o peso.
8. Informe o CIOT já emitido, com o código verificador, e clique em Usar este CIOT. Ou, para gerar um novo, clique em Gerar CIOT via ANTT.
9. Em NF-e avulsas, informe a chave de acesso de cada nota da carga.
10. Nos dados da carga, informe o produto, o tipo de carga (por exemplo, granel sólido), o NCM, os CEPs de carregamento e de descarregamento, o peso total e o valor.
11. Na aba Seguro e Averbação, informe a seguradora, a apólice, quem recebe o frete e o número da averbação.
12. Clique em Salvar MDF-e e confirme.
13. Na lista, depois de conferir o rascunho, clique em Autorizar SEFAZ.
14. Quando a carga chegar ao destino, encerre o MDF-e (Encerrar por chave).

O que acontece depois: ao salvar, o MDF-e fica como Rascunho, para conferência. Um CIOT informado à mão aparece como "✓ INFORMADO — emitido fora do Arato", para não confundir com um CIOT gerado pelo Arato. Só o Autorizar SEFAZ transmite o MDF-e.

Cuidados:
- O MDF-e só vincula CT-e autorizado. CT-e em rascunho não aparece na lista; nesse caso, informe as notas da carga em NF-e avulsas, pela chave de acesso.
- O CIOT é obrigatório em todo frete remunerado (regra da ANTT mostrada na tela).
- Salvar MDF-e grava só o rascunho. Só Autorizar SEFAZ transmite.
- A autorização na SEFAZ, o vínculo de CT-e autorizado, a geração do CIOT via ANTT e o encerramento do MDF-e: Não verificado nas aulas.

## Acerto de frete do motorista autônomo (TAC)

Onde fica: Comercial & Logística → Fretes e Transporte → Acerto de Frete (TAC).

Para que serve: fechar, mês a mês, o que a fazenda deve ao motorista autônomo: fretes e bônus, menos combustível, adiantamentos e descontos. O líquido vira conta a pagar.

Antes de começar:
- O motorista precisa estar cadastrado como autônomo (TAC), na aba Motoristas de Transportadoras / Veículos.
- Tenha os valores do mês: fretes (com ou sem CT-e), adiantamentos, combustível abastecido por conta da fazenda, descontos e bônus.

Passo a passo:
1. No dock, clique em Comercial & Logística → Fretes e Transporte → Acerto de Frete (TAC).
2. Escolha a fazenda, o mês e o ano.
3. Os motoristas TAC sem acerto no mês aparecem na tela. No motorista, clique em + Abrir Acerto e confirme.
4. Importe os fretes com CT-e: os CT-e autorizados do motorista no mês aparecem no acerto para importar.
5. Se o motorista foi contratado direto, sem CT-e, lance o frete como item: escolha Frete (sem CT-e), escreva a descrição e informe as toneladas e o valor por tonelada. O valor sai calculado. Clique em Adicionar.
6. Lance os descontos, um por item: os adiantamentos (data e valor) e o combustível que o motorista abasteceu por conta da fazenda (litros e valor).
7. Lance outros descontos e os bônus (por exemplo, bônus pela entrega no prazo).
8. Confira o líquido: fretes e bônus, menos combustível, adiantamentos e descontos.
9. Clique em Fechar Acerto e Gerar CP e confirme.

O que acontece depois: o acerto fica Fechado na lista, e o líquido vai para o Contas a Pagar do motorista.

Cuidados:
- O acerto importa só CT-e autorizados do mês. CT-e em rascunho não entra; para frete sem CT-e próprio, use o item Frete (sem CT-e), com toneladas × R$/t.
- O CIOT é obrigatório em cada frete do TAC.
- Se os descontos forem maiores que os fretes e bônus, o líquido aparece negativo: o motorista deve à fazenda. Confira os itens antes de fechar.
- Se todos os motoristas TAC já têm acerto no mês, nenhum aparece para abrir um novo acerto naquele mês.

## Peso no destino e NF complementar

Onde fica: Comercial & Logística → Expedição → Expedição de Grãos (campo de peso no destino na carga e indicador de cargas faltando complementar).

Para que serve: registrar o peso apurado na balança do comprador (o ticket do destino) e, quando houver diferença, emitir a nota complementar.

Antes de começar:
- A carga precisa ter a NF-e de venda autorizada pela SEFAZ.

Passo a passo:
1. Quando chegar o ticket do comprador, abra a carga na Expedição de Grãos e informe o peso no destino.
2. Acompanhe no topo da Expedição de Grãos o indicador de cargas faltando complementar.

O que acontece depois: Não verificado nas aulas. A tela indica que, depois da nota emitida, a carga segue para o MDF-e e o peso no destino, e que a Expedição acompanha as cargas faltando complementar.

Cuidados:
- Toda esta rotina depende de nota autorizada: Não verificado nas aulas.

## Cargas em trânsito

Onde fica: Comercial & Logística → Expedição → Cargas em Trânsito.

Para que serve: acompanhar as cargas que saíram da fazenda e ainda não chegaram ao comprador.

Antes de começar:
- A carga precisa ter a NF-e autorizada e o MDF-e emitido.

Passo a passo:
1. No dock, clique em Comercial & Logística → Expedição → Cargas em Trânsito.
2. Consulte as cargas em trânsito. O número também aparece nos indicadores do topo da Expedição de Grãos.

O que acontece depois: Não verificado nas aulas. A sequência indicada pela tela é: NF-e emitida, MDF-e, carga em trânsito.

Cuidados:
- Carga com nota em rascunho não aparece em trânsito. Não verificado nas aulas.

## Migração de NF entre contratos

Onde fica: Comercial & Logística → Comercialização → Migração de NF entre Contratos.

Para que serve: passar uma nota de venda já faturada de um contrato para outro.

Antes de começar:
- A nota precisa estar faturada (autorizada pela SEFAZ).

Passo a passo:
1. No dock, clique em Comercial & Logística → Comercialização → Migração de NF entre Contratos.
2. Não verificado nas aulas: a tela precisa de uma nota faturada para ser usada, e o preenchimento não foi conferido.

O que acontece depois: Não verificado nas aulas.

## Retorno de armazém

Onde fica: Documentos Fiscais → Entradas → Retornos Recebidos.

Para que serve: registrar a volta dos grãos que foram mandados para um armazém geral, ligada à remessa de origem.

Antes de começar:
- A nota de remessa para o armazém precisa estar autorizada pela SEFAZ. Uma remessa em rascunho não aparece em "Remessas aguardando retorno".

Passo a passo:
1. No dock, clique em Documentos Fiscais → Entradas → Retornos Recebidos.
2. Procure a remessa em "Remessas aguardando retorno". Não verificado nas aulas: o preenchimento do retorno não foi conferido.

O que acontece depois: segundo a tela, o retorno volta para o estoque ligado à remessa, sem gerar conta a pagar. Não verificado nas aulas.

## Perguntas frequentes

P: Qual é o caminho certo para entregar e faturar um contrato?
R: Pela Expedição de Grãos: Comercial & Logística → Expedição → Expedição de Grãos → Contratos a entregar → + Nova carga → Salvar carga → Emitir NF-e na linha da carga → Salvar e enviar ao painel. Depois, no Painel de Notas, clique em Emitir para transmitir. A Venda por Contrato em Documentos Fiscais → Saídas fica para quando a venda não tem carga registrada.

P: Digitei 118,00 no preço do contrato e virou 1,1800.
R: No cadastro do contrato, o preço tem 4 casas decimais e conta todos os dígitos. Digite 1180000 para R$ 118,0000 por saca.

P: Digitei o preço do aditivo e virou R$ 1.200.000,00 a saca.
R: No aditivo de preço e no contrato pelo saldo, digite com vírgula (120,00). Só números são lidos como inteiro. Leia o aviso de quanto o título a receber muda antes de confirmar. Para corrigir um aditivo já registrado, veja a próxima pergunta.

P: Registrei um aditivo errado. Como apago?
R: Aditivo não tem excluir nem estornar. Lance outro aditivo desfazendo o anterior (por exemplo, um novo aditivo de preço com o valor correto). As duas linhas ficam no histórico do contrato.

P: Posso mudar a quantidade ou o preço direto no contrato?
R: Só enquanto o contrato não tem romaneio nem nota. Depois disso, quantidade, preço e comprador só mudam por aditivo. Se mudaram volume e preço juntos, use Novo contrato pelo saldo.

P: O contrato aparece com a etiqueta "sem ciclo".
R: O contrato foi salvo sem ciclo. O campo de ciclo não fica na aba Principal do contrato.

P: Na compra de terra em sacas, todas as parcelas ficaram na mesma safra.
R: O ano-safra do rateio é o padrão para todas as parcelas. Ajuste cada parcela na grade, pelo Personalizar, para a safra em que ela vence.

P: A NF-e não salva: "Selecione o produtor e a inscrição estadual" ou "Escolha um emitente com configuração fiscal correspondente ao CPF/CNPJ".
R: O produtor precisa de CNPJ ou CPF e de inscrição estadual (Cadastros → Produtores → Editar → aba Inscrições Estaduais) e de uma configuração em Configurações → Sistema → Parâmetros Fiscais (NF-e) com o mesmo CNPJ ou CPF.

P: Cliquei em Salvar e enviar ao painel. A nota já foi para a SEFAZ?
R: Não. A nota fica como rascunho no Painel de Notas e só vai para a SEFAZ quando alguém clicar em Emitir. Sem o certificado digital do emitente, ela pode ser preparada, mas não transmitida.

P: Em que ambiente minhas notas vão sair?
R: No ambiente configurado para cada emitente em Parâmetros Fiscais (NF-e): Homologação (testes, sem validade fiscal) ou Produção. A tela também tem um ambiente geral; confira o do emitente antes de emitir.

P: Na remessa para armazém, o CFOP veio 6.905, mas o armazém é no meu estado.
R: Ao escolher a operação de remessa para armazém, a natureza padrão é a interestadual. Troque para "Remessa para Armazém Geral — Interna (mesma UF) (CFOP 5.905)".

P: Mandei a remessa para o armazém, mas ela não aparece em "Remessas aguardando retorno".
R: Só remessas com nota autorizada pela SEFAZ aparecem para retorno. Uma remessa em rascunho não aparece.

P: Na NF-e da carga, a aba Transporte veio com a placa e os pesos, mas sem a transportadora.
R: Confira a aba Transporte antes de salvar e preencha a transportadora se ela não vier da carga.

P: Excluí a carga, mas o título a receber dela continuou.
R: A exclusão da carga não apaga o título (o aviso de exclusão diz isso). Localize o título em Financeiro → Contas a Pagar / Receber → Contas a Receber e trate-o lá.

P: No detalhe do título da carga aparece 500.000 sc.
R: É um problema de formatação da quantidade de sacas no detalhe do título: uma carga de 500 sacas aparece assim. Confira pelo valor do título.

P: Cadastrei um caminhão errado e não acho onde excluir.
R: O veículo só tem Editar. Corrija os dados ou desmarque Ativo; com o filtro "Só ativos" marcado, ele some da lista.

P: Minha empresa transportadora não aparece como emitente do CT-e ou do MDF-e.
R: Em Cadastros → Cadastros — Entidades → Empresas, edite a empresa e marque a finalidade Transportadora. Confira também o RNTRC na aba Registros.

P: Salvei o CT-e (ou o MDF-e). Ele já foi transmitido?
R: Não. Salvar CT-e e Salvar MDF-e gravam um rascunho para conferência. Só o botão Autorizar SEFAZ, na lista, transmite o documento.

P: O Espelho do CT-e transmite o conhecimento?
R: Não. O Espelho mostra uma prévia. Só o Autorizar SEFAZ transmite.

P: O CIOT é obrigatório?
R: Sim, em todo frete remunerado, e em cada frete do motorista autônomo (TAC). Você pode gerar pelo botão Gerar CIOT via ANTT ou, se já emitiu no site da ANTT, informar o número e o código verificador e clicar em Usar este CIOT.

P: Informei o CIOT que eu já tinha. Por que o MDF-e mostra "INFORMADO"?
R: Porque ele foi digitado, e não gerado pelo Arato. A tela mostra "✓ INFORMADO — emitido fora do Arato" para diferenciar de um CIOT gerado via ANTT. O CIOT do CT-e é herdado pelo MDF-e.

P: Meu CT-e não aparece para vincular no MDF-e.
R: O MDF-e só vincula CT-e autorizado. Se o CT-e ainda está em rascunho, autorize-o primeiro ou informe as notas da carga em NF-e avulsas, pela chave de acesso.

P: Como lanço o frete do motorista autônomo que não tem CT-e?
R: No Acerto de Frete (TAC), use o item Frete (sem CT-e): escreva a descrição e informe as toneladas e o valor por tonelada. O valor é calculado (toneladas × R$/t). Os fretes com CT-e autorizado no mês aparecem para importar.

P: O líquido do acerto ficou negativo.
R: Os descontos (combustível, adiantamentos e outros) são maiores que os fretes e bônus, ou seja, o motorista deve à fazenda no mês. Confira se faltou lançar algum frete.

P: O acerto não mostra nenhum motorista para abrir.
R: A lista mostra só os motoristas TAC sem acerto no mês escolhido. Se todos já têm acerto, nenhum aparece. Confira também se o motorista está cadastrado como autônomo (sem transportadora).

P: O que acontece quando fecho o acerto?
R: Ao clicar em Fechar Acerto e Gerar CP e confirmar, o acerto fica Fechado e o líquido vai para o Contas a Pagar do motorista.

P: Registrei a carga. Onde vejo o que já foi entregue do contrato?
R: Na Expedição de Grãos, em Contratos a entregar (contratado, entregue e saldo), em Contratos de Grãos → aba Posição de Estoque, e em Expedição → Romaneios de Saída, com as cargas agrupadas por contrato.

# 5. Financeiro

Este bloco cobre o dia a dia do dinheiro da fazenda: contas a pagar e a receber, adiantamentos e previsões, funcionários e folha de pagamento (com 13º salário, rescisão e folha de empresa do grupo), tesouraria e aplicações, conciliação bancária, contratos financeiros, seguros e consórcios e, por fim, os relatórios financeiros. Siga nessa ordem: primeiro os lançamentos a pagar e a receber, depois a folha, depois o controle das contas bancárias e, por último, os relatórios, que só mostram o que já foi lançado.

Antes de começar o bloco, confira se já existem as contas bancárias, as formas de pagamento, os centros de custo e as operações gerenciais (Cadastros → Cadastros — Financeiro e Configurações → Sistema → Operações Gerenciais). Quase todas as telas deste bloco pedem esses dados.

## Lançar uma conta a pagar

Onde fica: Financeiro → Contas a Pagar / Receber → Contas a Pagar.

Para que serve: registrar o que a fazenda tem a pagar e acompanhar os vencimentos. As notas de fornecedor processadas, a folha, os contratos financeiros, os seguros e os consórcios já geram seus títulos aqui sozinhos; o Novo Lançamento é para as contas avulsas, como um boleto de serviço sem nota.

Antes de começar:
- O produtor e o fornecedor cadastrados (Cadastros → Cadastros — Entidades).
- A conta bancária (ou a Conta Caixa), a forma de pagamento, o centro de custo e a operação gerencial cadastrados.
- A safra e o ciclo, se o gasto deve cair no custo de uma lavoura.

Passo a passo:
1. No dock, clique em Financeiro, depois em Contas a Pagar / Receber e em Contas a Pagar.
2. Use os filtros do alto para ver só o que interessa: situação, vencimento e produtor.
3. Clique em + Novo Lançamento.
4. Escolha o Produtor e o Fornecedor.
5. Informe o número do documento, o tipo do documento (por exemplo, boleto) e a operação gerencial.
6. Escreva a descrição, o valor total e o primeiro vencimento.
7. Escolha a forma de pagamento, a conta, a safra, o ciclo e o centro de custo. É isso que faz o custo cair na lavoura certa.
8. Em Condição de pagamento, escolha À vista ou Parcelado.
9. Se for Parcelado, informe o número de parcelas e a frequência (por exemplo, duas parcelas mensais) e clique em Gerar. Confira as parcelas geradas.
10. Clique em Criar parcelas (o botão mostra quantas parcelas serão criadas, como "Criar 2 parcelas") e confirme na janela "Confirmar ação".

O que acontece depois: cada parcela vira um título em aberto na lista, com o seu vencimento, e passa a aparecer no Fluxo de Caixa Previsto e no relatório de CP / CR. O valor entra no custo da safra, do ciclo e do centro de custo escolhidos.

Cuidados:
- O campo de valor conta os centavos: digitando só números, 480000 vira 4.800,00. Confira o valor antes de gerar as parcelas.
- O filtro de produtor não fica salvo: ao recarregar a página ou voltar para a tela, escolha o produtor de novo.
- As parcelas de contratos financeiros ficam escondidas na lista padrão. Para vê-las, use o filtro Contratos financeiros.
- Sempre preencha safra, ciclo e centro de custo quando o gasto for da lavoura; sem eles, o valor não aparece no custo do ciclo.

## Pagar (baixar) uma conta a pagar

Onde fica: Financeiro → Contas a Pagar / Receber → Contas a Pagar.

Para que serve: registrar que um título foi pago, tirando-o da lista de abertos e lançando a saída na conta bancária.

Antes de começar: o título precisa estar em aberto na lista.

Passo a passo:
1. Abra Contas a Pagar e localize o título (use os filtros de situação, vencimento e produtor).
2. Clique no título. Abre a janela Detalhes do lançamento.
3. Clique em Baixar.
4. Se o pagamento tiver nota fiscal, vincule a nota em Vincular NF. Se não tiver (por exemplo, um boleto de serviço sem nota), clique em Baixar sem NF.
5. Confira o valor pago, a data do pagamento, a forma de pagamento e a conta de onde saiu o dinheiro.
6. Se houver multa, juros ou desconto, informe nos campos próprios.
7. Se quiser, anexe o comprovante.
8. Clique em Confirmar Baixa e confirme na janela "Confirmar ação".

O que acontece depois: o título passa para baixado. Nos parcelados, só a parcela baixada sai dos abertos; as demais continuam em aberto com os seus vencimentos. O valor sai do saldo da conta escolhida e passa a aparecer no Fluxo de Caixa Realizado e na Posição Bancária.

Cuidados:
- Confira a conta escolhida na baixa: é ela que terá o saldo reduzido, e é com ela que o extrato será conciliado depois.
- Um pagamento que já aparece no extrato do banco também pode ser baixado direto pela Conciliação Bancária, com o botão Baixar e Conciliar (veja a rotina de conciliação).

## Lançar uma conta a receber

Onde fica: Financeiro → Contas a Pagar / Receber → Contas a Receber.

Para que serve: registrar os valores que a fazenda tem a receber, como vendas, arrendamentos e serviços prestados. Os contratos de venda e as cargas faturadas já geram seus títulos aqui; o Novo Lançamento é para os valores avulsos.

Antes de começar:
- O produtor e o cliente cadastrados (Cadastros → Cadastros — Entidades → Pessoas e Entidades).
- A conta bancária de recebimento, a operação gerencial de receita e, se for o caso, a safra, o ciclo e o centro de custo.

Passo a passo:
1. No dock, clique em Financeiro, depois em Contas a Pagar / Receber e em Contas a Receber.
2. Clique em + Novo Lançamento.
3. Escolha o Produtor e o Cliente.
4. Informe o número e o tipo do documento (por exemplo, um recibo) e a operação gerencial (por exemplo, prestação de serviço).
5. Escreva a descrição, o valor e o vencimento.
6. Escolha a forma e a conta de recebimento, a safra, o ciclo e o centro de custo.
7. Em Condição de pagamento, deixe À vista (ou escolha Parcelado e gere as parcelas, como no Contas a Pagar).
8. Clique em Salvar Lançamento e confirme.

O que acontece depois: o título aparece na lista, em aberto, e entra como entrada prevista no Fluxo de Caixa Previsto.

Cuidados:
- Se uma carga ou um contrato de venda for excluído, o título a receber gerado por ele pode continuar na lista (o aviso da exclusão diz quando isso acontece). Confira o Contas a Receber depois de excluir uma carga.

## Receber (baixar) uma conta a receber

Onde fica: Financeiro → Contas a Pagar / Receber → Contas a Receber.

Para que serve: registrar que o cliente pagou, colocando o valor no saldo da conta bancária.

Antes de começar: o título precisa estar em aberto na lista.

Passo a passo:
1. Abra Contas a Receber e clique no título em aberto.
2. Em Detalhes do lançamento, clique em Baixar.
3. Confira o valor recebido e a data.
4. Escolha a conta bancária em que o dinheiro entrou.
5. Clique em Confirmar Baixa e confirme.

O que acontece depois: o título sai dos abertos e passa para a aba Baixados. O valor entra no saldo da conta escolhida e aparece no Fluxo de Caixa Realizado e na Posição Bancária.

Cuidados:
- A baixa a receber não pede nota fiscal nem forma de pagamento: só valor, data e conta.
- Use as abas da lista (em aberto, todos, baixados) para encontrar um título que já foi recebido.

## Lançar um adiantamento a fornecedor

Onde fica: Financeiro → Contas a Pagar / Receber → Adiantamentos a Fornecedores.

Para que serve: registrar um pagamento feito antes da entrega da mercadoria (por exemplo, um adiantamento de fertilizantes), deixando um crédito com o fornecedor até a nota chegar.

Antes de começar:
- O fornecedor cadastrado.
- A conta bancária de onde sai o dinheiro e a safra.

Passo a passo:
1. No dock, clique em Financeiro, depois em Contas a Pagar / Receber e em Adiantamentos a Fornecedores.
2. Repare nas abas da tela: os adiantamentos ficam separados por situação (abertos, aplicados e cancelados).
3. Clique em + Novo Adiantamento.
4. Escolha o Fornecedor.
5. Escreva a descrição e o número do pedido, e confira a data de emissão e a previsão de entrega.
6. Informe o valor, a conta bancária e a safra.
7. Se o dinheiro já saiu, marque Pagamento já realizado.
8. Clique em Salvar Adiantamento e confirme.

O que acontece depois: o adiantamento aparece na aba dos abertos e fica assim até ser aplicado nas notas do fornecedor. Com Pagamento já realizado marcado, o Arato registra a saída de caixa na conta escolhida e libera o crédito com o fornecedor.

Cuidados:
- Sem marcar Pagamento já realizado, a saída de caixa não é registrada. Marque só quando o dinheiro de fato saiu.
- Como aplicar o adiantamento numa nota do fornecedor: Não verificado nas aulas.

## Lançar uma previsão de gastos

Onde fica: Financeiro → Contas a Pagar / Receber → Previsão de Gastos.

Para que serve: registrar um gasto que ainda vai acontecer, mas ainda não tem nota nem conta a pagar (por exemplo, o diesel da colheita), para o fluxo de caixa mostrar o que ainda vai sair e para comparar o previsto com o realizado.

Antes de começar: a operação gerencial, a fazenda, o produtor, a safra, o ciclo e o centro de custo cadastrados.

Passo a passo:
1. No dock, clique em Financeiro, depois em Contas a Pagar / Receber e em Previsão de Gastos.
2. Clique em + Nova Previsão.
3. Escolha a operação gerencial (OG) e a fazenda.
4. Escolha o produtor, a safra, o ciclo e o centro de custo.
5. Escreva a descrição, o valor previsto e o vencimento.
6. Clique em Lançar previsão e confirme.

O que acontece depois: a previsão entra no Fluxo de Caixa Previsto e no relatório de Gastos por Classificação (quando a natureza inclui previsões). Os gastos reais da mesma operação gerencial, como notas e contas a pagar, vão consumindo o valor previsto.

Cuidados:
- O campo Valor previsto não conta os centavos, ao contrário do Contas a Pagar: digitar 3000000 vira 3 milhões de reais. Digite o valor em reais (para trinta mil reais, 30000) e confira antes de lançar.
- A previsão só é consumida pelos gastos lançados na mesma operação gerencial. Use a mesma OG nas notas e contas a pagar desse gasto.

## Comparar o previsto com o realizado

Onde fica: Financeiro → Contas a Pagar / Receber → Previsão de Gastos → aba Previsto × Realizado.

Para que serve: ver, por operação gerencial, quanto foi previsto e quanto já foi gasto.

Antes de começar: ter previsões lançadas e gastos lançados nas mesmas operações gerenciais.

Passo a passo:
1. Abra Previsão de Gastos.
2. Clique na aba Previsto × Realizado.
3. Escolha o período (data inicial e final).
4. Clique em Gerar.

O que acontece depois: a tela mostra, para cada operação gerencial, o valor previsto e o realizado no período. Nada é gravado.

Cuidados:
- Escolha um período que cubra os vencimentos das previsões; previsões fora do período não aparecem.

## Cadastrar um funcionário

Onde fica: Cadastros → Cadastros — Entidades → Funcionários.

Para que serve: cadastrar quem trabalha para o produtor ou para uma empresa do grupo. O cadastro é a base da folha de pagamento, do 13º, da rescisão, do custo das operações e do eSocial.

Antes de começar:
- O produtor (ou a empresa do grupo) que é o empregador.
- O centro de custo para onde vai o salário.
- As funções (cargos), que ficam na aba Funções da mesma tela.

Passo a passo:
1. No dock, clique em Cadastros, depois em Cadastros — Entidades e em Funcionários.
2. Se a função ainda não existir, cadastre-a na aba Funções.
3. Na aba dos funcionários, clique em + Novo.
4. Em Dados Pessoais, informe o nome completo e os documentos: CPF, RG, data de nascimento, PIS e carteira de trabalho. Eles são usados na folha e no eSocial.
5. Escolha o Vínculo (CLT, diarista, empreiteiro ou outro), a função de contratação e a área de trabalho (operacional, no campo, ou administrativa, no escritório).
6. Informe a data de admissão e, se quiser, o banco para pagamento.
7. Vincule o empregador: o produtor rural que contrata, ou, se quem contrata é uma empresa do grupo, escolha a empresa em Empresa vinculada.
8. Escolha o centro de custo.
9. Abra a aba Remuneração.
10. Informe o salário base da carteira. O líquido é calculado sozinho, descontando INSS e imposto de renda.
11. Confira os benefícios e os encargos (FGTS, INSS, provisão de 13º e de férias). O Arato já traz os percentuais; ajuste se precisar.
12. Confira o custo mensal estimado do funcionário.
13. Clique em Salvar Funcionário e confirme.

O que acontece depois: o funcionário aparece na lista, com o vínculo, a função, o salário e o custo total estimado. A partir daí ele entra automaticamente nas folhas do seu empregador, no cálculo do 13º e fica disponível para rescisão.

Cuidados:
- O salário conta os centavos: para três mil e quinhentos reais, digite 350000 (ou digite com a vírgula).
- A área de trabalho separa o custo da lavoura (operacional) do custo de gestão (administrativo). Escolha com atenção.
- O empregador muda os encargos. Funcionário de produtor rural segue os encargos do empregador rural (como o Funrural). Funcionário com Empresa vinculada (pessoa jurídica) tem encargos de empresa: INSS do empregador de 20%, mais RAT e Sistema S. Confira o custo total na aba Remuneração depois de escolher o empregador.
- O funcionário só entra na folha do empregador ao qual está vinculado. Se ele não aparecer na folha, confira o produtor ou a Empresa vinculada no cadastro.

## Fazer a folha de pagamento do mês

Onde fica: Financeiro → Contas a Pagar / Receber → Folha de Pagamento.

Para que serve: calcular os salários do mês de um empregador, com INSS, imposto de renda e líquido de cada funcionário, e lançar no Contas a Pagar os salários e as guias de encargos.

Antes de começar:
- Os funcionários cadastrados e vinculados ao empregador (veja a rotina anterior).
- Saber a competência (mês da folha) e a data de pagamento.

Passo a passo:
1. No dock, clique em Financeiro, depois em Contas a Pagar / Receber e em Folha de Pagamento.
2. Escolha o empregador e a competência, e clique em + Nova Folha.
3. Confira a grade: a folha já traz todos os funcionários do empregador, com INSS, imposto de renda e salário líquido calculados.
4. Confira a competência e informe a data de pagamento.
5. Deixe marcado Gerar encargos, para o Arato lançar as guias de FGTS e INSS patronal no Contas a Pagar.
6. Na grade, ajuste para cada funcionário as gratificações, horas extras e descontos do mês, se houver.
7. Clique em Salvar Folha e confirme.
8. A folha fica em rascunho na lista, com o bruto, o líquido e os encargos patronais. Confira os valores. Enquanto estiver em rascunho, ainda dá para corrigir.
9. Quando estiver tudo certo, clique em Fechar Folha e confirme.

O que acontece depois: a folha fica fechada e o Arato lança no Contas a Pagar um título para o líquido de cada funcionário, com vencimento na data de pagamento informada, e, com Gerar encargos marcado, as guias de FGTS e INSS patronal (com vencimento no dia 20 do mês seguinte à competência). Os títulos aparecem em aberto, ligados à folha, prontos para pagar.

Cuidados:
- A folha é aberta por competência e por empregador. Cada empregador (produtor ou empresa do grupo) tem a sua própria folha no mês.
- A lista de folhas agrupa por competência. Quando há mais de um empregador no mesmo mês, use Ver empregadores para abrir a linha de cada um.
- Sem Gerar encargos marcado, as guias de FGTS e INSS patronal não vão para o Contas a Pagar e precisam ser lançadas à mão.
- Feche a folha só depois de conferir: é o fechamento que gera os títulos a pagar.
- O INSS e o imposto de renda calculados são uma estimativa. Confira com o contador.
- A Apuração Mensal do eSocial (Fiscal → Obrigações → eSocial Rural) ainda não lê a folha fechada e pode mostrar INSS e líquido diferentes. Para pagar, use os valores da folha fechada.

## Fazer a folha de uma empresa do grupo

Onde fica: Cadastros → Cadastros — Entidades → Funcionários (campo Empresa vinculada) e Financeiro → Contas a Pagar / Receber → Folha de Pagamento.

Para que serve: fazer a folha dos funcionários contratados por uma pessoa jurídica do grupo (por exemplo, a transportadora), separada da folha do produtor rural e com os encargos de empresa.

Antes de começar:
- A empresa cadastrada em Cadastros → Cadastros — Entidades → Empresas.
- O funcionário cadastrado com essa empresa em Empresa vinculada.

Passo a passo:
1. No dock, clique em Cadastros, depois em Cadastros — Entidades e em Funcionários.
2. Clique em + Novo e informe o nome e os documentos.
3. Escolha o vínculo, a função e a área de trabalho.
4. Informe a data de admissão. Em Empresa vinculada, escolha a empresa que contrata.
5. Na aba Remuneração, informe o salário base.
6. Confira os encargos: como quem contrata é uma empresa, e não o produtor rural, aparecem o INSS do empregador de 20%, o RAT e o Sistema S. Confira o custo total da empresa.
7. Clique em Salvar Funcionário e confirme.
8. Agora vá em Financeiro → Contas a Pagar / Receber → Folha de Pagamento.
9. Clique em + Nova Folha. Informe a competência e escolha como empregador a empresa.
10. Informe a data de pagamento e deixe marcado Gerar encargos.
11. Confira a linha de cada funcionário: salário, INSS, imposto de renda e líquido.
12. Clique em Salvar Folha e confirme.
13. Na lista, clique em Ver empregadores na linha da competência e confira o bruto, o líquido e os encargos da empresa.
14. Clique em Fechar Folha e confirme.

O que acontece depois: aparece a mensagem de folha fechada e CPs gerados. O líquido de cada funcionário e os encargos da empresa vão para o Contas a Pagar.

Cuidados:
- O que define os encargos é o empregador do cadastro. Funcionário com Empresa vinculada tem encargos de empresa (INSS do empregador 20%, RAT e Sistema S); funcionário do produtor rural usa o Funrural. Se os encargos estiverem errados, confira primeiro o cadastro do funcionário.
- Na mesma competência, a folha do produtor e a da empresa são folhas separadas. Confira se escolheu o empregador certo antes de salvar.
- O menu também tem o item Financeiro → Contas a Pagar / Receber → Folha de Pagamento — Empresa. O uso dessa tela: Não verificado nas aulas. A rotina acima, pela Folha de Pagamento com a empresa como empregador, é a que foi conferida.

## Lançar o 13º salário

Onde fica: Financeiro → Contas a Pagar / Receber → Folha de Pagamento → aba 13º Salário.

Para que serve: calcular o 13º salário de cada funcionário no ano e lançar as duas parcelas no Contas a Pagar.

Antes de começar: os funcionários cadastrados, com data de admissão e salário base.

Passo a passo:
1. No dock, clique em Financeiro, depois em Contas a Pagar / Receber e em Folha de Pagamento.
2. Clique na aba 13º Salário.
3. Escolha o ano.
4. Escolha a Base do 13º: só o salário da carteira, ou o salário mais o complemento.
5. Confira a tabela: o Arato calcula os avos de cada funcionário no ano, a base e o 13º bruto. Se precisar, ajuste a base de um funcionário na própria tabela (por exemplo, para incluir a média de horas extras).
6. Para a 1ª parcela, informe o percentual (no mínimo 50%) e o vencimento (até 30 de novembro).
7. Clique em Lançar 1ª parcela e, na confirmação, em Lançar no Contas a Pagar.
8. Para a 2ª parcela, confira o vencimento (até 20 de dezembro).
9. Clique em Lançar 2ª parcela e confirme.

O que acontece depois: cada parcela de cada funcionário vira um título em aberto no Contas a Pagar, em nome do funcionário, com o vencimento informado. A 1ª parcela vai sem descontos. A 2ª parcela é o restante, já com o desconto de INSS e imposto de renda. As parcelas pagas passam a ser descontadas numa eventual rescisão no mesmo ano.

Cuidados:
- Sem marcar nenhum funcionário, os botões de lançar lançam todos os funcionários que ainda não têm aquela parcela. Para lançar só alguns, marque-os antes.
- Os avos dependem da data de admissão: quem foi admitido no fim do ano recebe só os avos proporcionais.
- O INSS e o imposto de renda da 2ª parcela são uma estimativa. Confira com o contador.
- Cada parcela pode ser estornada separadamente, se for lançada errada. O passo a passo do estorno: Não verificado nas aulas.

## Fazer a rescisão de um funcionário

Onde fica: Financeiro → Contas a Pagar / Receber → Folha de Pagamento → aba Rescisões.

Para que serve: calcular as verbas rescisórias de um funcionário desligado, lançar no Contas a Pagar o líquido, o FGTS e a multa, e desligar o funcionário.

Antes de começar:
- O funcionário cadastrado e ativo.
- O tipo de desligamento, a data e o tipo de aviso prévio.
- O extrato do FGTS do funcionário, para conferir o saldo.

Passo a passo:
1. No dock, clique em Financeiro, depois em Contas a Pagar / Receber e em Folha de Pagamento.
2. Clique na aba Rescisões e escolha o funcionário.
3. Escolha o tipo de desligamento, a data e o aviso prévio (por exemplo, dispensa sem justa causa, com aviso indenizado).
4. Confira as verbas calculadas: saldo de salário, aviso prévio, férias proporcionais com um terço e o INSS. Todos os valores podem ser editados.
5. Se precisar, adicione uma verba ou outros descontos.
6. Confira, embaixo, o líquido a pagar, o FGTS do mês e a multa de 40%.
7. Corrija o saldo do FGTS com o extrato do funcionário.
8. Confira o prazo em Pagar até (dez dias corridos) e, se quiser, escreva uma observação.
9. Se quiser, veja a prévia do comprovante antes de lançar.
10. Clique em Lançar rescisão e confirme.

O que acontece depois: o líquido, o FGTS e a multa vão para o Contas a Pagar; os salários já lançados para depois da data do desligamento são cancelados; e o funcionário fica desligado. A rescisão aparece na lista da aba, com o líquido, o FGTS e a data de pagamento.

Cuidados:
- O cálculo desconta o 13º já pago no ano (as parcelas lançadas na aba 13º Salário), mas não soma o 13º proporcional como provento. Por isso, o líquido pode sair menor que o devido. Antes de lançar, calcule o 13º proporcional (pela CLT, contando a projeção do aviso prévio indenizado) e inclua-o com Adicionar verba, ou ajuste as verbas manualmente. Confira o resultado com o contador.
- O FGTS da tela é sobre o mês; o saldo de FGTS para a multa deve ser conferido com o extrato.
- Confira a data do desligamento: é ela que define quais salários futuros serão cancelados.
- Todas as verbas são editáveis. Use a prévia do comprovante para revisar antes de lançar.

## Transferir dinheiro entre contas (tesouraria)

Onde fica: Financeiro → Tesouraria → Lançamento de Tesouraria.

Para que serve: registrar movimentos entre contas que não são compra nem venda, como transferências entre contas da fazenda, aplicações e mútuos.

Antes de começar: as duas contas (origem e destino) cadastradas em Cadastros → Cadastros — Financeiro → Contas Bancárias.

Passo a passo:
1. No dock, clique em Financeiro, depois em Tesouraria e em Lançamento de Tesouraria.
2. Clique em + Novo Lançamento.
3. Escolha o tipo de lançamento (por exemplo, transferência entre contas).
4. Escolha a conta de origem e a conta de destino.
5. Informe o valor e a data.
6. Clique em Salvar e confirme.

O que acontece depois: o Arato cria dois lançamentos, a saída da conta de origem e a entrada na conta de destino, e a transferência aparece na lista. Os saldos das duas contas mudam na Posição Bancária, e o movimento aparece em Movimentos de Tesouraria.

Cuidados:
- Os tipos de lançamento vêm de Financeiro → Tesouraria → Operações de Tesouraria. Lá ficam tipos como transferência e aplicação financeira, e você pode criar outros em + Nova Operação.

## Criar uma conta de investimento

Onde fica: Cadastros → Cadastros — Financeiro → Contas Bancárias.

Para que serve: ter uma conta própria para o dinheiro aplicado, separada da conta corrente. Ela é obrigatória para registrar uma aplicação financeira.

Antes de começar: o titular (produtor ou empresa) e o banco cadastrados.

Passo a passo:
1. No dock, clique em Cadastros, depois em Cadastros — Financeiro e em Contas Bancárias.
2. Clique em + Nova Conta.
3. Informe o nome da conta, o titular e o banco.
4. Em tipo, escolha Conta Investimento.
5. Clique em Salvar e confirme.

O que acontece depois: a conta passa a aparecer no campo de conta investimento da Nova Aplicação e na Posição Bancária.

## Registrar uma aplicação financeira

Onde fica: Financeiro → Tesouraria → Aplicações Financeiras.

Para que serve: registrar um investimento (por exemplo, um CDB), com a saída da conta corrente e a entrada na conta investimento, a taxa e o vencimento.

Antes de começar:
- A conta corrente de onde sai o dinheiro.
- A conta investimento para onde ele vai (veja a rotina anterior).

Passo a passo:
1. No dock, clique em Financeiro, depois em Tesouraria e em Aplicações Financeiras.
2. Clique em + Nova Aplicação.
3. Informe a descrição, o tipo (por exemplo, CDB) e a instituição.
4. Escolha a conta corrente de onde sai o dinheiro e a conta investimento para onde ele vai.
5. Informe o valor, a taxa, o indexador e o vencimento.
6. Clique em Salvar e confirme.

O que acontece depois: a aplicação aparece na lista, com o valor aplicado. O dinheiro sai da conta corrente e entra na conta investimento.

Cuidados:
- No cartão da aplicação, a conta corrente pode aparecer como um código em vez do nome; só a conta investimento aparece pelo nome. Isso não afeta os saldos.
- A Nova Aplicação não pede o produtor. Na Auditoria do LCDPR, os lançamentos do aporte podem aparecer como "Sem titular identificado". Confira o titular das contas usadas e trate esses lançamentos na auditoria do LCDPR.
- Resgates, rendimentos e vencimento da aplicação: Não verificado nas aulas.

## Conciliar o extrato bancário

Onde fica: Financeiro → Tesouraria → Conciliação Bancária.

Para que serve: comparar o extrato do banco com os lançamentos do Arato, baixar os títulos pagos ou recebidos e lançar o que só existe no banco (como tarifas), até a conta ficar 100% conciliada.

Antes de começar:
- O extrato da conta no formato OFX, baixado no site ou aplicativo do banco.
- Os títulos a pagar e a receber do período já lançados no Arato.

Passo a passo:
1. No dock, clique em Financeiro, depois em Tesouraria e em Conciliação Bancária.
2. Escolha a conta bancária e clique em Importar OFX. Selecione o arquivo do extrato.
3. O Arato lê o arquivo e mostra o resumo da importação: o que conciliou sozinho, as sugestões e o que ficou pendente. Clique em Revisar.
4. Na tela de revisão, o extrato fica à direita e as contas a pagar e a receber em aberto ficam à esquerda.
5. Para uma linha do extrato que corresponde a um título em aberto (por exemplo, o pagamento de um boleto), clique em Vincular.
6. Procure o título correspondente. Se ele vence em outra data, busque pelo nome do fornecedor ou cliente.
7. Marque o título, confira se a diferença ficou zerada e clique em Baixar e Conciliar.
8. Para uma linha que não tem lançamento no Arato (por exemplo, uma tarifa bancária), clique em + Tesouraria.
9. Confira o valor e a descrição e escolha a operação gerencial (por exemplo, tarifas bancárias).
10. Se a mesma linha se repete todo mês, marque Fazer o mesmo sempre.
11. Clique em Salvar e Conciliar e confirme.
12. Repita até todas as linhas ficarem conciliadas (a tela mostra 100% conciliado).

O que acontece depois: os títulos vinculados ficam baixados na data do extrato; as linhas lançadas por + Tesouraria viram lançamentos de tesouraria; e, com Fazer o mesmo sempre, as próximas importações lançam e conciliam aquela linha sozinhas. O saldo da conta no Arato passa a bater com o extrato, o que você confere na Posição Bancária.

Cuidados:
- Com Fazer o mesmo sempre marcado, o Salvar e Conciliar pede duas confirmações seguidas: a primeira salva a tesouraria e a segunda cria a regra da linha. Confirme as duas. Se fechar a segunda achando que é repetida, a regra não é criada.
- O botão Excluir de uma importação na aba Histórico pede confirmação, mas ainda não apaga a importação. Se importou um OFX errado, ignore as linhas dele (as linhas ignoradas ficam em Inconsistências) em vez de conciliá-las, e importe o arquivo certo.
- Escolha a conta certa antes de importar: o extrato é conciliado com a conta selecionada.

## Conferir a posição bancária

Onde fica: Financeiro → Relatórios Financeiros → Posição Bancária.

Para que serve: ver o saldo de cada conta bancária e o que está previsto para ela.

Passo a passo:
1. No dock, clique em Financeiro, depois em Relatórios Financeiros e em Posição Bancária.
2. Confira a Posição por Conta: o saldo inicial, as entradas e saídas realizadas, o saldo atual e o saldo projetado de cada conta.

O que acontece depois: nada é gravado; é só consulta. Depois de uma conciliação completa, o saldo atual da conta deve ser igual ao saldo final do extrato.

Cuidados:
- Se o saldo atual não bater com o extrato, volte à Conciliação Bancária e procure linhas pendentes ou baixas feitas na conta errada.

## Cadastrar um contrato financeiro

Onde fica: Financeiro → Complemento Financeiro → Contratos Financeiros.

Para que serve: registrar financiamentos e empréstimos (custeio, investimento, CPR e outros), com a liberação do dinheiro, as parcelas de amortização e juros, as garantias e o centro de custo, e acompanhar o endividamento.

Antes de começar:
- O produtor que tomou o crédito e o banco credor cadastrados.
- A conta onde o banco deposita e a conta onde debita as parcelas.
- A safra e o centro de custo para onde vai o dinheiro.

Passo a passo:
1. No dock, clique em Financeiro, depois em Complemento Financeiro e em Contratos Financeiros.
2. Na lista, use os filtros se quiser e clique em + Novo Contrato.
3. Se tiver o PDF da cédula, anexe no campo de anexo: o Arato lê o contrato e preenche os campos, e você só revisa. Se não tiver, preencha à mão.
4. Na identificação, informe a descrição, o tipo de contrato, a linha de crédito, o número da cédula e o tipo de cálculo (por exemplo, SAC).
5. Escolha o produtor que tomou o crédito e o banco credor.
6. Informe o valor financiado, a data do contrato, a periodicidade e a taxa de juros ao ano.
7. Escolha a conta onde o banco deposita, a conta onde ele debita as parcelas e a forma de pagamento.
8. Clique em Salvar e continuar e confirme. O contrato fica salvo e as outras abas se liberam.
9. Na aba Liberação, informe a data e o valor que o banco liberou e clique em Adicionar. Repita para cada liberação.
10. Na aba Pagamento, informe o número de parcelas, a data do primeiro pagamento e a periodicidade, e clique em Calcular Parcelas.
11. Confira a tabela, com a amortização e os juros de cada parcela, e clique em Salvar Parcelas e Lançar no CP.
12. Na aba Garantias, informe o que garante o contrato (por exemplo, hipoteca de primeiro grau da matrícula da fazenda) e clique em + Adicionar.
13. Na aba Centro de Custo, informe para qual safra e centro de custo vai o dinheiro, com o percentual, e clique em Salvar Rateio.
14. Clique em Fechar.

O que acontece depois: cada liberação vira um título a receber (recebimento de financiamento) no Contas a Receber. Cada parcela vira dois títulos no Contas a Pagar, um de amortização e um de juros. O contrato aparece na lista com a taxa, o valor e a situação, e entra no relatório de Endividamento.

Cuidados:
- As parcelas do contrato não aparecem na lista padrão do Contas a Pagar. Para vê-las, clique no filtro Contratos financeiros.
- Excluir o contrato apaga também o título a receber da liberação e os títulos a pagar das parcelas.
- Na aba Movimentações, a linha da liberação pode mostrar um saldo devedor dobrado (o principal somado à liberação). A linha da parcela seguinte volta a mostrar o saldo certo. Use o relatório de Endividamento para conferir o total da dívida.
- Leitura automática do PDF da cédula: Não verificado nas aulas. Se usar, revise todos os campos que ela preencher.

## Acompanhar o endividamento

Onde fica: Financeiro → Relatórios Financeiros → Endividamento.

Para que serve: ver todas as dívidas dos contratos financeiros, o que vence em cada ano e o total da dívida.

Antes de começar: ter contratos financeiros cadastrados, com as parcelas calculadas.

Passo a passo:
1. No dock, clique em Financeiro, depois em Relatórios Financeiros e em Endividamento.
2. Confira o relatório: os contratos, o valor que vence em cada ano e o total.

O que acontece depois: nada é gravado; é só consulta.

## Cadastrar um seguro (apólice)

Onde fica: Financeiro → Complemento Financeiro → Seguros / Apólices.

Para que serve: registrar as apólices de seguro (máquinas, lavoura, imóveis e outros ramos), com o bem segurado, a vigência e o prêmio, e lançar as parcelas do prêmio no Contas a Pagar.

Antes de começar:
- O produtor segurado.
- A seguradora cadastrada como fornecedor (dá para cadastrar na hora).
- O bem segurado cadastrado (por exemplo, a máquina em Cadastros → Cadastros — Patrimônio → Máquinas e Veículos).

Passo a passo:
1. No dock, clique em Financeiro, depois em Complemento Financeiro e em Seguros / Apólices.
2. Repare nas abas: as apólices, os prêmios a pagar (Prêmios Pendentes) e os sinistros (Sinistros).
3. Clique em + Nova Apólice.
4. Escolha o produtor segurado e informe o número da apólice.
5. Escolha a seguradora. Se ela ainda não estiver cadastrada, clique em + Cadastrar.
6. Escolha o ramo, a corretora e a vigência (início e fim).
7. Na aba Cobertura / Bem, vincule o bem segurado e informe a importância segurada.
8. Na aba Financeiro, informe o prêmio anual e como ele será pago: À vista ou Parcelado. Se for Parcelado, informe as parcelas e a frequência e clique em Gerar.
9. Confira as parcelas e clique em Salvar Apólice e confirme.

O que acontece depois: a apólice aparece na lista, e as parcelas do prêmio vão para o Contas a Pagar. Na aba Prêmios Pendentes ficam as parcelas a pagar.

Cuidados:
- A seguradora é um fornecedor: confira se já não existe antes de usar + Cadastrar, para não duplicar.
- Confira a vigência: ela define o período coberto e é a referência para registrar um sinistro.

## Registrar um sinistro

Onde fica: Financeiro → Complemento Financeiro → Seguros / Apólices → (na apólice) Sinistro.

Para que serve: registrar uma ocorrência coberta pelo seguro (por exemplo, um incêndio numa máquina) e acompanhar a análise e o pagamento da indenização.

Antes de começar:
- A apólice cadastrada e vigente na data da ocorrência.
- O número do protocolo aberto na seguradora, se já houver.

Passo a passo:
1. No dock, clique em Financeiro, depois em Complemento Financeiro e em Seguros / Apólices.
2. Na apólice, clique em Sinistro.
3. Informe a data da ocorrência e a data da comunicação à seguradora.
4. Descreva o que aconteceu.
5. Informe o valor reclamado, o número do protocolo da seguradora e a situação (por exemplo, Em Análise).
6. Clique em Salvar Sinistro e confirme.

O que acontece depois: o sinistro fica na aba Sinistros, com a situação informada.

Cuidados:
- Quando a seguradora pagar, abra o sinistro na aba Sinistros, clique para editar, informe o valor indenizado e mude a situação para Pago.
- Se o pagamento da indenização gera um título a receber ou um lançamento na conta: Não verificado nas aulas. Confira o Contas a Receber e, se não houver título, registre o recebimento pelo Contas a Receber ou pela conciliação do extrato.

## Cadastrar um consórcio

Onde fica: Financeiro → Complemento Financeiro → Consórcios.

Para que serve: registrar uma cota de consórcio (por exemplo, a carta de crédito de uma colheitadeira), com as taxas e o plano de parcelas, e lançar as parcelas no Contas a Pagar.

Antes de começar: os dados da cota (administradora, número da cota e do grupo, crédito, taxas, número de parcelas e início) e o consorciado (produtor).

Passo a passo:
1. No dock, clique em Financeiro, depois em Complemento Financeiro e em Consórcios.
2. Clique em + Novo Consórcio.
3. Informe a administradora, o número da cota e o grupo.
4. Escolha o tipo de bem (por exemplo, Máquina) e descreva o bem.
5. Informe o valor do crédito, a taxa de administração e o fundo de reserva. O total a pagar é calculado sozinho.
6. Informe o total de parcelas, a data de início, a situação (por exemplo, A contemplar) e o consorciado.
7. Clique em Salvar e confirme.
8. O Arato monta o Plano de parcelas. Confira os vencimentos e os valores.
9. Clique em Confirmar e lançar no CP.

O que acontece depois: o consórcio aparece na lista e todas as parcelas do plano vão para o Contas a Pagar. Na aba Próximas Parcelas você acompanha o que vence.

Cuidados:
- O total a pagar é o crédito somado à taxa de administração e ao fundo de reserva. Confira os percentuais antes de lançar no CP, porque todas as parcelas são geradas de uma vez.
- Parcelas com reajuste ao longo do plano: Não verificado nas aulas.

## Registrar a contemplação do consórcio

Onde fica: Financeiro → Complemento Financeiro → Consórcios → Contemplar.

Para que serve: registrar que a cota foi contemplada (por sorteio ou por lance) e lançar a carta de crédito na conta bancária.

Antes de começar:
- O consórcio cadastrado, com a situação A contemplar.
- A conta bancária onde a carta de crédito vai entrar.

Passo a passo:
1. No dock, clique em Financeiro, depois em Complemento Financeiro e em Consórcios.
2. No consórcio contemplado, clique em Contemplar.
3. Informe a data da contemplação.
4. Se foi por lance, adicione o lance. Se foi por sorteio, deixe o lance em branco.
5. Informe o bem adquirido.
6. Escolha a conta onde a carta de crédito entra.
7. Clique em Confirmar Contemplação e confirme.

O que acontece depois: o Arato lança o valor do crédito na conta escolhida, e o consórcio passa para a situação Contemplado. As parcelas continuam no Contas a Pagar, porque ainda precisam ser pagas.

Cuidados:
- Escolha a conta com atenção: é nela que entra o valor da carta de crédito.
- Como o lance é tratado nas parcelas e no Contas a Pagar: Não verificado nas aulas (só a contemplação por sorteio foi conferida).

## Ver o fluxo de caixa

Onde fica: Financeiro → Relatórios Financeiros → Fluxo de Caixa Previsto (ou Fluxo de Caixa Realizado).

Para que serve: ver, dia a dia, mês a mês ou ano a ano, o que vai entrar e sair do caixa e o saldo acumulado; ou, no realizado, só o que já foi pago e recebido.

Antes de começar: ter os títulos a pagar e a receber, as previsões e as contas bancárias lançados. O relatório só mostra o que já está no sistema.

Passo a passo:
1. No dock, clique em Financeiro, depois em Relatórios Financeiros e em Fluxo de Caixa Previsto.
2. Confira o saldo inicial: o fluxo parte do saldo das contas e soma, dia a dia, as entradas e saídas em aberto e as previsões, até o saldo acumulado.
3. Para ver os lançamentos de um dia, clique no + daquele dia.
4. Para uma visão mais resumida, escolha Mensal ou Anual em vez de Diário.
5. Para ver só o que já foi pago e recebido, em Tipo, escolha Realizado (ou abra direto Fluxo de Caixa Realizado no menu).

O que acontece depois: nada é gravado; é só consulta.

Cuidados:
- No modo Mensal, a parcela de compra de terra pode aparecer numa linha com o nome interno compra_terra. É a categoria da compra de imóvel; o valor está correto.
- Um título lançado sem vencimento correto cai no dia errado do fluxo. Se um valor estiver fora do lugar, confira o vencimento no Contas a Pagar ou a Receber.

## Ver os gastos por classificação

Onde fica: Financeiro → Relatórios Financeiros → Gastos por Classificação (também em Resultados → Desempenho → Gastos por Classificação).

Para que serve: ver os gastos agrupados por operação gerencial, com o total de cada uma.

Passo a passo:
1. No dock, clique em Financeiro, depois em Relatórios Financeiros e em Gastos por Classificação.
2. Escolha o período.
3. Escolha a natureza (por exemplo, reais e previsões, para incluir as previsões de gastos).
4. Escolha o tipo de relatório (por exemplo, Analítico, que mostra os lançamentos de cada operação).
5. Clique em Gerar Relatório.

O que acontece depois: o relatório agrupa os lançamentos por operação gerencial, com o total de cada uma. Nada é gravado.

Cuidados:
- Alguns lançamentos podem sair agrupados como "OG sem descrição" (por exemplo, tarifa lançada na conciliação, adiantamento a fornecedor, devolução de compra e salários). O total geral está certo; para saber a operação de cada um, confira o lançamento na tela de origem.

## Ver os movimentos de tesouraria

Onde fica: Financeiro → Relatórios Financeiros → Movimentos de Tesouraria.

Para que serve: conferir as transferências, aplicações e taxas de um período.

Passo a passo:
1. No dock, clique em Financeiro, depois em Relatórios Financeiros e em Movimentos de Tesouraria.
2. Escolha o período.
3. Clique em Atualizar.
4. Confira as operações do período, o resumo por conta e as pendências entre contas.

O que acontece depois: nada é gravado; é só consulta.

## Gerar o relatório de contas a pagar e a receber

Onde fica: Financeiro → Relatórios Financeiros → CP / CR — Contas.

Para que serve: tirar a lista de contas a pagar e a receber de um período, para imprimir ou trabalhar em planilha.

Passo a passo:
1. No dock, clique em Financeiro, depois em Relatórios Financeiros e em CP / CR — Contas.
2. Clique em Abrir filtro e gerar.
3. Escolha o período, o tipo (a pagar, a receber), o status e as colunas.
4. Gere o relatório em PDF, para imprimir, ou em Excel.

O que acontece depois: o relatório é gerado no formato escolhido. Nada é gravado.

Cuidados:
- O filtro do relatório foi verificado nas aulas; o arquivo gerado (PDF ou Excel): Não verificado nas aulas.

## Perguntas frequentes

P: Dei baixa numa conta, mas o saldo da conta bancária não mudou como eu esperava. O que conferir?
R: Abra o título e confira a conta escolhida na baixa: é nela que o valor entra ou sai. Depois veja Financeiro → Relatórios Financeiros → Posição Bancária, que mostra as entradas e saídas realizadas e o saldo atual de cada conta.

P: Digitei o valor e ele apareceu errado (por exemplo, 4800 virou 48,00).
R: No Contas a Pagar e a Receber e no salário do funcionário, o campo de valor conta os centavos. Digite 480000 para 4.800,00, ou digite com a vírgula (4800,00). Já na Previsão de Gastos o campo não conta os centavos: digitar 3000000 vira 3 milhões. Ali, digite o valor em reais e confira antes de lançar.

P: Filtrei o Contas a Pagar por produtor e, quando voltei para a tela, o filtro sumiu.
R: O filtro de produtor ainda não fica salvo ao recarregar a página ou navegar. Escolha o produtor de novo sempre que abrir a tela.

P: Lancei um contrato financeiro, mas a parcela não aparece no Contas a Pagar.
R: As parcelas de contratos financeiros (amortização e juros, em títulos separados) ficam escondidas na lista padrão. Clique no filtro Contratos financeiros no Contas a Pagar para vê-las.

P: Na aba Movimentações do contrato, o saldo devedor depois da liberação ficou em dobro.
R: A linha da liberação ainda mostra o principal somado ao valor liberado. A linha da parcela seguinte volta ao saldo certo. Para o total da dívida, use Financeiro → Relatórios Financeiros → Endividamento.

P: Excluí um contrato financeiro. O que acontece com os títulos?
R: A exclusão do contrato apaga também o título a receber da liberação e os títulos a pagar das parcelas.

P: Excluí uma carga e o título a receber dela continuou no Contas a Receber.
R: A exclusão da carga não apaga o título a receber que ela gerou; o aviso da exclusão já informa isso. Confira o Contas a Receber depois de excluir uma carga e trate o título que sobrou.

P: Para que serve o Pagamento já realizado no adiantamento?
R: Marcado, ele registra a saída de caixa na conta escolhida e libera o crédito com o fornecedor. Desmarcado, o adiantamento fica registrado sem saída de caixa. Marque só quando o dinheiro já saiu.

P: A previsão de gastos some sozinha?
R: Ela é consumida pelos gastos reais lançados na mesma operação gerencial, como notas e contas a pagar. Compare os dois na aba Previsto × Realizado da Previsão de Gastos.

P: O funcionário não apareceu na folha do mês.
R: A folha traz só os funcionários do empregador escolhido. Confira, no cadastro do funcionário, o produtor ou a Empresa vinculada, e a data de admissão. Depois abra a folha do empregador certo.

P: Por que os encargos de um funcionário são diferentes dos de outro?
R: Depende do empregador. Funcionário de produtor rural segue os encargos do empregador rural (Funrural). Funcionário com Empresa vinculada (pessoa jurídica) tem encargos de empresa: INSS do empregador de 20%, mais RAT e Sistema S. Confira o custo total na aba Remuneração do cadastro.

P: Tenho a folha do produtor e a da empresa no mesmo mês. Como vejo cada uma?
R: A lista de folhas agrupa por competência. Na linha do mês, clique em Ver empregadores para abrir a folha de cada empregador, com o bruto, o líquido e os encargos de cada um.

P: Fechei a folha. Onde estão os pagamentos?
R: No Contas a Pagar. O fechamento lança um título para o líquido de cada funcionário, na data de pagamento informada, e, com Gerar encargos marcado, as guias de FGTS e INSS patronal. Eles aparecem em aberto, ligados à folha.

P: Esqueci de marcar Gerar encargos. E agora?
R: Sem essa opção, as guias de FGTS e INSS patronal não vão para o Contas a Pagar. Se a folha já foi fechada, lance as guias à mão como contas a pagar avulsas. Como reabrir uma folha fechada: Não verificado nas aulas.

P: A Apuração Mensal do eSocial dá um líquido diferente da folha.
R: A apuração do eSocial ainda não lê a folha fechada: ela usa INSS de 8% fixo e encargos de Funrural, Senar e FGTS, enquanto a folha usa o INSS progressivo e o imposto de renda. Para pagar, use os valores da folha fechada e confira os números do eSocial com o contador.

P: O INSS e o imposto de renda da folha e do 13º estão certos?
R: São calculados pelo Arato como estimativa. Confira com o contador antes de pagar.

P: Como lanço o 13º só de alguns funcionários?
R: Na aba 13º Salário, marque os funcionários antes de clicar em Lançar 1ª parcela ou Lançar 2ª parcela. Sem marcar ninguém, os botões lançam todos os funcionários que ainda não têm a parcela.

P: Qual é a regra das parcelas do 13º?
R: A 1ª parcela é paga sem descontos até 30 de novembro, com no mínimo 50%. A 2ª parcela é o restante, com INSS e imposto de renda, até 20 de dezembro.

P: Lancei uma parcela do 13º errada. Dá para desfazer?
R: Cada parcela pode ser estornada separadamente. O passo a passo do estorno: Não verificado nas aulas.

P: Na rescisão, o 13º só aparece como desconto. Está certo?
R: Ainda não. O cálculo da rescisão desconta o 13º já pago no ano, mas não soma o 13º proporcional como provento, então o líquido sai menor que o devido. Antes de clicar em Lançar rescisão, calcule o 13º proporcional (pela CLT, contando a projeção do aviso prévio indenizado), inclua como verba adicional ou ajuste as verbas manualmente, e confira com o contador.

P: A multa do FGTS da rescisão está certa?
R: A tela calcula o FGTS do mês e a multa de 40%, mas o saldo do FGTS deve ser corrigido com o extrato do FGTS do funcionário antes de lançar.

P: O que acontece com os salários futuros de quem foi desligado?
R: Ao lançar a rescisão, os salários lançados para depois da data do desligamento são cancelados, e o funcionário fica desligado.

P: Na conciliação, marquei Fazer o mesmo sempre e apareceram duas confirmações. Posso fechar a segunda?
R: Não. A primeira salva o lançamento de tesouraria e a segunda cria a regra da linha. Se fechar a segunda, a regra não é criada e a linha não será conciliada sozinha nas próximas importações.

P: Importei o OFX errado e o Excluir do Histórico não apaga a importação.
R: Esse botão ainda não apaga a importação. Não concilie as linhas do arquivo errado: ignore-as (elas ficam em Inconsistências) e importe o extrato certo.

P: Na conciliação, não acho o título que corresponde à linha do extrato.
R: O título pode ter vencimento em outra data. Em Vincular, busque pelo nome do fornecedor ou do cliente. Se o título não existir no Arato (como uma tarifa), use + Tesouraria.

P: A Nova Aplicação Financeira pede uma conta investimento que eu não tenho.
R: Crie a conta primeiro em Cadastros → Cadastros — Financeiro → Contas Bancárias → + Nova Conta, com o tipo Conta Investimento.

P: No cartão da aplicação aparece um código em vez do nome da conta corrente.
R: É a forma como o cartão ainda mostra a conta corrente; a conta investimento aparece pelo nome. Os valores e saldos não são afetados.

P: O aporte na aplicação aparece como "Sem titular identificado" na Auditoria do LCDPR.
R: A Nova Aplicação não pede o produtor. Confira o titular das contas corrente e investimento usadas e trate esses lançamentos na Auditoria do LCDPR.

P: No Gastos por Classificação, vários lançamentos saem como "OG sem descrição".
R: Alguns lançamentos (como tarifa lançada na conciliação, adiantamento, devolução de compra e salários) ainda saem agrupados assim. O total está certo; para ver a operação de cada um, abra o lançamento na tela de origem.

P: No fluxo de caixa mensal apareceu uma linha compra_terra.
R: É a categoria das parcelas de compra de imóvel rural, mostrada com o nome interno. Os valores estão corretos.

P: A seguradora pagou o sinistro. O que faço?
R: Em Seguros / Apólices, aba Sinistros, edite o sinistro, informe o valor indenizado e mude a situação para Pago. Confira também a entrada do dinheiro na conta (pelo Contas a Receber ou pela conciliação do extrato). Se a indenização gera um título sozinha: Não verificado nas aulas.

P: Onde vejo as parcelas do prêmio do seguro?
R: Na aba Prêmios Pendentes de Seguros / Apólices, e também no Contas a Pagar.

P: O consórcio foi contemplado. As parcelas param?
R: Não. Ao confirmar a contemplação, o crédito é lançado na conta escolhida e o consórcio passa para Contemplado, mas as parcelas continuam no Contas a Pagar até serem pagas.

P: Para que servem Cartões de Crédito, Apoio Financeiro, Folha de Pagamento — Empresa, o relatório Folha de Pagamento e a Posição de Comercialização?
R: Essas telas existem no menu Financeiro. O uso delas: Não verificado nas aulas. A Posição de Comercialização é tratada junto com a comercialização de grãos.

P: Depois de clicar em Salvar, o lançamento não ficou gravado.
R: Os botões que gravam abrem a janela "Confirmar ação". Leia a mensagem e clique em Confirmar; só então o registro é gravado.

# 6. Fiscal e obrigações

Este bloco cobre o controle fiscal do dia a dia (certificado digital, certidões, pendências de nota, GNRE e triangulação), as obrigações do produtor (LCDPR, preparação contábil, eSocial Rural, parcerias e a reforma tributária do IBS e da CBS), a configuração fiscal da emissão de notas e os relatórios de notas. A ordem recomendada é: primeiro o certificado digital e os Parâmetros Fiscais de cada emitente, depois as certidões, e só então as rotinas do mês (pendências, GNRE, triangulação) e as obrigações anuais (LCDPR, contabilidade, eSocial).

## Certificado digital

Onde fica: Fiscal → Controle → Certificado Digital.

Para que serve: guardar o certificado digital A1 de cada produtor ou empresa que emite notas. É com ele que o Arato assina e transmite NF-e, CT-e e MDF-e à SEFAZ.

Antes de começar:
- O produtor ou a empresa precisa estar cadastrado (Cadastros → Cadastros — Entidades → Produtores ou Empresas).
- Tenha em mãos o arquivo do certificado A1 entregue pela certificadora (extensão .pfx ou .p12) e a senha dele.

Passo a passo:
1. No dock, clique em Fiscal, depois em Controle e em Certificado Digital.
2. A tela mostra a lista de Certificados A1, um por produtor ou empresa. Clique em Adicionar certificado.
3. Na janela Carregar certificado A1, escolha o Titular, ou seja, o produtor ou a empresa dona do certificado.
4. Carregue o arquivo .pfx ou .p12 entregue pela certificadora.
5. Informe a senha do certificado.
6. Clique em Carregar certificado. Se abriu a janela só para conferir, use Cancelar e nada é gravado.
7. Quando um certificado estiver perto de vencer, use o passo a passo Como renovar, mostrado na própria tela.

O que acontece depois: o certificado fica ligado ao titular e passa a ser usado na emissão das notas desse emitente. Sem certificado, a nota pode ser preparada e salva como rascunho, mas não pode ser transmitida à SEFAZ.

Cuidados:
- O certificado é pessoal de cada produtor ou empresa. Carregue o certificado certo para cada titular.
- Na lista Titular, o mesmo produtor pode aparecer duas vezes quando existe um produtor e uma empresa com o mesmo CPF ou CNPJ. Escolha a linha cujo nome e documento correspondem ao dono do certificado.
- O certificado também pode ser enviado na configuração do emitente, em Configurações → Sistema → Parâmetros Fiscais (NF-e) (veja a rotina Parâmetros fiscais do emitente).

## Certidões negativas (CND)

Onde fica: Fiscal → Controle → Certidões (CND).

Para que serve: cadastrar as certidões negativas de débito de cada produtor, com a validade, para o Arato avisar antes de vencer.

Antes de começar:
- O produtor precisa estar cadastrado.
- Tenha a certidão em PDF ou os dados dela: órgão emissor, número, código de autenticação, emissão e validade.

Passo a passo:
1. No dock, clique em Fiscal, depois em Controle e em Certidões (CND).
2. A tela mostra as certidões de todos os produtores, com a validade. Embaixo, o Arato lista os Produtores sem CND Federal.
3. Clique no produtor para abrir o cadastro da certidão.
4. Se tiver o PDF da certidão, anexe o arquivo: o Arato lê o documento e preenche os campos. Se preferir, preencha à mão.
5. Confira o Titular e o Tipo de certidão (por exemplo, CND Federal da Receita Federal e PGFN).
6. Informe o Órgão emissor, o Número e o Código de autenticação.
7. Informe a data de Emissão e a Validade.
8. Clique em Salvar.

O que acontece depois:
- A certidão aparece na lista, com a situação.
- As certidões vencidas e as que vencem em até 30 dias aparecem no Quadro de Avisos da tela de Início.
- Enquanto a certidão estiver válida, ela entra sozinha nas informações complementares das NF-e emitidas por esse produtor.

Cuidados:
- Confira a validade digitada: é por ela que o Arato decide os avisos e se a certidão vai para a nota.
- Ao vencer, cadastre a nova certidão; a antiga deixa de entrar nas notas.

## Pendências fiscais

Onde fica: Fiscal → Controle → Pendências Fiscais.

Para que serve: acompanhar as operações que já foram lançadas no Arato mas ainda esperam a nota fiscal, como entradas em estoque, abastecimentos e contas a pagar.

Passo a passo:
1. No dock, clique em Fiscal, depois em Controle e em Pendências Fiscais.
2. Confira a lista. Cada linha mostra o tipo da operação, a descrição, o fornecedor e o valor.
3. Use as abas para ver as pendências que aguardam nota, as que já tiveram a nota recebida e as que foram dispensadas.
4. Quando a nota chegar, clique em Anexar NF na linha da pendência e anexe o documento.
5. Se a operação não tem nota mesmo (por exemplo, uma despesa que não gera documento fiscal), dispense a pendência pelo ícone de lixeira.

O que acontece depois: a pendência sai da aba de aguardando e vai para a de recebidas (quando a nota é anexada) ou para a de dispensadas.

Cuidados:
- Dispense só o que de fato não terá nota. Pendência dispensada por engano deixa uma operação sem documento fiscal.
- As notas que faltam também aparecem em Alertas & Pendências, na tela de Início.

## GNRE

Onde fica: Fiscal → Controle → GNRE.

Para que serve: registrar as guias GNRE (Guia Nacional de Recolhimento de Tributos Estaduais), como o diferencial de alíquota de uma compra feita em outro estado, e controlar se já foram pagas.

Antes de começar: tenha os dados da guia: tipo de receita, UF favorecida, nota de origem, competência, valor e vencimento.

Passo a passo:
1. No dock, clique em Fiscal, depois em Controle e em GNRE.
2. Clique em Nova GNRE.
3. Escolha o Tipo de receita (por exemplo, 10012-8, diferencial de alíquota na aquisição em outra UF).
4. Escolha a UF favorecida, ou seja, o estado que vai receber o imposto.
5. Informe o Documento de origem (a nota que gerou a guia), a Competência, o Valor e o Vencimento.
6. Deixe o Status como Rascunho.
7. Clique em Criar GNRE.
8. Depois de pagar a guia, abra a GNRE na lista e mude o status para Paga.

O que acontece depois: a guia aparece na lista com a situação (Rascunho, Paga ou Cancelada), o valor e o vencimento, para você controlar o que falta pagar.

Cuidados:
- A guia nasce em Rascunho. Só marque como Paga depois do pagamento efetivo.
- Confira se não está criando a mesma guia duas vezes: a lista mostra todas, inclusive as em rascunho.

## Triangulação de notas (venda a ordem)

Onde fica: Fiscal → Controle → Triangulação de NF.

Para que serve: registrar uma operação triangular, como a venda a ordem, em que o produtor vende para uma trading e entrega a carga direto a um terceiro indicado por ela. O Arato monta as três notas da operação com os CFOPs certos.

Antes de começar:
- O contrato de venda, o produto, o produtor e as duas empresas envolvidas (quem compra e quem recebe a carga) precisam estar cadastrados.
- O produtor precisa estar configurado como emitente em Parâmetros Fiscais (NF-e) para depois emitir as notas.

Passo a passo:
1. No dock, clique em Fiscal, depois em Controle e em Triangulação de NF.
2. Clique em Nova Triangulação.
3. Escolha o tipo de operação (por exemplo, Venda a Ordem) e clique em Próximo.
4. Informe o contrato, o produto, a quantidade e o preço.
5. Escolha o produtor que vende, a trading que compra e a empresa que recebe a carga. Clique em Próximo.
6. O Arato mostra as três notas da operação, cada uma com o seu CFOP. Confira.
7. Clique em Salvar e gerar documentos.

O que acontece depois: a triangulação aparece na lista com a situação Em andamento e o andamento de cada nota. As três NF-e ficam pendentes, para serem emitidas no módulo de NF-e. Salvar a triangulação não transmite nada à SEFAZ.

Cuidados:
- Confira os participantes antes de salvar: a ordem (quem vende, quem compra, quem recebe) define os CFOPs de cada nota.
- A emissão de cada nota é feita depois, no módulo de NF-e. Lá, o botão de autorizar é o passo final, que você só usa quando a nota estiver conferida.

## LCDPR: visão geral

Onde fica: Fiscal → Obrigações → LCDPR.

Para que serve: preparar o Livro Caixa Digital do Produtor Rural, a obrigação anual do produtor pessoa física com a Receita Federal, e gerar o arquivo de entrega.

Antes de começar:
- O produtor precisa estar cadastrado como Pessoa Física, com CPF.
- As fazendas precisam estar cadastradas (cada fazenda vira um imóvel rural no livro).
- Os pagamentos e recebimentos do produtor devem estar baixados no Financeiro.

Passo a passo:
1. No dock, clique em Fiscal, depois em Obrigações e em LCDPR.
2. Escolha o ano. O Arato mostra o prazo de entrega e o saldo inicial.
3. Use as abas da tela, nesta ordem: Cadastro LCDPR (imóveis, contas e contador), Produtores e Participações, Livro Caixa, Auditoria, Importação e Exportação. Cada aba tem a sua rotina neste manual.

O que acontece depois: os pagamentos e recebimentos baixados no Financeiro, em nome de produtor pessoa física, entram sozinhos no Livro Caixa do ano.

Cuidados:
- O LCDPR só considera lançamentos baixados (pagos ou recebidos). Conta a pagar ou a receber em aberto não entra.
- Só entra produtor pessoa física. Lançamentos de produtor pessoa jurídica ficam fora do livro, e a aba Auditoria mostra o motivo.
- Cada CPF gera o seu próprio livro.

## Cadastro LCDPR (imóveis, contas e contador)

Onde fica: Fiscal → Obrigações → LCDPR → aba Cadastro LCDPR.

Para que serve: completar os dados que o arquivo do LCDPR exige e que não ficam no cadastro comum: o CAEPF e o tipo de exploração de cada imóvel, as contas bancárias e o contador responsável.

Antes de começar: tenha o CAEPF do produtor, o tipo de exploração de cada imóvel e os dados do contador (nome, CNPJ ou CPF e CRC).

Passo a passo:
1. Abra Fiscal → Obrigações → LCDPR e clique na aba Cadastro LCDPR.
2. Cada fazenda aparece como um imóvel rural. Na linha do imóvel, informe o CAEPF.
3. Escolha o tipo de exploração (por exemplo, 1 — Individual, para imóvel próprio explorado só pelo produtor).
4. Clique em Salvar.
5. Embaixo, confira as contas bancárias que vão para o livro (registro 0050).
6. Informe o contador responsável: nome, CNPJ ou CPF e CRC.
7. Clique em Salvar contador.

O que acontece depois: esses dados entram no arquivo gerado na aba Exportação.

Cuidados:
- Sem CAEPF, tipo de exploração e contador, o arquivo do LCDPR sai incompleto.
- As contas bancárias vêm do cadastro de contas (Cadastros → Cadastros — Financeiro → Contas Bancárias). Corrija lá o que estiver errado.

## Cadastrar o produtor pessoa física

Onde fica: Cadastros → Cadastros — Entidades → Produtores.

Para que serve: criar o produtor pessoa física, que é quem tem LCDPR. Sem um produtor PF, o Livro Caixa fica vazio.

Passo a passo:
1. No dock, clique em Cadastros, depois em Cadastros — Entidades e em Produtores.
2. Clique em Novo Produtor.
3. Informe o nome, escolha Pessoa Física e informe o CPF.
4. Complete o endereço, com o município e o estado.
5. Clique em Salvar.

O que acontece depois: o produtor passa a aparecer no LCDPR, na aba Produtores e Participações, identificado pelo CPF.

Cuidados:
- Se o produtor for pessoa jurídica (CNPJ), os lançamentos dele não entram no LCDPR.
- Ao escolher o produtor em lançamentos e contratos, o Arato puxa se ele é PF ou PJ para a escrituração. Se o tipo estiver errado no cadastro, o LCDPR e a contabilidade saem errados.

## Produtores e participações

Onde fica: Fiscal → Obrigações → LCDPR → aba Produtores e Participações.

Para que serve: conferir quais produtores pessoa física terão livro no ano.

Passo a passo:
1. Abra Fiscal → Obrigações → LCDPR e escolha o ano.
2. Clique na aba Produtores e Participações.
3. Confira se cada produtor pessoa física aparece, pelo CPF.

O que acontece depois: cada CPF listado gera o seu próprio livro, separado dos demais.

Cuidados: se o produtor não aparece, confira em Cadastros → Produtores se ele está como Pessoa Física e com CPF.

## Lançamento manual no LCDPR

Onde fica: Fiscal → Obrigações → LCDPR → aba Livro Caixa → Lançamento manual (o botão também aparece na aba Importação).

Para que serve: incluir no livro um movimento que não passou pelo Financeiro do Arato, como um recebimento ou pagamento de antes da implantação.

Antes de começar: o produtor pessoa física e o imóvel (fazenda) precisam estar cadastrados.

Passo a passo:
1. Abra Fiscal → Obrigações → LCDPR e clique na aba Livro Caixa.
2. Clique em Lançamento manual.
3. Escolha Receita ou Despesa.
4. Escolha o produtor (pessoa física) e o imóvel.
5. Informe a data.
6. Informe o histórico (por exemplo, "Venda de 1.000 sacas de soja").
7. Escolha o tipo de documento (por exemplo, NF) e informe o CPF ou CNPJ da contraparte.
8. Informe o valor.
9. Clique em Adicionar.
10. Repita para cada movimento.

O que acontece depois: o lançamento entra no Livro Caixa do produtor, somando às receitas ou às despesas e mudando o saldo do ano.

Cuidados:
- O lançamento manual exige produtor pessoa física e imóvel. Produtor PJ não tem LCDPR.
- Não lance à mão o que já foi baixado no Financeiro: esses movimentos entram sozinhos, e o valor ficaria em dobro.

## Livro Caixa

Onde fica: Fiscal → Obrigações → LCDPR → aba Livro Caixa.

Para que serve: ver o livro do produtor no ano, com as receitas, as despesas e o saldo.

Passo a passo:
1. Abra Fiscal → Obrigações → LCDPR e escolha o ano.
2. Clique na aba Livro Caixa.
3. Confira as receitas, as despesas e o saldo do ano.
4. Para incluir um movimento de fora do sistema, use Lançamento manual.

O que acontece depois: o que aparece aqui é o que vai para o arquivo da Exportação.

Cuidados: se o livro estiver vazio, confira se o produtor é pessoa física e se os lançamentos estão baixados no Financeiro. A aba Auditoria mostra o que ficou fora e por quê.

## Auditoria do LCDPR

Onde fica: Fiscal → Obrigações → LCDPR → aba Auditoria.

Para que serve: mostrar os lançamentos do Financeiro que ficaram fora do livro e o motivo de cada um.

Passo a passo:
1. Abra Fiscal → Obrigações → LCDPR e escolha o ano.
2. Clique na aba Auditoria.
3. Leia o motivo de cada lançamento que ficou fora.
4. Corrija na origem (cadastro do produtor, cadastro do imóvel ou o lançamento no Financeiro) quando o lançamento deveria estar no livro.

O que acontece depois: depois da correção, o lançamento passa a entrar no Livro Caixa.

Cuidados:
- Lançamento de produtor pessoa jurídica fica fora com esse motivo. É o comportamento correto: PJ não tem LCDPR.
- O motivo "Sem titular identificado — corrigir produtor ou cadastro do imóvel" aparece, por exemplo, nos aportes em aplicações financeiras, porque a Nova Aplicação não pede o produtor. Confira com o seu contador se o movimento deve constar no livro; se deve, lance-o pelo Lançamento manual.

## Importação de lançamentos no LCDPR

Onde fica: Fiscal → Obrigações → LCDPR → aba Importação.

Para que serve: trazer para o livro lançamentos antigos ou de outro sistema, em lote.

Passo a passo:
1. Abra Fiscal → Obrigações → LCDPR e clique na aba Importação.
2. Baixe o modelo em Excel.
3. Preencha o modelo com os lançamentos e importe o arquivo.
4. Para poucos movimentos, use o botão Lançamento manual, na mesma aba.

O que acontece depois: os lançamentos importados entram no Livro Caixa do produtor.

Cuidados: o preenchimento detalhado do modelo e as mensagens de erro da importação não foram verificados nas aulas.

## Exportação do LCDPR

Onde fica: Fiscal → Obrigações → LCDPR → aba Exportação.

Para que serve: gerar o arquivo do LCDPR para entregar à Receita e o relatório do livro.

Antes de começar: confira o Cadastro LCDPR (CAEPF, tipo de exploração, contas e contador), o Livro Caixa e a Auditoria.

Passo a passo:
1. Abra Fiscal → Obrigações → LCDPR e clique na aba Exportação.
2. Escolha o produtor.
3. Escolha o período.
4. Gere o arquivo txt para enviar à Receita, ou o relatório em Excel e em PDF.

O que acontece depois: o arquivo txt é baixado para você entregar no programa da Receita; o Excel e o PDF servem para conferência e para o contador.

Cuidados:
- Gere um arquivo por produtor: cada CPF tem o seu livro.
- Observe o prazo de entrega mostrado no topo da tela do LCDPR.

## Preparação contábil

Onde fica: Fiscal → Obrigações → Preparação contábil.

Para que serve: gerar o auxiliar contábil, um arquivo que reúne os pagamentos e recebimentos pela data da baixa, com as contas contábeis sugeridas pelas operações gerenciais, para facilitar o trabalho do contador.

Antes de começar: as operações gerenciais devem ter as contas de débito e crédito configuradas (Configurações → Sistema → Operações Gerenciais).

Passo a passo:
1. No dock, clique em Fiscal, depois em Obrigações e em Preparação contábil.
2. Escolha a entidade (por exemplo, Empresa / PJ), o exercício e os vínculos de atividade.
3. Clique em Analisar.
4. Confira a lista do que precisa de conferência, como contas de débito e crédito não configuradas.
5. Corrija o que for preciso e clique em Baixar auxiliar contábil.
6. Envie o arquivo ao contador.

O que acontece depois: o arquivo é baixado com os lançamentos do exercício pela data da baixa. Nada é alterado no sistema.

Cuidados:
- Hoje as pendências da análise aparecem pelo código interno do lançamento, sem data, descrição ou valor. Para localizar e corrigir, confira as operações gerenciais usadas no período e se cada uma tem as contas de débito e crédito.
- O que não foi baixado no Financeiro não entra no arquivo.

## Configurar dados contábeis

Onde fica: Fiscal → Obrigações → Preparação contábil → Configurar dados contábeis.

Para que serve: registrar os dados do livro contábil e do contador usados na escrituração.

Passo a passo:
1. Abra Fiscal → Obrigações → Preparação contábil.
2. Clique em Configurar dados contábeis.
3. Informe a identificação, os dados do livro e o responsável técnico (contador).
4. Salve.

O que acontece depois: os dados ficam guardados para a preparação contábil da entidade.

Cuidados: o método de escrituração é definido pelo contador. Combine com ele antes de preencher.

## eSocial Rural

Onde fica: Fiscal → Obrigações → eSocial Rural.

Para que serve: acompanhar os trabalhadores, os eventos do eSocial e a apuração mensal da folha e dos encargos do empregador rural.

Antes de começar: os funcionários precisam estar cadastrados (Cadastros → Cadastros — Entidades → Funcionários).

Passo a passo:
1. No dock, clique em Fiscal, depois em Obrigações e em eSocial Rural.
2. Na aba Trabalhadores, confira a lista. Os trabalhadores são os mesmos do cadastro de funcionários.
3. Na aba Eventos, confira os eventos gerados na admissão e no desligamento.
4. Na aba Apuração Mensal, escolha a competência.
5. Confira a folha e os encargos do empregador, como Funrural, Senar e FGTS.

O que acontece depois: a consulta não altera nada.

Cuidados:
- A Apuração Mensal tem os botões Gerar Folha → CP e Gerar S-1200 / S-1210. O uso deles não foi verificado nas aulas. Se a folha do mês já foi lançada em Financeiro → Contas a Pagar / Receber → Folha de Pagamento, confira antes para não lançar a mesma folha duas vezes no contas a pagar.
- Hoje a Apuração Mensal calcula o INSS do empregado com alíquota fixa de 8%, enquanto a Folha de Pagamento usa a tabela progressiva e o IRRF. Por isso o líquido e os encargos podem ficar diferentes da folha fechada. Use a folha fechada como referência dos valores.

## Parcerias agrícolas

Onde fica: Fiscal → Obrigações → Parcerias & Grupos.

Para que serve: cadastrar parcerias agrícolas (por exemplo, um parceiro entra com as máquinas e outro com a terra), com os participantes e o percentual de cada um. A mesma tela tem os grupos econômicos e a apuração.

Antes de começar: os participantes (produtores, empresas ou pessoas) precisam estar cadastrados.

Passo a passo:
1. No dock, clique em Fiscal, depois em Obrigações e em Parcerias & Grupos.
2. Clique em Nova Parceria.
3. Nos dados gerais, informe o nome, o tipo (por exemplo, Parceria Agrícola), a vigência (início e fim) e o modelo de emissão da nota (por exemplo, Centralizado, com um parceiro emitindo a nota).
4. Na aba Participantes, adicione cada parceiro, com o percentual e o papel (quem entra com a terra, quem entra com as máquinas, quem emite a NF-e).
5. Na aba Distribuição de Custos, confira: os custos seguem o percentual de cada participante. Crie uma regra só quando houver exceção.
6. Clique em Salvar Parceria.

O que acontece depois: a parceria aparece na lista, com os participantes e os percentuais.

Cuidados:
- Confira os percentuais: são eles que dividem os custos quando não há regra de exceção.
- As abas de grupos econômicos e de apuração não foram verificadas nas aulas.

## IBS e CBS (reforma tributária)

Onde fica: Fiscal → Obrigações → IBS / CBS — 2027.

Para que serve: entender o que muda com a reforma tributária e simular o efeito no seu negócio.

Passo a passo:
1. No dock, clique em Fiscal, depois em Obrigações e em IBS / CBS — 2027.
2. Na Visão Geral, veja o que muda: PIS e Cofins viram CBS, e ICMS e ISS viram IBS, com as alíquotas de 2027.
3. Na Calculadora, informe a receita do ano e as compras com nota, e veja a simulação (por exemplo, 5 milhões de receita e 2 milhões de compras).
4. Em Agro — Reduções, veja os produtos e insumos com redução de 60%.
5. No Cronograma, veja a transição de 2026 a 2033.

O que acontece depois: é uma tela de consulta e simulação. Nada é lançado.

Cuidados: compras com nota geram crédito na simulação. Quanto mais compras com nota, menor o imposto líquido estimado. Use a simulação como apoio e confirme com o seu contador.

## Parâmetros fiscais do emitente

Onde fica: Configurações → Sistema → Parâmetros Fiscais (NF-e) → aba Fiscal — NF-e.

Para que serve: configurar cada produtor ou empresa que emite NF-e: ambiente, série, numeração, regime, inscrição estadual, endereço e certificado.

Antes de começar: o produtor ou a empresa precisa ter CPF ou CNPJ e inscrição estadual no cadastro.

Passo a passo:
1. No dock, clique em Configurações, depois em Sistema e em Parâmetros Fiscais (NF-e).
2. Abra a aba Fiscal — NF-e. Cada emitente aparece numa linha. Clique no emitente.
3. Confira o CPF ou CNPJ e o nome, que vêm do cadastro.
4. Escolha o ambiente: Homologação para testar (a nota não tem validade fiscal) ou Produção para emitir de verdade.
5. Informe a série e o próximo número da nota. Se já emitia notas em outro sistema, continue a numeração de onde parou.
6. Escolha o regime tributário (CRT) e informe a inscrição estadual.
7. Complete o endereço do emitente: CEP, logradouro, bairro, município e código IBGE.
8. Confira os CFOPs padrão sugeridos (venda dentro do estado, venda para outro estado e remessa para depósito).
9. Envie o certificado digital A1 com a senha e informe se o emitente é contribuinte de IBS e CBS.
10. Em Mato Grosso, use Pré-preencher padrões MT para incluir os textos legais e marque o ICMS diferido nas vendas dentro do estado.
11. Clique em Salvar Configuração.

O que acontece depois: o emitente fica configurado e passa a ser aceito na emissão de NF-e. Com o certificado enviado, as notas podem ser transmitidas.

Cuidados:
- Cada emitente tem a sua configuração. Sem ela, a nota não salva e aparece a mensagem "Escolha um emitente com configuração fiscal correspondente ao CPF/CNPJ".
- A tela tem um ambiente geral e o ambiente de cada emitente. Confira os dois antes de emitir, para não mandar uma nota de teste em Produção.
- O botão Preencher do Cadastro hoje pergunta "Salvar os parâmetros conferidos?" antes de preencher, e o endereço pode não vir. Prefira digitar o endereço e salvar com Salvar Configuração.

## Tributação por NCM

Onde fica: Configurações → Sistema → Parâmetros Fiscais (NF-e) → aba Tributação NCM.

Para que serve: guardar o ICMS, o PIS, a Cofins, o IBS e a CBS de cada produto, pelo NCM, para o Arato aplicar na nota.

Passo a passo:
1. Abra Configurações → Sistema → Parâmetros Fiscais (NF-e).
2. Clique na aba Tributação NCM.
3. Para começar, clique em Carregar padrões do agro.
4. O Arato mostra os NCMs que vão entrar, como grãos, sementes, fertilizantes e defensivos, com a tributação de Mato Grosso. Confira.
5. Confirme para carregar.

O que acontece depois: os NCMs entram na tabela (no carregamento padrão, 51 NCMs) e passam a ser usados no cálculo dos impostos das notas.

Cuidados:
- Os padrões trazem a tributação de Mato Grosso. Se você é de outro estado, confira com o contador e ajuste.
- Carregar os padrões exige permissão de criação nessa tela. Se aparecer aviso de permissão, peça ao administrador da conta para liberar o seu grupo de usuário.

## Operações fiscais e CFOP

Onde fica: Configurações → Sistema → Operações Fiscais / CFOP (também em Fiscal → Obrigações → Operações Fiscais e na aba Operações Fiscais de Parâmetros Fiscais).

Para que serve: definir, para cada tipo de saída (venda, remessa, devolução etc.), o CFOP e a tributação. Ao emitir a nota, você escolhe a operação e o Arato aplica o resto.

Passo a passo:
1. Abra Configurações → Sistema → Parâmetros Fiscais (NF-e) e clique na aba Operações Fiscais.
2. Para conferir uma operação, clique em Editar na linha dela (por exemplo, Remessa para Armazém / Depósito).
3. Confira o CFOP e a tributação. Salve se alterar, ou cancele.
4. Para criar outra, clique em Nova Operação e preencha.

O que acontece depois: as operações ficam disponíveis na emissão das notas de saída.

Cuidados: na Remessa para Armazém / Depósito, a natureza padrão é a interestadual (CFOP 6.905). Se o armazém fica no mesmo estado, troque para Remessa para Armazém Geral — Interna (mesma UF), CFOP 5.905.

## Histórico fiscal (CFOPs por operação gerencial)

Onde fica: Cadastros → Cadastros — Financeiro → Histórico Fiscal (CFOPs).

Para que serve: ligar os CFOPs a cada operação gerencial (por exemplo, a venda de soja). É assim que o Arato classifica as notas de entrada e de saída.

Passo a passo:
1. No dock, clique em Cadastros, depois em Cadastros — Financeiro e em Histórico Fiscal (CFOPs).
2. Confira os CFOPs ligados a cada operação gerencial.

O que acontece depois: quando uma nota chega com um desses CFOPs, o Arato sugere a operação gerencial correspondente.

Cuidados: notas com CFOP sem ligação aparecem sem operação gerencial nos relatórios. A edição desta tela não foi verificada nas aulas.

## Relatório de processamento de notas

Onde fica: Documentos Fiscais → Relatórios → Processamento de NF e NFS-e.

Para que serve: conferir, item a item, as notas de entrada processadas, com a operação gerencial e o centro de custo de cada item.

Passo a passo:
1. No dock, clique em Documentos Fiscais, depois em Relatórios e em Processamento de NF e NFS-e.
2. Escolha o período.
3. Se quiser, filtre pela operação gerencial, pelo centro de custo, pelo produto ou pelo fornecedor.
4. Clique em Gerar.
5. Confira cada nota, item a item. Os alertas mostram o que ficou sem operação gerencial ou sem centro de custo.
6. Imprima ou baixe em Excel.

O que acontece depois: é um relatório de consulta. Para corrigir um item sem operação ou sem centro de custo, ajuste a nota ou o lançamento de origem.

Cuidados: itens sem operação gerencial ou sem centro de custo ficam fora ou mal classificados nos relatórios de resultado (DRE, custos). Corrija antes de fechar o mês.

## Notas canceladas pelo emitente

Onde fica: Documentos Fiscais → Relatórios → NFs Canceladas pelo Emitente.

Para que serve: encontrar as notas que o fornecedor cancelou depois de você ter lançado no Arato.

Antes de começar: o relatório depende da integração com o SIEG ligada (Comercial & Logística → Ligar / Desligar SIEG) e com o CPF ou CNPJ configurado. Sem isso, o relatório fica vazio.

Passo a passo:
1. No dock, clique em Documentos Fiscais, depois em Relatórios e em NFs Canceladas pelo Emitente.
2. Escolha o período.
3. Clique em Gerar.
4. Para cada nota da lista sem nota substituta, peça ao fornecedor uma nota válida.

O que acontece depois: é um relatório de consulta. A correção do lançamento é feita na nota de origem.

Cuidados: nota cancelada pelo emitente não tem validade fiscal. Não deixe a entrada no estoque e a conta a pagar apoiadas nela.

## Perguntas frequentes

P: Por que o meu LCDPR está vazio?
R: O LCDPR só considera produtor pessoa física e lançamentos baixados no Financeiro. Se o produtor é pessoa jurídica (CNPJ), os lançamentos dele ficam fora. Confira na aba Auditoria o motivo de cada lançamento que ficou de fora e, em Cadastros → Produtores, se o produtor está como Pessoa Física.

P: Tenho dois produtores pessoa física. Sai um LCDPR só?
R: Não. Cada CPF gera o seu próprio livro. Na Exportação, escolha um produtor de cada vez.

P: Uma conta a pagar em aberto entra no LCDPR?
R: Não. Só entram pagamentos e recebimentos baixados. Quando a conta for baixada, ela entra sozinha.

P: Como lanço no LCDPR uma venda feita antes de usar o Arato?
R: Em Fiscal → Obrigações → LCDPR → Livro Caixa, clique em Lançamento manual. Escolha Receita, o produtor pessoa física, o imóvel e a data, informe o histórico, o tipo de documento, o CPF ou CNPJ da contraparte e o valor, e clique em Adicionar. Para muitos lançamentos, use a aba Importação com o modelo em Excel.

P: O que preciso preencher no Cadastro LCDPR?
R: O CAEPF e o tipo de exploração de cada imóvel (cada fazenda vira um imóvel rural), conferir as contas bancárias e informar o contador responsável, com Salvar contador.

P: Na Auditoria do LCDPR, um aporte em aplicação aparece como "Sem titular identificado". O que faço?
R: Acontece porque a Nova Aplicação Financeira não pede o produtor. Confira com o contador se o movimento deve constar no livro; se deve, lance-o pelo Lançamento manual, com o produtor pessoa física e o imóvel.

P: A nota não salva e aparece "Escolha um emitente com configuração fiscal correspondente ao CPF/CNPJ". O que falta?
R: Falta configurar o emitente em Configurações → Sistema → Parâmetros Fiscais (NF-e), aba Fiscal — NF-e, com o mesmo CPF ou CNPJ do produtor. O produtor também precisa ter inscrição estadual no cadastro.

P: Posso preparar uma nota sem o certificado digital?
R: Pode. A nota é preparada e salva como rascunho. Para transmitir, o certificado A1 do emitente precisa estar carregado.

P: Qual ambiente devo usar?
R: Homologação para testar (a nota não tem validade fiscal) e Produção para emitir de verdade. A tela de Parâmetros Fiscais tem um ambiente geral e o de cada emitente; confira os dois.

P: Por que a certidão aparece nas informações complementares da minha nota?
R: Enquanto a CND do produtor estiver válida, o Arato a inclui sozinho nas informações complementares das NF-e desse produtor.

P: Como o Arato me avisa que uma certidão vai vencer?
R: As certidões vencidas e as que vencem em até 30 dias aparecem no Quadro de Avisos da tela de Início.

P: Criei a GNRE. Como registro que paguei?
R: A guia nasce como Rascunho. Depois do pagamento, abra a GNRE na lista e mude o status para Paga.

P: Salvar a triangulação manda as notas para a SEFAZ?
R: Não. Ao clicar em Salvar e gerar documentos, a triangulação fica Em andamento e as três NF-e ficam pendentes no módulo de NF-e. A emissão de cada nota é feita lá, com o botão de autorizar como passo final, quando a nota estiver conferida.

P: Na remessa para armazém do meu estado, o CFOP veio 6.905. Está certo?
R: Não. A natureza padrão da Remessa para Armazém / Depósito é a interestadual. Para armazém no mesmo estado, troque para Remessa para Armazém Geral — Interna (mesma UF), CFOP 5.905.

P: Cliquei em Carregar padrões do agro e apareceu aviso de permissão.
R: O seu grupo de usuário precisa de permissão de criação nessa tela. Peça ao administrador da conta para liberar em Configurações → Usuários → Usuários e Permissões.

P: A Apuração Mensal do eSocial dá um líquido diferente da folha. Qual vale?
R: Hoje a apuração do eSocial usa INSS fixo de 8%, enquanto a Folha de Pagamento usa a tabela progressiva e o IRRF. Use a folha fechada como referência dos valores.

P: Na Preparação contábil, as pendências aparecem como um código. Como acho o lançamento?
R: Hoje a análise mostra o código interno do lançamento, sem data nem valor. Confira as operações gerenciais usadas no período e se cada uma tem as contas de débito e crédito configuradas em Configurações → Sistema → Operações Gerenciais; depois analise de novo.

P: O relatório de NFs Canceladas pelo Emitente está sempre vazio.
R: Ele depende da integração com o SIEG ligada e com o CPF ou CNPJ configurado. Sem isso, não há de onde buscar os cancelamentos.

P: O que acontece com os custos numa parceria agrícola?
R: Os custos seguem o percentual de cada participante. Crie uma regra na aba Distribuição de Custos só quando houver exceção.

# 7. Resultados

Este bloco cobre os relatórios em que a informação lançada vira decisão: a DRE da safra e da empresa, os custos totais e por hectare, as regras de rateio, a produtividade, as aplicações por ciclo, a manutenção das máquinas, as taxas de referência e a tela de Início. A ordem recomendada é: primeiro criar as regras de rateio, depois conferir os custos (Custos Totais e Custo / ha), e por fim ler a DRE Agrícola e a DRE por Empresa.

## DRE Agrícola

Onde fica: Resultados → Resultado Econômico → DRE Agrícola.

Para que serve: ver o resultado da safra por ciclo, das receitas até o resultado gerencial, em valor total, por hectare, por saca ou em percentual da receita.

Antes de começar:
- A safra e os ciclos precisam estar cadastrados (Produção → Planejamento → Safras e Ciclos).
- Os custos devem estar lançados com ciclo ou cobertos por regras de rateio.
- A produção deve estar lançada pela colheita (Produção → Colheita), com os romaneios dentro dela.

Passo a passo:
1. No dock, clique em Resultados, depois em Resultado Econômico e em DRE Agrícola.
2. Escolha a fazenda (ou todas as fazendas) e o ano safra.
3. Escolha a base da receita: os títulos reais (contas a receber), os contratos de venda ou a estimativa do orçamento.
4. Marque os ciclos que quer comparar.
5. Clique em Gerar relatório.
6. No topo, confira a receita, o custo e o resultado. Embaixo, a DRE tem uma coluna por ciclo.
7. Troque a forma dos valores para ver por hectare, por saca ou em percentual da receita.
8. Confira a coluna dos custos sem ciclo, separada, para verificar o rateio.
9. Imprima ou baixe em Excel.

O que acontece depois: é um relatório de consulta. Nada é alterado.

Cuidados:
- Custos lançados sem ciclo aparecem numa coluna à parte. Para distribuí-los entre os ciclos, crie uma regra de rateio.
- A produção e a produtividade vêm da colheita. Romaneio lançado solto, fora de uma colheita, não entra, e a DRE mostra produção zero.
- A base da receita muda o resultado: títulos reais mostram o que foi faturado; contratos mostram o que foi vendido; orçamento mostra o planejado.

## Margens por Safra

Onde fica: Resultados → Resultado Econômico → Margens por Safra.

Para que serve: ver a margem da safra por ciclo. Hoje esse item abre a mesma tela da DRE Agrícola (DRE por Safra e Ciclo), com os mesmos filtros e o mesmo resultado.

Passo a passo:
1. No dock, clique em Resultados, depois em Resultado Econômico e em Margens por Safra.
2. Siga os mesmos passos da DRE Agrícola: fazenda, ano safra, base da receita, ciclos e Gerar relatório.
3. Para ver a margem por hectare ou por saca, troque a forma dos valores.

O que acontece depois: é um relatório de consulta.

Cuidados: se você já gerou a DRE Agrícola, não precisa gerar de novo aqui: o conteúdo é o mesmo.

## DRE por Empresa

Onde fica: Resultados → Resultado Econômico → DRE por Empresa.

Para que serve: ver o resultado de cada empresa do grupo no período de competência: receitas, custos, a folha com os encargos, as despesas e o resultado.

Antes de começar: as empresas precisam estar cadastradas (Cadastros → Cadastros — Entidades → Empresas), e a folha do período deve estar fechada.

Passo a passo:
1. No dock, clique em Resultados, depois em Resultado Econômico e em DRE por Empresa.
2. Escolha a empresa (ou todas as empresas).
3. Escolha o período de competência (por exemplo, de outubro a dezembro).
4. Clique em Atualizar.
5. Confira a DRE de cada empresa: receitas, custos, a folha com os encargos (como INSS e FGTS da empresa), as despesas e o resultado.

O que acontece depois: é um relatório de consulta.

Cuidados:
- A DRE por Empresa é por competência. A folha entra no mês a que pertence, pelo bruto, complemento e encargos, mesmo que seja paga no mês seguinte.
- Só entra folha fechada. Folha em aberto não aparece.

## Custos Totais

Onde fica: Resultados → Custos → Custos Totais.

Para que serve: ver quanto foi desembolsado na safra, com e sem ciclo, e em que foi gasto.

Passo a passo:
1. No dock, clique em Resultados, depois em Custos e em Custos Totais.
2. Escolha a fazenda (ou todas) e a safra. O Arato preenche o período da safra (por exemplo, de 1º de agosto a 31 de julho), considerando a data da baixa.
3. Clique em Gerar relatório.
4. Confira o desembolso operacional, com e sem ciclo, e as categorias de gasto.
5. Clique numa categoria para ver os pagamentos que a compõem.

O que acontece depois: é um relatório de consulta.

Cuidados: o relatório considera a data da baixa. Conta a pagar ainda em aberto não aparece no desembolso.

## Custo por hectare

Onde fica: Resultados → Custos → Custo / ha.

Para que serve: comparar os custos por categoria, realizado e previsto lado a lado, por hectare ou por saca.

Antes de começar: para ter o previsto, o orçamento da safra precisa estar lançado.

Passo a passo:
1. No dock, clique em Resultados, depois em Custos e em Custo / ha.
2. Escolha a fazenda, a safra e os ciclos.
3. Clique em Gerar relatório.
4. Confira os custos por categoria, com o realizado e o previsto lado a lado.
5. Troque a forma dos valores para ver por hectare ou por saca.

O que acontece depois: é um relatório de consulta.

Cuidados: custos sem ciclo só entram no custo por hectare de um ciclo depois de distribuídos por uma regra de rateio.

## Regras de rateio

Onde fica: Resultados → Custos → Regras de Rateio (também em Configurações → Sistema → Regras de Rateio).

Para que serve: distribuir o custo de um centro de custo (por exemplo, o administrativo) entre os ciclos da fazenda, para que a DRE e o custo por hectare mostrem o custo completo de cada cultura.

Antes de começar: a fazenda, o ano safra, os ciclos e os centros de custo precisam estar cadastrados.

Passo a passo:
1. No dock, clique em Resultados, depois em Custos e em Regras de Rateio.
2. Clique em Nova Regra.
3. Escolha o modo: Atribuído, em que você informa os percentuais de cada ciclo, ou Por Área Plantada, em que o Arato calcula sozinho pela área de cada ciclo.
4. Escolha a fazenda e o ano safra.
5. Dê um nome à regra (por exemplo, "Rateio Administrativo 26/27").
6. Escolha os centros de custo que serão distribuídos.
7. Clique em Criar Regra.

O que acontece depois: a regra aparece na lista. No fechamento da DRE, o custo dos centros escolhidos é distribuído entre os ciclos da fazenda.

Cuidados:
- No modo Por Área Plantada, a área de cada ciclo precisa estar certa: é ela que define a divisão.
- No modo Atribuído, confira se os percentuais cobrem o total que você quer distribuir.
- Uma regra vale para uma fazenda e um ano safra. Crie uma regra para cada safra.

## Produtividade

Onde fica: Resultados → Desempenho → Produtividade.

Para que serve: ver a área plantada, a área colhida, a produção e a produtividade em sacas por hectare, comparadas com o orçamento.

Antes de começar: o plantio e a colheita precisam estar lançados, com os romaneios dentro da colheita.

Passo a passo:
1. No dock, clique em Resultados, depois em Desempenho e em Produtividade.
2. Escolha a fazenda e a safra.
3. Clique em Gerar relatório.
4. Confira os indicadores: área plantada, área colhida, produção e produtividade em sacas por hectare, ao lado do orçado.

O que acontece depois: é um relatório de consulta.

Cuidados: a produção vem da colheita. Romaneio lançado fora de uma colheita não entra, e a produtividade fica vazia. Lance a colheita em Produção → Colheita, escolha o ciclo e o talhão e use + Romaneio dentro dela.

## Aplicações por ciclo

Onde fica: Resultados → Custos → Aplicações por Ciclo.

Para que serve: ver cada aplicação de insumo da safra, com a dose, o custo por hectare e o custo total.

Antes de começar: as operações de campo (plantio, adubação, pulverização, aplicação aérea etc.) precisam estar lançadas.

Passo a passo:
1. No dock, clique em Resultados, depois em Custos e em Aplicações por Ciclo.
2. Escolha a fazenda, a safra, os ciclos e os talhões.
3. Clique em Gerar Relatório.
4. Na visão Detalhado, confira cada aplicação, com a dose, o custo por hectare e o custo total.
5. Agrupe por insumo, por talhão ou por tipo de operação (por exemplo, Por Insumo).
6. Baixe em Excel (XLSX) ou PDF.

O que acontece depois: é um relatório de consulta.

## Manutenção de máquinas

Onde fica: Resultados → Custos → Manutenção de Máquinas.

Para que serve: ver as manutenções das máquinas e o custo delas no período ou na safra.

Antes de começar: as manutenções precisam estar lançadas. Sem lançamento, o relatório fica vazio.

Passo a passo:
1. No dock, clique em Resultados, depois em Custos e em Manutenção de Máquinas.
2. Escolha o período ou a safra.
3. Escolha os tipos de equipamento e os tipos de manutenção.
4. Clique em Gerar Relatório.

O que acontece depois: é um relatório de consulta.

Cuidados: o relatório com manutenções lançadas não foi verificado nas aulas (a conta de exemplo não tinha manutenção).

## Taxas de referência

Onde fica: Configurações → Sistema → Taxas de Referência.

Para que serve: guardar o CDI, o IPCA, a Selic e outros índices, mês a mês, usados nos contratos financeiros.

Passo a passo:
1. No dock, clique em Configurações, depois em Sistema e em Taxas de Referência.
2. Confira a tabela de índices, mês a mês, buscados no Banco Central.
3. Para atualizar na hora, clique em Atualizar Agora.
4. Se precisar, lance uma taxa à mão em Lançar Manual.

O que acontece depois: nos contratos financeiros, o Arato soma o indexador e os juros fixos para chegar na taxa efetiva.

Cuidados:
- O Arato atualiza os índices sozinho, todo dia primeiro. Só use Atualizar Agora se precisar do dado antes.
- Hoje a tabela pode mostrar os meses fora de ordem, e alguns meses podem ter só parte dos índices. Leia pelo rótulo do mês, e use Lançar Manual se faltar um índice de que o seu contrato precisa.

## Tela de Início

Onde fica: dock → Início.

Para que serve: mostrar, logo ao entrar, a situação do dia: alertas, pendências, avisos e mercado.

Passo a passo:
1. No dock, clique em Início.
2. No topo, veja a saudação, os ciclos ativos e a situação dos mercados.
3. Use a busca para achar qualquer lançamento, contrato ou insumo.
4. Em Alertas & Pendências, veja as contas vencidas, os estoques negativos e as notas que faltam. Clique em ver para ir direto ao problema.
5. No Quadro de Avisos, veja os documentos da fazenda e as certidões perto de vencer.
6. À direita, acompanhe o mercado: soja, milho, algodão, dólar e PTAX.

O que acontece depois: é uma tela de consulta. Cada alerta leva à tela onde o problema é resolvido.

Cuidados: se ao entrar só aparecem as cotações e as certidões, sem o menu, o seu usuário não está vinculado a nenhuma conta ou fazenda. Peça ao gestor para vincular você em Configurações → Usuários → Usuários e Permissões, com um grupo de permissões, e confira se o e-mail do login é o mesmo do cadastro.

## Perguntas frequentes

P: DRE Agrícola e Margens por Safra são a mesma coisa?
R: Hoje sim. Os dois itens abrem a mesma tela (DRE por Safra e Ciclo), com os mesmos filtros e o mesmo resultado. Para ver a margem por hectare ou por saca, troque a forma dos valores.

P: A DRE Agrícola mostra produção zero, mas eu lancei os romaneios.
R: A DRE e a produtividade leem a colheita. Romaneio lançado solto não fica ligado a ela. Lance a colheita em Produção → Colheita, escolha o ciclo e o talhão, e use + Romaneio dentro dela.

P: O que é a coluna "sem ciclo" na DRE?
R: São os custos lançados sem ciclo, como os administrativos. Eles ficam separados para você conferir. Para distribuí-los entre os ciclos, crie uma regra de rateio.

P: Qual a diferença entre rateio Atribuído e Por Área Plantada?
R: No Atribuído, você informa o percentual de cada ciclo. No Por Área Plantada, o Arato divide sozinho pela área de cada ciclo.

P: Qual base de receita uso na DRE Agrícola?
R: Títulos reais para o que foi efetivamente faturado (contas a receber), contratos de venda para o que já foi negociado, e estimativa do orçamento para comparar com o planejado.

P: Por que a folha de dezembro aparece na DRE por Empresa de dezembro, se foi paga em janeiro?
R: A DRE por Empresa é por competência: a folha fechada entra no mês a que pertence, com o bruto, o complemento e os encargos.

P: O Custos Totais não mostra uma conta que lancei.
R: O relatório considera a data da baixa. Conta em aberto, ou baixada fora do período da safra, não aparece.

P: Posso ver o custo por saca?
R: Sim. No Custo / ha e na DRE Agrícola, troque a forma dos valores para por saca.

P: O relatório de Manutenção de Máquinas está vazio.
R: Ele só mostra manutenções lançadas. Confira se há manutenção lançada no período ou na safra escolhidos.

P: As taxas de referência estão desatualizadas.
R: O Arato atualiza todo dia primeiro. Para atualizar na hora, clique em Atualizar Agora; se faltar um índice, use Lançar Manual.

# 8. Ajuda e suporte

Este bloco cobre onde buscar ajuda dentro do Arato: a Olívia, assistente que responde dúvidas, o Arato Academy, com as lições em fases, e o Suporte Remoto. Comece pela Olívia para dúvidas rápidas, use o Arato Academy para aprender uma rotina inteira e chame o suporte remoto quando precisar que um atendente veja a sua tela.

## Olívia, a assistente do Arato

Onde fica: avatar da Olívia, no canto inferior direito da tela.

Para que serve: tirar dúvidas de uso do sistema, em linguagem comum. A Olívia responde com o caminho no menu e o passo a passo.

Passo a passo:
1. Clique na foto da Olívia, no canto da tela.
2. Escreva a sua dúvida, do seu jeito (por exemplo, "Como eu lanço uma conta a pagar?").
3. Aperte Enter.
4. Leia a resposta, com o caminho no sistema e os passos.
5. Para começar outro assunto, clique em Nova conversa.

O que acontece depois: a Olívia só orienta. Ela não lança nem altera nada no sistema.

Cuidados:
- Uma pergunta por vez dá respostas mais precisas. Diga a tela ou a rotina de que está falando.
- Hoje a resposta pode aparecer com asteriscos em volta de algumas palavras (por exemplo, nomes de campos). Os asteriscos só marcam destaque; leia o texto normalmente.

## Arato Academy (aprendizado)

Onde fica: Ajuda → Suporte → Aprendizado.

Para que serve: aprender o Arato com lições organizadas em fases, da configuração inicial até o LCDPR, e ver os processos desenhados em fluxogramas.

Passo a passo:
1. No dock, clique em Ajuda, depois em Suporte e em Aprendizado.
2. Escolha a fase e clique numa lição para ler.
3. No fim da lição, clique em Marcar como concluída.
4. Acompanhe o seu progresso no topo da tela.
5. Na aba Fluxogramas, veja o passo a passo de cada processo, em desenho (BPMN).

O que acontece depois: as lições concluídas contam no seu progresso.

## Suporte remoto

Onde fica: Ajuda → Suporte → Suporte Remoto.

Para que serve: deixar um atendente do suporte ver e usar a sua tela, com a sua autorização, para resolver um problema.

Passo a passo:
1. No dock, clique em Ajuda, depois em Suporte e em Suporte Remoto.
2. Siga os passos da tela: baixe o programa de acesso remoto.
3. Informe o seu ID e a senha ao atendente.
4. Aceite a conexão.
5. Quando terminar, desconecte.

O que acontece depois: o atendente vê a sua tela enquanto a conexão estiver aberta.

Cuidados:
- A senha muda a cada vez. Passe o ID e a senha só ao atendente do suporte.
- Você pode desconectar quando quiser.

## App Campo

Não verificado nas aulas. A versão web do Arato não tem o App Campo; o aplicativo do operador não foi testado.

## Módulo Algodão

Não verificado nas aulas. O módulo aparece no menu em Produção → Algodão, mas é contratado à parte e não estava liberado na conta usada nos testes.

## Perguntas frequentes

P: Como falo com a Olívia?
R: Clique na foto dela, no canto inferior direito da tela, escreva a dúvida e aperte Enter. Para mudar de assunto, clique em Nova conversa.

P: A Olívia pode lançar uma conta para mim?
R: Não. Ela explica o caminho e os passos; o lançamento é feito por você, na tela indicada.

P: A resposta da Olívia veio com asteriscos. Está errada?
R: Não. Os asteriscos só marcam palavras em destaque, como nomes de campos e botões. Leia o texto normalmente.

P: Onde estão as lições do Arato?
R: Em Ajuda → Suporte → Aprendizado (Arato Academy). As lições estão em fases; ao terminar cada uma, clique em Marcar como concluída.

P: Onde vejo o desenho de um processo?
R: Em Ajuda → Suporte → Aprendizado, aba Fluxogramas.

P: É seguro dar acesso remoto ao suporte?
R: A conexão só abre quando você passa o ID e a senha e aceita. A senha muda a cada vez, e você pode desconectar quando quiser.

P: Entrei no Arato e só vejo as cotações e as certidões. Cadê o menu?
R: O seu usuário não está vinculado a nenhuma conta ou fazenda, ou você entrou com outro e-mail. Peça ao gestor para vincular você em Configurações → Usuários → Usuários e Permissões, com um grupo de permissões.

P: Existe aplicativo de celular para o operador de campo?
R: Não verificado nas aulas. A versão web não tem o App Campo; consulte o suporte.
