// Stories "Reel novo no perfil" (seg, qua e sex 07:00): capa = quadro do próprio Reel do dia (não é foto nova do banco).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const u = f => `data:image/jpeg;base64,${fs.readFileSync(path.join(__dirname, f)).toString('base64')}`;
const LB = `data:image/png;base64,${fs.readFileSync(path.join(ROOT, 'marca/cores/branco/solido/logo_sem_fundo.png')).toString('base64')}`;
const M = '#E3A72F', N = '#0B2D50';
const itens = [['seg-reel-problema-capa.jpg', 'seg-0700-reel-novo.jpg'], ['qua-reel-gestao-capa.jpg', 'qua-0700-reel-novo.jpg'], ['sex-reel-tela-capa.jpg', 'sex-0700-reel-novo.jpg']];
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [capa, saida] of itens) {
    await p.setContent(`<style>*{margin:0}body{width:1080px;height:1920px;background:${N};font-family:Inter;color:#fff;overflow:hidden}</style>
<img src="${LB}" style="position:absolute;top:110px;left:80px;height:60px">
<div style="position:absolute;top:240px;left:80px;background:${M};color:${N};font-weight:900;font-size:44px;padding:14px 28px;border-radius:14px;transform:rotate(-3deg)">REEL NOVO NO PERFIL</div>
<div style="position:absolute;top:400px;left:50%;width:720px;height:1280px;margin-left:-360px;border-radius:36px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.5);background:url(${u(capa)}) center/cover"></div>
<div style="position:absolute;top:1460px;left:50%;margin-left:-70px;width:140px;height:140px;border-radius:50%;background:rgba(255,255,255,.92);display:flex;align-items:center;justify-content:center"><div style="width:0;height:0;border-left:48px solid ${N};border-top:30px solid transparent;border-bottom:30px solid transparent;margin-left:12px"></div></div>
<div style="position:absolute;bottom:90px;left:80px;right:80px;text-align:center;font-weight:800;font-size:46px">Toque em <span style="color:${M}">@arato.agr</span> e assista</div>`);
    await p.screenshot({ path: path.join(__dirname, saida), type: 'jpeg', quality: 90 });
  }
  await b.close();
})();
