// Aula 42, trecho B (fala 14, Garantias): contrato já salvo → Abrir → aba Pagamento → Garantias: hipoteca 1º grau, imóvel rural,
// Matr. 12.345 → + Adicionar. Emendado entre as falas 13 e 15 da gravação principal (depois da correção do Banco de Dúvidas 77).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '7.24,1.57,2.43,2.12,7.18,9.56,11.89,3.74,11.44,8.49,11.91,13.69,8.59,8.05,10.34,5.54,7.84,5.02').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
const SALVAR = process.env.SALVAR !== '0';

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  p.on('dialog', d => d.dismiss());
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
  const FIN = () => V(p.getByText('Financeiro', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').filter({ hasText: /Contrato Financeiro|Custeio Soja/ }).last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, { label: v }, d); };
  const conf = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const aba = async t => { const a = V(m().getByText(new RegExp('^' + t))); await clicar(p, a, 800); };
  const shot = n => p.screenshot({ path: `${SAIDA}/aula42b-${n}.png` });


  await p.goto('https://web.arato.agr.br/financeiro/contratos', { waitUntil: 'networkidle' }); await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  await p.screenshot({ path: `${SAIDA}/aula42b-antes.png` });
  await p.getByText('Abrir', { exact: true }).first().click(); await pausa(p, 2000);
  await V(m().getByText(/^Pagamento/)).click(); await pausa(p, 1500); await p.mouse.move(900, 500);
  const inicioUtil = (Date.now() - t0) / 1000;
  await fala(14, async () => {
    await aba('Garantias');
    await sel(S('Alienação Fiduciária'), 'Hipoteca', 500);
    await sel(S('1° Grau'), '1° Grau', 500);
    await sel(S('Imóvel Rural (Matrícula)'), 'Imóvel Rural (Matrícula)', 500);
    await sel(S('Matr. 12.345'), 'Matr. 12.345 — 2400 ha', 500);
    await clicar(p, V(m().getByRole('button', { name: /\+ Adicionar/ })), 500); await conf();
    await shot('garantia');
  });
  await pausa(p, 1500); await shot('garantia');
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula42b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos }));
})();
