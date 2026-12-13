// Aula 21b: corrigir romaneio lançado errado. Antes de gravar: setup cria o romaneio 0002 (EXE1A23, 16/02/2027, bruto 54.000 kg por
// engano, tara 15.000 → 650 sc, Silo Boa Esperança, confirmado). Gravação: Produção → Colheita → Romaneios de Produção → Abrir 0002 →
// ↩ Estornar entrada (volta a Rascunho) → Fechar → ✕ na linha → excluído. O 0001 (500 sc) não é tocado.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '5.15,1.67,2.04,1.85,14.08,10.23,9.51,6.37,4.21').split(',').map(Number);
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
  const PRD = () => p.getByText('Produção', { exact: true }).filter({ visible: true }).last(); const INI = () => p.getByText('Início', { exact: true }).filter({ visible: true }).last(); const CFG = () => p.getByText('Configurações', { exact: true }).filter({ visible: true }).last(); const CAD = () => p.getByText('Cadastros', { exact: true }).filter({ visible: true }).last();
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"], [role=dialog]').filter({ visible: true }).last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, { label: v }, d); };
  const conf = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const aba = async t => { const a = V(m().getByText(new RegExp('^' + t))); await clicar(p, a, 800); };
  const eventos = []; const ev = n => eventos.push({ n, t: (Date.now() - t0) / 1000 });
  const L = t => V(m().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const shot = n => p.screenshot({ path: `${SAIDA}/aula21b-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;








  const conf2 = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: /^(Confirmar|Estornar|Excluir|Sim)$/ }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const linha = () => V(p.locator('tr').filter({ hasText: '0002' }));
  const ov = () => p.locator('[data-arato-overlay="true"]').last();
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, PRD()); });
  await fala(2, async () => { await clicar(p, PRD(), 300); });
  await fala(3, async () => { await moverPara(p, dlg('Colheita')); await clicar(p, dlg('Colheita'), 300); });
  await fala(4, async () => { await clicar(p, dlg('Romaneios de Produção'), 300); await pausa(p, 900); await fecha(); });
  await fala(5, async () => { await pausa(p, 800); await tenta(linha().getByText(/650/).first()); await pausa(p, 2500); await tenta(linha().getByText('39.000 kg')); await pausa(p, 1500); await clicar(p, linha().getByRole('button', { name: 'Abrir' }), 1200);
    await tenta(ov().getByText('Peso Bruto (kg) *')); await pausa(p, 1200); await tenta(ov().getByText(/Total em sacas/)); });
  await fala(6, async () => { await tenta(ov().getByText(/Romaneio confirmado — apenas leitura/)); await pausa(p, 1500); await clicar(p, V(ov().getByRole('button', { name: /Estornar entrada/ })), 800); await conf2(); await pausa(p, 1500); await shot('estornado'); });
  await fala(7, async () => { const o = p.locator('[data-arato-overlay="true"]').filter({ hasText: /Romaneio de Entrada/ }).last(); await tenta(o.getByText('Peso Bruto (kg) *')); await pausa(p, 1200); await tenta(o.getByRole('button', { name: /Confirmar Entrada|Salvar/ }).first()); await shot('rascunho'); });
  await fala(8, async () => { const o = p.locator('[data-arato-overlay="true"]').filter({ hasText: /Romaneio de Entrada/ }).last(); const f = V(o.getByRole('button', { name: /^(Fechar|Cancelar)$/ })); if (await f.count()) await clicar(p, f, 800); else { await p.keyboard.press('Escape'); await pausa(p, 800); }
    await tenta(linha().getByText(/Rascunho|Em Pesagem/)); await pausa(p, 800); const x = linha().getByRole('button', { name: /^(✕|×|🗑|Excluir)$/ }); if (await x.count()) { await clicar(p, x.first(), 800); await conf2(); } else avisos.push('sem excluir na linha'); });
  await fala(9, async () => { await pausa(p, 1200); if (await p.locator('tr').filter({ hasText: '0002' }).count()) avisos.push('0002 ainda na lista'); await tenta(p.getByText('0001', { exact: true }).first()); await shot('final'); });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula21b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos, eventos }));
})();
