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
