// Aula 34c: MDF-e com CIOT (sem transmitir). Comercial & Logística → Fretes e Transporte → MDF-e → + Emitir MDF-e:
// emitente Transportes Boa Esperança Ltda, MT → MT, início Nova Mutum (5106224), EXE1A23 + Motorista Exemplo; CIOT: frete R$ 4.500,00,
// fim 15/12/2026, 480 km, CEP 78450-000 → 78700-000, IBGE 5106224 → 5107602, soja, 37 t, CIOT fictício 123456789012 / 1234
// (Usar este CIOT; NÃO clica em Gerar); NF-e avulsa com chave fictícia; carga soja em grão, 01 granel sólido, NCM 12010090,
// 37.000 kg, R$ 72.766,67; Seguro: Seguradora Exemplo S.A., RCTRC-0001-2026, PIX 33444555000181, averbação AV-2026-000123.
// Salvar MDF-e → Rascunho. Não clica em Autorizar SEFAZ. Rotas de emissão bloqueadas. Locução audio34c (f2 da Aula 29, f3 da 34b).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '5.67,2.85,2.87,3.40,15.62,5.17,14.55,3.53,15.23,14.84,7.97,11.99,7.86,6.92,9.95').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
const SALVAR = process.env.SALVAR !== '0';

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  // Trava: nenhuma chamada de emissão/transmissão (SEFAZ, ANTT, CIOT) sai do navegador durante a gravação.
  await ctx.route(/./, r => { const q = r.request(); if (!['GET', 'HEAD'].includes(q.method()) && /sefaz|antt|transmit|emitir|autoriz|ciot/i.test(q.url())) { console.error('BLOQUEADO', q.url()); return r.abort(); } return r.fallback(); });
  // Lista de remetente/destinatário: empresas reais (com CNPJ) borradas; ficam nítidas só as fictícias.
  await ctx.addInitScript(() => { setInterval(() => document.querySelectorAll('[role=option]').forEach(o => { o.style.filter = /Exemplo|Boa Esperança|Selecionar/.test(o.innerText) ? '' : 'blur(5px)'; }), 100); });
  p.on('dialog', d => d.accept());
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => {
    const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) { try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } }
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`);
  };
  const V = loc => loc.filter({ visible: true }).first();
  const fecha = () => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const centro = async loc => { await loc.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'smooth' })).catch(() => {}); await pausa(p, 300); };
  const tenta = async loc => { if (await V(loc).count()) { await centro(V(loc)); await moverPara(p, V(loc)); } else avisos.push('não achei ' + loc); };
  const CAD = () => V(p.getByText('Cadastros', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const I = i => m().locator('input,select,textarea').filter({ visible: true }).nth(i);
  const digita = async (loc, txt, antes = 350, delay = 90) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, v, d); };
  const combo = async (gatilho, busca, opcao) => { await centro(V(m().getByText(gatilho, { exact: true }))); await clicar(p, V(m().getByText(gatilho, { exact: true })), 400); await pausa(p, 400); if (busca) { await p.keyboard.type(busca, { delay: 70 }); await pausa(p, 500); } const o = p.getByRole('option', { name: opcao, exact: true }).filter({ visible: true }); if (await o.count()) await clicar(p, o.first(), 400); else await clicar(p, p.getByText(opcao, { exact: true }).filter({ visible: true }).last(), 400); };
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: /Confirmar ação/ }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  const CL = () => V(p.getByText('Comercial & Logística', { exact: true }));
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const ph = (t, n = 0) => m().getByPlaceholder(t, { exact: true }).filter({ visible: true }).nth(n);
  const apos = t => V(m().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const CHAVE = '51261298765432000198550010000000031123456785';
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 20 }); await pausa(p, 2500); await moverPara(p, CL()); });
  await fala(2, async () => { await clicar(p, CL(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Fretes e Transporte'), 400); });
  await fala(4, async () => { await clicar(p, dlg('MDF-e — Manifesto de Cargas'), 400); });
  await fala(5, async () => { await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: '+ Emitir MDF-e' })), 400); await pausa(p, 1500); await tenta(m().getByText('CT-e vinculados', { exact: false }).first()); await pausa(p, 2500); await tenta(m().getByText(/Nenhum CT-e autorizado/).first()); });
  await fala(6, async () => { await sel(S('Automático (transportadora'), { index: 1 }, 1200); await tenta(m().locator('input').filter({ visible: true }).nth(0)); });
  await fala(7, async () => { await sel(m().locator('select').filter({ visible: true }).nth(1), 'MT', 600); await digita(ph('Nova Mutum'), 'Nova Mutum', 400, 45); await digita(ph('5106224'), '5106224', 300, 50); await sel(m().locator('select').filter({ visible: true }).nth(2), 'MT', 800); await tenta(m().getByText(/UFs do Percurso/).first()); });
  await fala(8, async () => { await sel(S('Selecionar conjunto ou veículo'), { label: 'EXE1A23 — Carreta LS (sem implemento)' }, 800); await tenta(ph('Escolha da lista ou digite o nome')); });
  await fala(9, async () => {
    await digita(ph('4500.00'), '4500,00', 300, 40); await digita(apos('Data Fim da Viagem *'), '15122026', 300, 40); await digita(ph('ex.: 850 (km rodoviários)'), '480', 300, 60);
    await digita(ph('78450-000'), '78450000', 300, 40); await digita(ph('5106224', 1), '5106224', 300, 40); await digita(ph('opcional com o IBGE (ex.: 11015-000)'), '78700000', 300, 40); await digita(ph('3548708'), '5107602', 300, 40);
    await sel(S('Granel vegetal'), { label: 'Soja' }, 400); await digita(ph('28.5'), '37', 300, 60);
  });
  await p.screenshot({ path: `${SAIDA}/aula34c-ciot.png` });
  await fala(10, async () => { await digita(ph('000000000000'), '123456789012', 500, 60); await digita(V(m().locator('xpath=.//*[contains(text(),"Cód. verificador")]/following::input[1]')), '1234', 300, 80); await clicar(p, V(m().getByRole('button', { name: 'Usar este CIOT' })), 600); await pausa(p, 800); await tenta(m().getByText(/123456789012/).first()); await pausa(p, 1500); const g = V(m().getByRole('button', { name: /Gerar (novo|CIOT)/ })); if (await g.count()) await moverPara(p, g); });
  await fala(11, async () => { await digita(ph('Chave de acesso 1 (44 dígitos)'), CHAVE, 500, 25); await tenta(m().getByRole('button', { name: '+ Adicionar NF-e' })); });
  await fala(12, async () => { await digita(ph('Descrição do produto transportado'), 'Soja em grão', 300, 40); await sel(S('01 — Granel sólido'), { label: '01 — Granel sólido' }, 400); await digita(apos('NCM do produto'), '12010090', 300, 40); await digita(apos('CEP do carregamento'), '78450000', 300, 35); await digita(apos('CEP do descarregamento'), '78700000', 300, 35); await digita(apos('Peso Total (kg)'), '3700000', 300, 35); await digita(apos('Valor Total da Carga (R$)'), '72766,67', 300, 35); });
  await p.screenshot({ path: `${SAIDA}/aula34c-dados.png` });
  await fala(13, async () => { await clicar(p, V(m().getByRole('button', { name: 'Seguro e Averbação', exact: true })), 400); await digita(ph('Ex: Porto Seguro Cia de Seguros Gerais'), 'Seguradora Exemplo S.A.', 300, 25); await digita(ph('00.000.000/0001-00'), '11444777000161', 200, 25); await digita(apos('Nº da Apólice'), 'RCTRC-0001-2026', 200, 25); await digita(ph('CNPJ, e-mail, telefone ou chave aleatória'), '33444555000181', 200, 25); await digita(ph('Informe a averbação desta viagem'), 'AV-2026-000123', 200, 25); });
  await p.screenshot({ path: `${SAIDA}/aula34c-seguro.png` });
  await fala(14, async () => { if (SALVAR) { await clicar(p, V(m().getByRole('button', { name: 'Salvar MDF-e' })), 500); await conf(); } });
  await fala(15, async () => { await pausa(p, 1000); const r = V(p.locator('tr').filter({ hasText: 'Motorista Exemplo' })); await tenta(r.getByText('Rascunho').first()); await pausa(p, 1500); await tenta(r.getByRole('button', { name: 'Autorizar SEFAZ' })); await pausa(p, 2000); await tenta(p.getByRole('button', { name: 'Encerrar por chave' })); });
  await p.screenshot({ path: `${SAIDA}/aula34c-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula34c-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
