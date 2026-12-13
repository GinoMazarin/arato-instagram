// Carrossel diário "Agro em 1 minuto" (pedido do Gino, 12/12/2026): capa + 1 slide por notícia + slide final.
// Uso: node scripts/render-compilado.js compilados/AAAA-MM-DD.json → compilados/AAAA-MM-DD/slide-N.jpg (1080x1350)
// JSON: { data: "13/12", dia: "Domingo", noticias: [{ selo, numero?, titulo (*grifo*), apoio, fonte, foto, pos?, credito }] }
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const W = 1080, H = 1350, N = '#0B2D50', M = '#E3A72F', G = '#1F7A4D';
const uri = f => `data:image/${f.endsWith('.png') ? 'png' : 'jpeg'};base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')}`;
const fnt = f => `data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, 'marca/fontes', f)).toString('base64')}`;
const LB = uri('marca/cores/branco/solido/logo_sem_fundo.png');
const fotoDe = f => 'fotos/' + (f.includes('/') ? f : 'unsplash/' + f) + '.jpg';
const grifo = t => t.replace(/\*(.+?)\*/g, `<span style="color:${M}">$1</span>`);
const base = `@font-face{font-family:Anton;src:url(${fnt('anton.woff2')})}@font-face{font-family:Mont;font-weight:800;src:url(${fnt('montserrat-800.woff2')})}
*{margin:0;padding:0;box-sizing:border-box}body{width:${W}px;height:${H}px;overflow:hidden;font-family:Inter;color:#fff;background:${N}}
.d{font-family:'Inter Display','Inter';font-weight:900;letter-spacing:-2.5px}.pag{position:absolute;top:64px;right:72px;font:700 26px Inter;background:rgba(255,255,255,.16);padding:10px 20px;border-radius:999px}`;

const capa = (j, n) => `<style>${base}</style>
<img src="${LB}" style="position:absolute;top:64px;left:72px;height:58px"><div class="pag">1/${n}</div>
<div style="position:absolute;top:200px;left:72px;right:72px">
<div style="font-family:Mont;font-weight:800;font-size:34px;color:${M};letter-spacing:2px;text-transform:uppercase">${j.dia}, ${j.data}</div>
<div style="font-family:Anton;font-size:170px;line-height:.95;text-transform:uppercase;margin-top:18px">Agro em<br><span style="color:${M}">1 minuto</span></div></div>
<div style="position:absolute;top:640px;left:72px;right:72px;display:flex;flex-direction:column;gap:22px">
${j.noticias.map((x, i) => `<div style="display:flex;gap:24px;align-items:flex-start;background:rgba(255,255,255,.08);border-radius:22px;padding:22px 26px">
<div style="font-family:Anton;font-size:52px;line-height:1;color:${M};min-width:40px">${i + 1}</div>
<div style="font-size:34px;font-weight:700;line-height:1.2">${x.selo}</div></div>`).join('')}</div>
<div style="position:absolute;bottom:64px;left:72px;font-size:30px;font-weight:700;color:#C7D6E6">Arraste para ler 👉</div>`;

const noticia = (x, i, n) => `<style>${base}
.f{position:absolute;top:0;left:0;right:0;height:620px;background:url(${uri(fotoDe(x.foto))}) ${x.pos || 'center'}/cover;filter:saturate(1.15)}
.g{position:absolute;top:0;left:0;right:0;height:620px;background:linear-gradient(180deg,rgba(11,45,80,.35) 0%,rgba(11,45,80,0) 35%,rgba(11,45,80,.2) 70%,${N} 100%)}</style>
<div class="f"></div><div class="g"></div>
<img src="${LB}" style="position:absolute;top:64px;left:72px;height:58px"><div class="pag">${i + 2}/${n}</div>
<div style="position:absolute;top:560px;left:72px;background:${G};font-family:Mont;font-weight:800;font-size:28px;letter-spacing:1px;text-transform:uppercase;padding:12px 24px;border-radius:12px">${i + 1}. ${x.selo}</div>
<div style="position:absolute;top:660px;left:72px;right:72px">
${x.numero ? `<div style="font-family:Anton;font-size:150px;line-height:1;color:${M}">${x.numero}</div>` : ''}
<div class="d" style="font-size:${x.numero ? 64 : 76}px;line-height:1.05;margin-top:${x.numero ? 10 : 0}px">${grifo(x.titulo)}</div>
<div style="font-size:34px;line-height:1.35;font-weight:500;color:#DCE6F0;margin-top:26px">${x.apoio}</div></div>
<div style="position:absolute;bottom:56px;left:72px;right:72px;font-size:22px;font-weight:600;color:#9FB3C8">${x.fonte}${x.credito ? ' · Foto: ' + x.credito : ''}</div>`;

const final = (j, n) => `<style>${base}</style>
<img src="${LB}" style="position:absolute;top:64px;left:72px;height:58px"><div class="pag">${n}/${n}</div>
<div style="position:absolute;top:330px;left:72px;right:72px">
<div class="d" style="font-size:96px;line-height:1.02">Notícia todo dia.<br><span style="color:${M}">Decisão com o seu número.</span></div>
<div style="font-size:38px;line-height:1.35;font-weight:500;color:#DCE6F0;margin-top:40px">O Arato junta custo, venda e caixa da sua fazenda num lugar só, para você saber o que cada notícia muda no seu bolso.</div></div>
<div style="position:absolute;left:72px;right:72px;bottom:120px;background:${M};border-radius:24px;padding:34px 42px;color:${N}">
<div style="font-size:42px;font-weight:900">Siga para o resumo de amanhã</div>
<div style="font-size:30px;font-weight:700;margin-top:8px">@arato.agr · @ginomigotto</div></div>`;

(async () => {
  const arq = process.argv[2], j = JSON.parse(fs.readFileSync(arq, 'utf8'));
  require('./foto-unica').checar(j, arq);
  const out = arq.replace(/\.json$/, ''); fs.mkdirSync(out, { recursive: true });
  const n = j.noticias.length + 2, pags = [capa(j, n), ...j.noticias.map((x, i) => noticia(x, i, n)), final(j, n)];
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: H } });
  for (let i = 0; i < pags.length; i++) {
    await p.setContent(`<!doctype html><meta charset="utf-8"><body>${pags[i]}</body>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(out, `slide-${i + 1}.jpg`), type: 'jpeg', quality: 88 });
  }
  await b.close(); console.log(out);
})();
