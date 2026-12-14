// Aula 34b, parte B: CT-e com CIOT (sem transmitir). Comercial & Logística → Fretes e Transporte → CT-e → + Emitir CT-e:
// emitente Transportes Boa Esperança Ltda (parte A), tomador remetente, CFOP 5353, Agropecuária Boa Esperança → Trading Exemplo S.A.,
// Nova Mutum (5106224) → Rondonópolis (5107602), soja 37 t, R$ 72.766,67, EXE1A23 + Motorista Exemplo, frete R$ 4.500,00 (CST 51);
// CIOT: fim 15/12/2026, 480 km, CEP 78450-000 → 78700-000, CIOT fictício 123456789012 / 1234 (Usar este CIOT; NÃO clica em Gerar).
// Salvar CT-e → Rascunho. Não clica em Autorizar SEFAZ nem em Espelho. Rotas de emissão bloqueadas. Locução audio34b2 (f2 da Aula 29).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '1.70,2.85,2.87,3.27,5.67,11.78,8.83,9.06,8.05,10.08,11.31,14.34,12.12,5.75,7.73').split(',').map(Number);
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
  const ph = t => V(m().getByPlaceholder(t, { exact: true }));
  const apos = t => V(m().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const opc = async t => { await pausa(p, 600); await clicar(p, p.getByText(t, { exact: true }).filter({ visible: true }).last(), 500); };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 20 }); await moverPara(p, CL()); });
  await fala(2, async () => { await clicar(p, CL(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Fretes e Transporte'), 400); });
  await fala(4, async () => { await clicar(p, dlg('CT-e — Conhecimento de Transporte'), 400); });
  await fala(5, async () => { await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: '+ Emitir CT-e' })), 400); await pausa(p, 900); await sel(S('Selecionar emitente'), { index: 1 }, 600); });
  await fala(6, async () => { await sel(S('Remetente (quem envia)'), { label: 'Remetente (quem envia)' }, 1500); await sel(S('5353'), { label: '5353 — Prestação de serviço de transporte a estabelecimento comercial' }, 2500); await tenta(m().getByText('Natureza da Operação').first()); });
  await fala(7, async () => {
    const c1 = V(m().getByText('— Selecionar —', { exact: true })); await centro(c1); await clicar(p, c1, 400); await p.keyboard.type('Agropec', { delay: 70 }); await opc('Agropecuária Boa Esperança · 98.765.432/0001-98');
    const c2 = V(m().getByText('— Selecionar —', { exact: true })); await centro(c2); await clicar(p, c2, 600); await p.keyboard.type('Trading Ex', { delay: 70 }); await opc('Trading Exemplo S.A. · 12.345.678/0001-95');
  });
  await fala(8, async () => { await tenta(ph('Nova Mutum')); await pausa(p, 800); await digita(apos('Município de Destino'), 'Rondonópolis', 400, 50); await digita(ph('5107602'), '5107602', 300, 60); });
  await fala(9, async () => { await digita(apos('Quantidade'), '3700', 300, 80); await tenta(S('TON')); await digita(apos('Valor da Mercadoria (R$)'), '72766,67', 300, 45); await digita(apos('Peso Bruto (kg)'), '3700000', 300, 45); await digita(apos('Peso Líquido (kg)'), '3700000', 300, 45); });
  await fala(10, async () => { await sel(S('Selecionar conjunto ou veículo'), { label: 'EXE1A23 — Carreta LS (sem implemento)' }, 800); await tenta(ph('Escolha da lista ou digite o nome')); await pausa(p, 1200); await digita(apos('Valor do Frete (R$)'), '4500,00', 600, 70); await tenta(S('51 — Diferimento')); });
  await fala(11, async () => { await tenta(m().getByText(/^CIOT —/i).first()); await digita(apos('Data fim da viagem'), '15122026', 500, 60); await digita(ph('ex.: 850 (km rodoviários)'), '480', 300, 90); await tenta(S('2101 — Soja')); await digita(ph('do cadastro do remetente'), '78450000', 400, 50); await digita(ph('78450-000'), '78700000', 300, 50); const cs = V(m().getByText(/^Caminhão simples/)); if (await cs.count()) await clicar(p, cs, 400); });
  await p.screenshot({ path: `${SAIDA}/aula34b2-ciot.png` });
  await fala(12, async () => { await tenta(m().getByRole('button', { name: 'Gerar CIOT via ANTT' })); await pausa(p, 2500); await digita(ph('000000000000'), '123456789012', 600, 70); await digita(V(m().locator('xpath=.//*[contains(text(),"Cód. verificador")]/following::input[1]')), '1234', 300, 90); await clicar(p, V(m().getByRole('button', { name: 'Usar este CIOT' })), 600); });
  await fala(13, async () => { await pausa(p, 600); await tenta(m().getByText(/herda este CIOT/).first()); await pausa(p, 3500); await tenta(S('Nenhuma NF-e autorizada')); });
  await p.screenshot({ path: `${SAIDA}/aula34b2-form.png` });
  await fala(14, async () => { if (SALVAR) { await clicar(p, V(m().getByRole('button', { name: 'Salvar CT-e' })), 500); await conf(); } });
  await fala(15, async () => { await pausa(p, 1000); const r = V(p.locator('tr').filter({ hasText: 'Motorista Exemplo' })); await tenta(r.getByText('Rascunho').first()); await pausa(p, 1500); await tenta(r.getByRole('button', { name: 'Autorizar SEFAZ' })); });
  await p.screenshot({ path: `${SAIDA}/aula34b2-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula34b2-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
