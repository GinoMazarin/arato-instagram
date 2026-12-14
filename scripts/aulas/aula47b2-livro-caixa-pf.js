// Aula 47b, parte B: LCDPR do produtor PF. Fiscal → Obrigações → LCDPR → Produtores e Participações (Antônio Exemplo Pereira,
// parte A) → + Lançamento manual: receita 10/12/2026 "Venda de 1.000 sacas de soja", NF, Trading Exemplo 12.345.678/0001-95,
// R$ 118.000,00; despesa 12/12/2026 "Compra de adubo", NF, Agro Insumos Exemplo 11.222.333/0001-81, R$ 32.000,00 → Livro Caixa →
// Exportação (sem gerar). Não abre o Cadastro LCDPR (contas reais). SALVAR=0 não adiciona. Locução audio47b2 (f2-f4, f11 da Aula 47).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '2.48,1.54,1.88,1.80,8.62,11.13,10.14,11.10,7.13,5.30,9.69').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
const SALVAR = process.env.SALVAR !== '0';

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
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
  const FIS = () => p.getByText('Fiscal', { exact: true }).filter({ visible: true }).last();
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').filter({ hasText: /Carregar certificado A1|Nova certidão/ }).last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, { label: v }, d); };
  const conf = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const aba = async t => { const a = V(m().getByText(new RegExp('^' + t))); await clicar(p, a, 800); };
  const eventos = []; const ev = n => eventos.push({ n, t: (Date.now() - t0) / 1000 });
  const L = t => V(m().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const shot = n => p.screenshot({ path: `${SAIDA}/aula47-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;




  const abaL = async re => { await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' })); await pausa(p, 400); await clicar(p, p.getByRole('button', { name: re }).filter({ visible: true }).last(), 900); };
  const borra = () => p.evaluate(() => document.querySelectorAll('tr').forEach(tr => { if (/^\s*(BRADESCO|BANCO DO BRASIL)\b/.test(tr.innerText)) tr.style.filter = 'blur(6px)'; }));
  const CT = n => V(p.locator(`xpath=//*[contains(normalize-space(text()),"Contador responsável")]/following::input[${n}]`));
  const ov = () => p.locator('[data-arato-overlay="true"]').filter({ visible: true }).last();
  const ap = t => V(ov().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const parte1 = async (tipo, data, r = 1) => {
    await clicar(p, V(p.getByRole('button', { name: '+ Lançamento manual' })), 300 * r); await pausa(p, 900 * r);
    await clicar(p, V(ov().getByText(tipo, { exact: true })), 400);
    await sel(V(ov().locator('select').filter({ hasText: 'Antônio' })), 'Antônio Exemplo Pereira — 333.444.555-08', 300);
    await sel(V(ov().locator('select').filter({ hasText: 'Fazenda Boa Esperança' })), 'Fazenda Boa Esperança', 300);
    await digita(V(ov().getByPlaceholder('dd/mm/aaaa')), data, 300 * r, 50 * r);
  };
  const parte2 = async (hist, cnpj, valor, r = 1) => {
    await digita(V(ov().getByPlaceholder('Ex: Venda de 100 sacas de milho')), hist, 300 * r, 28 * r); await sel(V(ov().locator('select').filter({ hasText: '3 — Recibo' })), '1 — Nota Fiscal', 300);
    await digita(ap('CPF/CNPJ contraparte'), cnpj, 300 * r, 40 * r); await digita(V(ov().getByPlaceholder('0,00')), valor, 300 * r, 60 * r); await pausa(p, 500 * r);
    const a = V(ov().getByRole('button', { name: 'Adicionar', exact: true })); if (SALVAR) { await clicar(p, a, 400); await pausa(p, 1500); } else { await moverPara(p, a); await clicar(p, V(ov().getByRole('button', { name: 'Cancelar', exact: true })), 300); }
  };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 20 }); await moverPara(p, FIS()); });
  await fala(2, async () => { await clicar(p, FIS(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Obrigações'), 300); });
  await fala(4, async () => { await clicar(p, dlg('LCDPR'), 300); await pausa(p, 900); await fecha(); });
  await fala(5, async () => { await pausa(p, 1200); await abaL(/^Produtores e Participações/); await pausa(p, 800); await tenta(p.getByText(/Antônio Exemplo Pereira/).first()); });
  await fala(6, async () => { await abaL(/^Livro Caixa/); await pausa(p, 1000); await tenta(p.getByText(/entram sozinhos|aparecem aqui automaticamente/).first()); await pausa(p, 3500); await tenta(p.getByRole('button', { name: '+ Lançamento manual' })); });
  await fala(7, async () => { await parte1('Receita', '10122026'); });
  await fala(8, async () => { await parte2('Venda de 1.000 sacas de soja — Trading Exemplo', '12345678000195', '118000,00'); });
  await fala(9, async () => { await parte1('Despesa', '12122026', 0.4); await parte2('Compra de adubo', '11222333000181', '32000,00', 0.35); });
  await p.screenshot({ path: `${SAIDA}/aula47b2-livro.png` });
  await fala(10, async () => { await tenta(p.getByText(/118\.000,00/).first()); await pausa(p, 1200); await tenta(p.getByText(/32\.000,00/).first()); await pausa(p, 1200); await tenta(p.getByText(/86\.000,00|Saldo/).last()); });
  await fala(11, async () => { await abaL(/^Exportação/); await pausa(p, 700); await tenta(p.getByText('Produtor', { exact: true }).first()); await pausa(p, 900); await tenta(p.getByText(/\.txt \(LCDPR\)/)); await pausa(p, 900); await tenta(p.getByText(/Relatório PDF/)); await pausa(p, 700); await tenta(p.getByText(/Gerar e baixar/)); });
  await p.screenshot({ path: `${SAIDA}/aula47b2-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula47b2-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
