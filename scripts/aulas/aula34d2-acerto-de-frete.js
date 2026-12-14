// Aula 34d, parte B: acerto de frete do motorista TAC. Comercial & Logística → Fretes e Transporte → Acerto de Frete →
// Fazenda Boa Esperança, Novembro/2026 → + Abrir Acerto — Carlos Autônomo Exemplo → Confirmar; itens: Adiantamento R$ 1.500,00,
// Combustível (diesel 200 L) R$ 1.240,00, Bônus (entrega no prazo) R$ 250,00. Não fecha: sem CT-e autorizado o líquido é negativo
// (o acerto só importa CT-e autorizado/encerrado). Rotas de emissão bloqueadas. Locução audio34d2 (f2 da Aula 29, f3 da 34b).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '2.27,2.85,2.87,1.99,6.09,6.50,11.44,9.69,9.48,7.44,16.25').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
const SALVAR = process.env.SALVAR !== '0';

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  // Trava: nenhuma chamada de emissão/transmissão (SEFAZ, ANTT, CIOT) sai do navegador durante a gravação.
  await ctx.route(/./, r => { const q = r.request(); if (!['GET', 'HEAD'].includes(q.method()) && /sefaz|antt|transmit|emitir|autoriz|ciot/i.test(q.url())) { console.error('BLOQUEADO', q.url()); return r.abort(); } return r.fallback(); });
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
  const S = t => V(p.locator('select').filter({ hasText: t }));
  const item = async (tipo, desc, valor) => { await sel(V(m().locator('select').filter({ hasText: 'Adiantamento' })), { label: tipo }, 500); await digita(V(m().getByPlaceholder(/Ex: Adiantamento/)), desc, 300, 35); await digita(V(m().getByPlaceholder('0,00')), valor, 300, 80); await clicar(p, V(m().getByRole('button', { name: '+ Adicionar' })), 500); await pausa(p, 1500); };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 20 }); await moverPara(p, CL()); });
  await fala(2, async () => { await clicar(p, CL(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Fretes e Transporte'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Acerto de Frete (TAC)'), 400); });
  await fala(5, async () => { await V(p.getByText(/^Período:/)).waitFor({ timeout: 15000 }).catch(() => {}); await tenta(S('Fazenda Boa Esperança')); await pausa(p, 800); await sel(S('Novembro'), { label: 'Novembro' }, 800); await tenta(S('2026')); });
  await fala(6, async () => { const ab = V(p.getByText(/Abrir Acerto — Carlos/)); await ab.waitFor({ timeout: 10000 }).catch(() => {}); await tenta(p.getByText(/Motoristas TAC sem acerto/i).first()); await pausa(p, 1500); if (SALVAR) { await clicar(p, ab, 500); await conf(); } });
  await fala(7, async () => { await pausa(p, 1200); await tenta(m().getByText(/Itens do acerto/i).first()); await pausa(p, 3000); await tenta(m().getByText(/Valor Bruto/).first()); });
  await fala(8, async () => { await item('Adiantamento', 'Adiantamento de 05/11', '1500'); });
  await fala(9, async () => { await item('Combustível', 'Diesel 200 L no posto', '1240'); });
  await fala(10, async () => { await item('Bônus', 'Bônus pela entrega no prazo', '250'); });
  await p.screenshot({ path: `${SAIDA}/aula34d2-itens.png` });
  await fala(11, async () => { await tenta(m().getByText(/Valor Bruto/).first()); await pausa(p, 2500); await tenta(m().getByText(/Combustível/).first()); await pausa(p, 2500); await tenta(V(m().getByRole('button', { name: /Fechar Acerto e Gerar CP/ }))); });
  await p.screenshot({ path: `${SAIDA}/aula34d2-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula34d2-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
