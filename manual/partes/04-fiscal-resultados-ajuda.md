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
