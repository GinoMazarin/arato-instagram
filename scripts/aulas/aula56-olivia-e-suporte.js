// Aula 56: ajuda. Olívia (avatar no canto: "Como eu lanço uma conta a pagar?"), Ajuda → Suporte → Aprendizado (Arato Academy, lição
// "Navegação", Fluxogramas BPMN; não marca lição como concluída), Ajuda → Suporte → Suporte Remoto (não baixa nada).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '8.49,4.21,7.18,7.47,3.53,2.12,1.59,8.62,6.03,5.28,6.24,9.56').split(',').map(Number);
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
  const AJU = () => p.getByText('Ajuda', { exact: true }).filter({ visible: true }).last(); const INI = () => p.getByText('Início', { exact: true }).filter({ visible: true }).last(); const CFG = () => p.getByText('Configurações', { exact: true }).filter({ visible: true }).last(); const CAD = () => p.getByText('Cadastros', { exact: true }).filter({ visible: true }).last();
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"], [role=dialog]').filter({ visible: true }).last();
  const S = t => V(m().locator('select').filter({ hasText: t }));
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, { label: v }, d); };
  const conf = async () => { for (let k = 0; k < 3; k++) { await pausa(p, 700); const c = p.getByRole('button', { name: 'Confirmar', exact: true }).filter({ visible: true }); if (!(await c.count())) break; await moverPara(p, c.last()); await c.last().click({ force: true }); await pausa(p, 1200); } };
  const aba = async t => { const a = V(m().getByText(new RegExp('^' + t))); await clicar(p, a, 800); };
  const eventos = []; const ev = n => eventos.push({ n, t: (Date.now() - t0) / 1000 });
  const L = t => V(m().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::input[1]`));
  const shot = n => p.screenshot({ path: `${SAIDA}/aula56-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;








  const sup = async item => { await p.evaluate(() => window.scrollTo({ top: 0 })); await p.mouse.move(700, 300); await clicar(p, AJU(), 300); await pausa(p, 500); await clicar(p, dlg('Suporte'), 300); await pausa(p, 500); await clicar(p, dlg(item), 300); await pausa(p, 900); await fecha(); };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await p.mouse.move(1870, 1030, { steps: 25 }); });
  await fala(2, async () => { await pausa(p, 800); await p.mouse.click(1870, 1030); await pausa(p, 1500); await tenta(p.getByText('Como posso ajudar?')); });
  await fala(3, async () => { const ta = V(p.getByPlaceholder('Digite sua dúvida...')); await clicar(p, ta, 300); await ta.pressSequentially('Como eu lanço uma conta a pagar?', { delay: 70 }); await pausa(p, 500); await p.keyboard.press('Enter'); });
  await fala(4, async () => { await p.getByText(/Novo Lançamento/).first().waitFor({ timeout: 40000 }).catch(() => avisos.push('olívia sem resposta')); await pausa(p, 1500); await tenta(p.getByText(/Novo Lançamento/).first()); await pausa(p, 1500); await tenta(p.getByText('Nova conversa').first()); await shot('olivia'); });
  await fala(5, async () => { await p.mouse.click(1000, 600); await pausa(p, 300); const x = p.getByText('×', { exact: true }).filter({ visible: true }); if (await x.count()) await clicar(p, x.first(), 500); await p.mouse.move(700, 300); await moverPara(p, AJU()); await clicar(p, AJU(), 300); });
  await fala(6, async () => { await moverPara(p, dlg('Suporte')); await clicar(p, dlg('Suporte'), 300); });
  await fala(7, async () => { await clicar(p, dlg('Aprendizado'), 300); await pausa(p, 900); await fecha(); });
  await fala(8, async () => { await pausa(p, 600); await tenta(p.getByText(/Fase 0 — Bem-vindo ao Arato/).first()); await pausa(p, 1200); await tenta(p.getByText(/Fase 10 — LCDPR/).first()); await pausa(p, 800); await clicar(p, V(p.getByText('Navegação: TopNav e módulos')), 1000); });
  await fala(9, async () => { await tenta(p.getByText('Marcar como concluída').first()); await pausa(p, 1500); await tenta(p.getByText(/de 30 lições concluídas/).first()); await shot('academy'); });
  await fala(10, async () => { await clicar(p, V(p.getByRole('button', { name: /Fluxogramas BPMN/ })), 1500); await shot('bpmn'); });
  await fala(11, async () => { await sup('Suporte Remoto'); });
  await fala(12, async () => { await pausa(p, 600); await tenta(p.getByText(/Baixar suporte remoto/).first()); await pausa(p, 1500); await tenta(p.getByText(/Informe o seu ID e a senha/).first()); await pausa(p, 1500); await tenta(p.getByText('Aceite a conexão').first()); await pausa(p, 1200); await tenta(p.getByText('Segurança', { exact: true }).first()); await shot('final'); });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula56-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos, eventos }));
})();
