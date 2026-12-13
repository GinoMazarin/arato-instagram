// Aula 48: preparação contábil e eSocial (só leitura). Fiscal → Obrigações → Preparação contábil: Empresa / PJ, exercício 2026 →
// Analisar (sem baixar); Configurar dados contábeis (tour, nada salvo); Fiscal → Obrigações → eSocial Rural: Trabalhadores, Eventos,
// Apuração Mensal. Não clica em Gerar Folha → CP nem em Gerar S-1200 (a folha de dez/2026 já foi lançada na Aula 39).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '5.77,1.54,1.88,2.01,8.62,9.14,10.42,4.81,7.97,5.90,8.49,8.80').split(',').map(Number);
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
  const shot = n => p.screenshot({ path: `${SAIDA}/aula48-${n}.png` });

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;





  const obr = async item => { await p.mouse.move(700, 300); await clicar(p, FIS(), 300); await pausa(p, 500); await clicar(p, dlg('Obrigações'), 300); await pausa(p, 500); await clicar(p, dlg(item), 300); await pausa(p, 900); await fecha(); };
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, FIS()); });
  await fala(2, async () => { await clicar(p, FIS(), 300); });
  await fala(3, async () => { await moverPara(p, dlg('Obrigações')); await clicar(p, dlg('Obrigações'), 300); });
  await fala(4, async () => { await clicar(p, dlg('Preparação contábil'), 300); await pausa(p, 900); await fecha(); });
  await fala(5, async () => { await pausa(p, 1200); await tenta(p.getByText(/Exportação auxiliar ao contador/)); await pausa(p, 2500); await tenta(p.getByText('PARÂMETROS DE GERAÇÃO')); });
  await fala(6, async () => { await clicar(p, V(p.getByRole('button', { name: 'Empresa / PJ' })), 600);
    await digita(V(p.locator('xpath=//*[normalize-space(text())="Exercício (Ano)"]/following::input[1]')), '2026', 300, 120);
    await tenta(p.getByRole('button', { name: /Atividade Rural/ })); await pausa(p, 900);
    await clicar(p, V(p.getByRole('button', { name: /Analisar/ })), 1500); });
  await fala(7, async () => { await pausa(p, 800); await tenta(p.getByText(/Pendências mantidas no arquivo/)); await pausa(p, 1500); await tenta(p.getByText(/Contas de débito\/crédito não configuradas/).first()); await pausa(p, 1500); await tenta(p.getByRole('button', { name: /Baixar auxiliar contábil/ })); await shot('analise'); });
  await fala(8, async () => { await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' })); await pausa(p, 500); await clicar(p, V(p.getByText(/Configurar dados contábeis/)), 1200); });
  await fala(9, async () => { await pausa(p, 600); await tenta(p.getByText('IDENTIFICAÇÃO DA ENTIDADE')); await pausa(p, 1500); await tenta(p.getByText('LIVRO CONTÁBIL')); await pausa(p, 1200); await tenta(p.getByText(/RESPONSÁVEL TÉCNICO/)); await shot('config'); });
  await fala(10, async () => { await obr('eSocial Rural'); });
  await fala(11, async () => { await pausa(p, 600); await tenta(p.getByText('João Exemplo da Silva').first()); await pausa(p, 1500); await tenta(p.getByText(/Editar em Cadastros/).first()); await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: 'Eventos' })), 1000); await tenta(p.getByText(/Nenhum evento gerado/)); });
  await fala(12, async () => { await clicar(p, V(p.getByRole('button', { name: 'Apuração Mensal' })), 1000); await tenta(p.getByText(/Competência:/)); await pausa(p, 1000); await tenta(p.getByText('FUNRURAL', { exact: true })); await pausa(p, 900); await tenta(p.getByText('SENAR', { exact: true })); await pausa(p, 900); await tenta(p.getByText('FGTS CLT', { exact: true })); await shot('final'); });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula48-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, eventos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, avisos, eventos }));
})();
