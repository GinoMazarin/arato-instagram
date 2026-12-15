// Aula 50: parâmetros e operações fiscais. Configurações → Sistema → Parâmetros Fiscais (NF-e): aba Fiscal — NF-e (só olha; não muda
// ambiente nem certificado); Tributação NCM → Carregar padrões do agro (51 NCMs); Operações Fiscais → Editar "Remessa para Armazém"
// (só abre e cancela). Cadastros → Cadastros — Financeiro → Histórico Fiscal (CFOPs).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '9.14,2.14,2.30,1.99,13.06,11.18,10.12,10.34,5.41,7.11,9.20').split(',').map(Number);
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
  const CFG = () => p.getByText('Configurações', { exact: true }).filter({ visible: true }).last(); const CAD = () => p.getByText('Cadastros', { exact: true }).filter({ visible: true }).last();
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"], [role=dialog]').filter({ visible: true }).last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, { label: v }, d); };
  const conf = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const aba = async t => { const a = V(m().getByText(new RegExp('^' + t))); await clicar(p, a, 800); };
  const eventos = []; const ev = n => eventos.push({ n, t: (Date.now() - t0) / 1000 });
  const L = t => V(m().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const shot = n => p.screenshot({ path: `${SAIDA}/aula50-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;






  const abaP = async t => { await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' })); await pausa(p, 400); await clicar(p, V(p.getByRole('button', { name: t, exact: true })), 900); };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, CFG()); });
  await fala(2, async () => { await clicar(p, CFG(), 300); });
  await fala(3, async () => { await moverPara(p, dlg('Sistema')); await clicar(p, dlg('Sistema'), 300); });
  await fala(4, async () => { await clicar(p, dlg('Parâmetros Fiscais (NF-e)'), 300); await pausa(p, 900); await fecha(); });
  await fala(5, async () => { await abaP('Fiscal — NF-e'); await tenta(p.getByText(/Parâmetros Fiscais — NF-e por Emitente/)); await pausa(p, 1500); await tenta(p.getByText(/PJ — e-CNPJ/)); await pausa(p, 1500); await tenta(p.getByText('Homologação', { exact: true }).first()); await pausa(p, 1200); await tenta(p.getByText('Produção', { exact: true }).first()); await shot('nfe'); });
  await fala(6, async () => { await abaP('Tributação NCM'); await tenta(p.getByText(/Tributação por NCM/)); await pausa(p, 2500); await clicar(p, V(p.getByRole('button', { name: /Carregar padrões do agro/ })), 800); });
  await fala(7, async () => { const o = p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Carregar padrões do agro' }).last(); await pausa(p, 600); await tenta(o.getByText(/Grãos \(venda\)/)); await pausa(p, 1200); await tenta(o.getByText(/Defensivos e inoculantes/)); await pausa(p, 1200); await shot('ncm');
    const ok = V(o.getByRole('button', { name: /^(Confirmar|Carregar)/ })); if (await ok.count()) await moverPara(p, ok); await pausa(p, 1500);
    // NCM_SALVA=1 confirma (item 90 corrigido em 15/12/2026); sem a variável, cancela.
    if (process.env.NCM_SALVA === '1' && await ok.count()) { await clicar(p, ok, 400); const cf = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); await cf.last().waitFor({ timeout: 3000 }).catch(() => {}); if (await cf.count()) { await cf.last().click(); } await pausa(p, 2500); await shot('ncm-carregado'); }
    else { const c = V(o.getByRole('button', { name: 'Cancelar', exact: true })); if (await c.count()) await clicar(p, c, 500); else await p.keyboard.press('Escape'); } });
  await fala(8, async () => { await abaP('Operações Fiscais'); await tenta(p.getByText(/Define o perfil fiscal/)); await pausa(p, 1500); await tenta(p.getByText('Remessa para Armazém / Depósito').first()); await pausa(p, 1200); await tenta(p.getByText(/^5905/).first()); });
  await fala(9, async () => { const r = V(p.locator('tr').filter({ hasText: 'Remessa para Armazém / Depósito' })); await clicar(p, r.getByRole('button', { name: 'Editar' }), 1500); await shot('editar');
    await pausa(p, 1200); const c = V(m().getByRole('button', { name: /^(Cancelar|Fechar)$/ })); if (await c.count()) await clicar(p, c, 500); else { await p.keyboard.press('Escape'); avisos.push('sem cancelar no editar'); }
    await pausa(p, 500); await tenta(p.getByRole('button', { name: /Nova Operação/ })); });
  await fala(10, async () => { await p.mouse.move(700, 300); await clicar(p, CAD(), 300); await pausa(p, 500); await clicar(p, dlg('Cadastros — Financeiro'), 300); await pausa(p, 500); await clicar(p, dlg('Histórico Fiscal (CFOPs)'), 300); await pausa(p, 900); await fecha(); });
  await fala(11, async () => { await pausa(p, 800); await tenta(p.getByText('VENDA DE SOJA').first()); await pausa(p, 1500); await tenta(p.getByText(/VENDA DE PRODUCAO/).first()); await pausa(p, 1200); await tenta(p.getByText(/Normal \(Compra e Venda\)/).first()); await shot('final'); });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula50-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos, eventos }));
})();
