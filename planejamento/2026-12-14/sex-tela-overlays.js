// Overlays do Reel de sexta 18/12 ("resolvido na tela"), a partir da Aula 53 (conta de teste, dados fictícios).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const fnt = f => `data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, 'marca/fontes', f)).toString('base64')}`;
const M = '#E3A72F';
const telas = [
  ['Quanto custou a sua safra? *Em 3 cliques.*', 'Resultados → Custos → Custos Totais'],
  ['E quanto custou *cada hectare?*', 'Realizado × previsto, por hectare ou por saca'],
];
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (let i = 0; i < telas.length; i++) {
    const [t, s] = telas[i];
    await p.setContent(`<style>@font-face{font-family:Anton;src:url(${fnt('anton.woff2')})}*{margin:0}body{width:1080px;height:1920px;background:transparent;font-family:Inter;color:#fff}</style>
<div style="position:absolute;top:170px;left:70px;right:70px;font-family:'Inter Display','Inter';font-weight:900;font-size:92px;line-height:1.05;letter-spacing:-3px">${t.replace(/\*(.+?)\*/g, `<span style="color:${M}">$1</span>`)}</div>
<div style="position:absolute;top:1480px;left:70px;right:70px;font-size:44px;font-weight:700;line-height:1.3;color:#DCE6F0">${s}</div>
<div style="position:absolute;top:1640px;left:70px;background:${M};color:#0B2D50;font-weight:800;font-size:30px;padding:10px 22px;border-radius:10px">EXEMPLO · dados fictícios</div>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(__dirname, `sex-tela-ov${i + 1}.png`), omitBackground: true });
  }
  await b.close();
})();
