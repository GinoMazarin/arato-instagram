// Aula 51: relatórios de notas (só leitura). Documentos Fiscais → Relatórios → Processamento de NF e NFS-e (01/01–31/12/2026 → Gerar);
// NFs Canceladas pelo Emitente (desde 01/01/2026 → Gerar).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '7.86,2.27,1.85,3.68,11.36,10.63,3.00,8.54,11.28').split(',').map(Number);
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
  const DOC = () => p.getByText(/^Documentos\s*Fiscais$/).filter({ visible: true }).last(); const CFG = () => p.getByText('Configurações', { exact: true }).filter({ visible: true }).last(); const CAD = () => p.getByText('Cadastros', { exact: true }).filter({ visible: true }).last();
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"], [role=dialog]').filter({ visible: true }).last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, { label: v }, d); };
  const conf = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const aba = async t => { const a = V(m().getByText(new RegExp('^' + t))); await clicar(p, a, 800); };
  const eventos = []; const ev = n => eventos.push({ n, t: (Date.now() - t0) / 1000 });
  const L = t => V(m().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const shot = n => p.screenshot({ path: `${SAIDA}/aula51-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;







  const rel = async item => { await p.mouse.move(700, 300); await clicar(p, DOC(), 300); await pausa(p, 500); await clicar(p, dlg('Relatórios'), 300); await pausa(p, 500); await clicar(p, dlg(item), 300); await pausa(p, 900); await fecha(); };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, DOC()); });
  await fala(2, async () => { await clicar(p, DOC(), 300); });
  await fala(3, async () => { await moverPara(p, dlg('Relatórios')); await clicar(p, dlg('Relatórios'), 300); });
  await fala(4, async () => { await clicar(p, dlg('Processamento de NF e NFS-e'), 300); await pausa(p, 900); await fecha(); });
  await fala(5, async () => { await pausa(p, 600); await digita(V(p.getByPlaceholder('dd/mm/aaaa')), '01012026', 300, 80); await digita(p.getByPlaceholder('dd/mm/aaaa').filter({ visible: true }).nth(1), '31122026', 300, 80);
    await tenta(p.getByText('Operação Gerencial', { exact: true }).first()); await pausa(p, 700); await tenta(p.getByPlaceholder('nome ou CNPJ')); await pausa(p, 500);
    await clicar(p, V(p.getByRole('button', { name: /^(Gerar|Atualizar)$/ })), 1500); });
  await fala(6, async () => { await pausa(p, 600); await tenta(p.getByText('Herbicida Exemplo 480').first()); await pausa(p, 1500); await tenta(p.getByText(/COMPRA DE SEMENTES/).first()); await pausa(p, 1200); await tenta(p.getByText(/sem OG/).first()); await pausa(p, 1000); await tenta(p.getByText(/sem centro de custo/).first()); await shot('proc'); });
  await fala(7, async () => { await tenta(p.getByRole('button', { name: /Imprimir/ })); await pausa(p, 800); await tenta(p.getByRole('button', { name: /Excel/ })); });
  await fala(8, async () => { await rel('NFs Canceladas pelo Emitente'); });
  await fala(9, async () => { await pausa(p, 600); await digita(V(p.getByPlaceholder('dd/mm/aaaa')), '01012026', 300, 80); await tenta(p.getByText(/Só sem NF substituta/)); await pausa(p, 600);
    await clicar(p, V(p.getByRole('button', { name: /^(Gerar|Atualizar)$/ })), 1500); await shot('final'); });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula51-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos, eventos }));
})();
