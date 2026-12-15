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
