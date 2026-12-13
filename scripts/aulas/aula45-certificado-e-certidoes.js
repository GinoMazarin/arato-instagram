// Aula 45: certificado digital e certidões. Fiscal → Controle → Certificado Digital → + Adicionar certificado (mostra titular, arquivo
// .pfx/.p12 e senha e CANCELA: não carrega certificado nenhum) → Como renovar. Fiscal → Controle → Certidões (CND) →
// "+ Agropecuária Boa Esperança" (produtor sem CND Federal) → Receita Federal / PGFN, nº EX0001.2026.1234, código A1B2.C3D4.E5F6.7A8B,
// emissão 01/12/2026, validade 30/05/2027 → Salvar. SALVAR=0 faz ensaio.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '8.93,1.54,1.91,2.25,8.41,13.87,4.96,5.54,9.95,7.78,9.95,11.23,8.70').split(',').map(Number);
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
  const shot = n => p.screenshot({ path: `${SAIDA}/aula45-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;



  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, FIS()); });
  await fala(2, async () => { await clicar(p, FIS(), 300); });
  await fala(3, async () => { await moverPara(p, dlg('Controle')); await clicar(p, dlg('Controle'), 300); });
  await fala(4, async () => { await clicar(p, dlg('Certificado Digital'), 300); await pausa(p, 800); await fecha(); });
  await fala(5, async () => { await pausa(p, 800); await tenta(p.getByText('Certificados Digitais A1')); await pausa(p, 1500); await tenta(p.getByText(/Nenhum certificado configurado/)); await pausa(p, 1200); await clicar(p, V(p.getByText('+ Adicionar certificado')), 600); });
  await fala(6, async () => {
    await pausa(p, 600); await tenta(V(m().locator('select'))); await pausa(p, 1800);
    await tenta(m().getByText('Clique ou arraste')); await pausa(p, 2200);
    await tenta(m().getByPlaceholder(/Senha do/)); await pausa(p, 1800);
    await tenta(m().getByRole('button', { name: /Carregar certificado/ })); await pausa(p, 2500);
    await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500);
  });
  await fala(7, async () => { await pausa(p, 500); await tenta(p.getByText('Como renovar')); await pausa(p, 1000); await tenta(p.getByText('Solicite um novo A1')); await pausa(p, 800); await tenta(p.getByText(/Atualize no Arato/)); });
  await fala(8, async () => { await p.mouse.move(700, 300); await clicar(p, FIS(), 300); await pausa(p, 500); await clicar(p, dlg('Controle'), 300); await pausa(p, 500); await clicar(p, dlg('Certidões (CND)'), 300); await pausa(p, 800); await fecha(); });
  await fala(9, async () => { await pausa(p, 800); await tenta(p.getByText('Titular', { exact: true }).last()); await pausa(p, 1500); await tenta(p.getByText(/Nenhuma certidão cadastrada/)); await pausa(p, 1500); await tenta(p.getByText(/Produtores sem CND Federal/)); await pausa(p, 1000); await clicar(p, V(p.getByRole('button', { name: '+ Agropecuária Boa Esperança' })), 600); });
  await fala(10, async () => { await pausa(p, 600); await tenta(m().getByText('Anexar o PDF da certidão')); });
  await fala(11, async () => {
    await tenta(m().getByText(/Agropecuária Boa Esperança — 98/).first()); await pausa(p, 600);
    await tenta(V(m().locator('select'))); await pausa(p, 500);
    await digita(L('Órgão emissor'), 'Receita Federal / PGFN', 300, 50);
    await digita(L('Número da certidão'), 'EX0001.2026.1234', 300, 60);
    await digita(L('Código de autenticação'), 'A1B2.C3D4.E5F6.7A8B', 300, 50);
  });
  await fala(12, async () => {
    await digita(V(m().getByPlaceholder('dd/mm/aaaa')), '01122026', 300, 80);
    await digita(m().getByPlaceholder('dd/mm/aaaa').filter({ visible: true }).nth(1), '30052027', 300, 80);
    await tenta(m().getByText(/Positiva com efeito de negativa/)); await shot('cnd');
    const sv = V(m().getByRole('button', { name: 'Salvar', exact: true }));
    if (SALVAR) { await clicar(p, sv, 500); await conf(); } else await moverPara(p, sv);
  });
  if (!SALVAR) { await b.close(); console.log(JSON.stringify({ avisos })); return; }
  await fala(13, async () => { await m().waitFor({ state: 'hidden', timeout: 8000 }).catch(() => avisos.push('modal não fechou')); await pausa(p, 600); await tenta(p.getByText('EX0001.2026.1234').first()); await pausa(p, 1500); await tenta(p.getByText(/Em dia/).last()); await shot('final'); });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula45-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos }));
})();
