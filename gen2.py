# -*- coding: utf-8 -*-
# v2 portfolio — Reeves-inspired style, same content as v1
import html

# reuse v1 data logic (manifest, groups, ordered, total, nsec, LOGOS, clean_caption, SECTIONS)
exec(open('/downloads/site/gen.py').read().split("css = '''")[0])

def esc(s): return html.escape(s, quote=True)

# ---------- work sections ----------
work_html = []
for i, (key, items) in enumerate(ordered, 1):
    en, ar, _ = SECTIONS.get(key, (key, '', i))
    is3d = key.startswith('3دي')
    cards = []
    for m in items:
        tag = m['tag']
        cap = esc(clean_caption(m))
        badge = '<span class="cbadge">3D</span>' if is3d else ''
        cards.append(
            f'<figure class="card" data-full="assets/full/{tag}.jpg" data-cap="{cap} — {esc(en)}">'
            f'<img loading="lazy" src="assets/thumb/{tag}.jpg" alt="{cap}">'
            f'<figcaption>{badge}<span class="ccat">{esc(en)}</span><span class="cttl">{cap}</span></figcaption>'
            f'</figure>')
    work_html.append(
        f'<section class="proj" id="p{i:02d}">'
        f'<header class="phead"><span class="pnum">{i:02d}</span>'
        f'<h3 class="ptitle">{esc(en)}</h3>'
        f'<span class="par ar">{esc(ar)}</span>'
        f'<span class="pcount">{len(items)} works</span></header>'
        f'<div class="grid">{"".join(cards)}</div></section>')
work_html = '\n'.join(work_html)

logo_pills = ''.join(
    f'<span class="pill"><img src="assets/logos/{f}" alt="{esc(n)}"></span>' for f, n in LOGOS)
marquee = f'<div class="mq"><div class="mqtrack">{logo_pills}{logo_pills}</div></div>'

TOOLS = [('ps.png','Photoshop','rgba(49,168,255,.55)'),('ai.png','Illustrator','rgba(255,154,0,.55)'),
         ('id.png','InDesign','rgba(255,51,102,.55)'),('max.png','3ds Max','rgba(55,165,204,.55)'),
         ('vray.png','V-Ray','rgba(40,87,175,.7)'),('corona.png','Corona','rgba(230,80,42,.55)')]
tools_html = ''.join(
    f'<span class="tool" style="--tg:{g}"><img src="assets/tools/{f}" alt="{esc(n)}"><b>{esc(n)}</b></span>'
    for f, n, g in TOOLS)

SERVICES = [
    ('◆','3D Booth Visualization','Exhibition booths modeled and rendered in 3ds Max with V-Ray and Corona before a single panel is built.'),
    ('✦','Brand Identity','Logos, palettes and complete identity systems that stay consistent from card to billboard.'),
    ('▤','Print & Editorial','Yearbooks, flyers, brochures and banners — prepared press-ready, down to the last bleed.'),
    ('⚑','Exhibition & Event Kits','Booth graphics, feather flags, backdrops, badges and everything an event floor needs.'),
    ('▶','Social Media Design','Campaign visuals and post series built for feeds, from Ramadan greetings to back-to-school pushes.'),
    ('▣','Packaging & Mockups','Bags, boxes, mugs, keychains — product mockups that sell the idea before production.'),
]
services_html = ''.join(
    f'<div class="svc"><span class="svcic">{ic}</span><h4>{esc(t)}</h4><p>{esc(d)}</p></div>'
    for ic, t, d in SERVICES)

booths = sum(len(v) for k, v in ordered if k.startswith('3دي'))
STATS = [(f'{total}+','Design Works'),(str(booths),'3D Booth Renders'),('8','Brands & Clients'),(f'{nsec}','Client Projects')]
stats_html = ''.join(f'<div class="stat"><b>{v}</b><span>{esc(k)}</span></div>' for v, k in STATS)

html_doc = f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Abdelaziz Mohey — Graphic Designer</title>
<style>
@font-face{{font-family:Anton;src:url(fonts/anton-400-latin.woff2) format("woff2");font-weight:400}}
@font-face{{font-family:Oswald;src:url(fonts/oswald-500-latin.woff2) format("woff2");font-weight:500}}
@font-face{{font-family:Oswald;src:url(fonts/oswald-600-latin.woff2) format("woff2");font-weight:600}}
@font-face{{font-family:Inter;src:url(fonts/inter-400-latin.woff2) format("woff2");font-weight:400}}
@font-face{{font-family:Inter;src:url(fonts/inter-500-latin.woff2) format("woff2");font-weight:500}}
@font-face{{font-family:Cairo;src:url(fonts/cairo-600-arabic.woff2) format("woff2");font-weight:600}}
@font-face{{font-family:Cairo;src:url(fonts/cairo-700-arabic.woff2) format("woff2");font-weight:700}}
:root{{
  --bg:#06060c; --panel:#0b0b14; --line:#1c1c2a;
  --cyan:#22d3ee; --blue:#3b82f6; --purple:#a78bfa; --pink:#f472b6;
  --white:#f2f4f8; --slate:#9aa0ae;
  --grad:linear-gradient(100deg,var(--cyan),var(--blue) 45%,var(--purple));
}}
*{{margin:0;padding:0;box-sizing:border-box}}
html{{scroll-behavior:smooth}}
body{{background:var(--bg);color:var(--white);font-family:Inter,system-ui,sans-serif;overflow-x:hidden}}
body::before{{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;
  background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);
  background-size:72px 72px}}
body::after{{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;
  background:radial-gradient(600px 500px at 8% -5%,rgba(167,139,250,.14),transparent 70%),
             radial-gradient(700px 600px at 100% 105%,rgba(34,211,238,.10),transparent 70%)}}
main{{position:relative;z-index:1}}
::selection{{background:var(--cyan);color:#03151a}}
.ar{{font-family:Cairo,Tahoma,sans-serif}}
a{{color:inherit;text-decoration:none}}
img{{display:block}}
.wrap{{max-width:1180px;margin:0 auto;padding:0 28px}}

/* header */
.hdr{{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;justify-content:space-between;align-items:center;padding:20px 34px;
  background:linear-gradient(180deg,rgba(6,6,12,.9),rgba(6,6,12,0))}}
.mono{{font-family:Anton;font-size:26px;letter-spacing:.04em}}
.mono i{{font-style:normal;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}}
.avail{{display:flex;align-items:center;gap:9px;font:500 12px/1 Oswald;letter-spacing:.22em;text-transform:uppercase;
  border:1px solid var(--line);border-radius:99px;padding:11px 18px;background:rgba(11,11,20,.7);backdrop-filter:blur(6px)}}
.avail::before{{content:"";width:8px;height:8px;border-radius:50%;background:#34d399;box-shadow:0 0 10px #34d399}}

/* dot nav */
.dotnav{{position:fixed;right:26px;top:50%;transform:translateY(-50%);z-index:50;display:flex;flex-direction:column;gap:18px}}
.dotnav a{{display:flex;align-items:center;gap:10px;flex-direction:row-reverse}}
.dotnav span{{font:500 10px/1 Oswald;letter-spacing:.24em;text-transform:uppercase;color:var(--slate);opacity:0;transition:.25s;transform:translateX(6px)}}
.dotnav a.on span,.dotnav a:hover span{{opacity:1;transform:none;color:var(--cyan)}}
.dotnav b{{width:8px;height:8px;border-radius:50%;border:1px solid var(--slate);transition:.25s}}
.dotnav a.on b{{background:var(--cyan);border-color:var(--cyan);box-shadow:0 0 10px var(--cyan)}}

/* kicker + titles */
.kick{{display:flex;align-items:center;gap:14px;font:600 12px/1 Oswald;letter-spacing:.34em;color:var(--cyan);text-transform:uppercase}}
.kick::before,.kick::after{{content:"";width:34px;border-top:1px dashed rgba(34,211,238,.5)}}
.kick::after{{display:none}}
h2.big{{font-family:Anton;font-size:clamp(40px,5.4vw,72px);line-height:1.02;letter-spacing:.01em;text-transform:uppercase;margin:18px 0 0}}
h2.big em{{font-style:normal;color:var(--cyan)}}
h2.big .gr{{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}}

/* hero */
.hero{{min-height:100vh;display:flex;flex-direction:column;justify-content:center;position:relative;padding:120px 0 60px}}
.hero h1{{font-family:Anton;font-size:clamp(64px,11vw,150px);line-height:.98;text-transform:uppercase;margin:26px 0 22px}}
.hero h1 .gr{{display:block;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}}
.hero p.sub{{max-width:560px;color:var(--slate);font-size:17px;line-height:1.7}}
.hero p.sub b{{color:var(--white);font-weight:500}}
.cta{{display:flex;gap:16px;margin-top:38px;flex-wrap:wrap}}
.btn{{font:600 13px/1 Oswald;letter-spacing:.26em;text-transform:uppercase;padding:17px 30px;border-radius:99px;
  border:1px solid var(--line);color:var(--white);transition:.25s;display:inline-flex;align-items:center;gap:10px}}
.btn:hover{{border-color:var(--cyan);color:var(--cyan);box-shadow:0 0 24px rgba(34,211,238,.18)}}
.btn.solid{{border:none;background:var(--grad);color:#04121a}}
.btn.solid:hover{{filter:brightness(1.12);box-shadow:0 8px 30px rgba(59,130,246,.35);color:#04121a}}
.scrollcue{{position:absolute;bottom:26px;left:50%;transform:translateX(-50%);font:500 10px/1 Oswald;letter-spacing:.4em;color:var(--slate);text-transform:uppercase}}
.scrollcue::after{{content:"";display:block;width:1px;height:44px;margin:10px auto 0;background:linear-gradient(var(--cyan),transparent)}}

/* marquee */
.mq{{overflow:hidden;border-block:1px solid var(--line);background:rgba(11,11,20,.6);padding:22px 0}}
.mqtrack{{display:flex;gap:22px;width:max-content;animation:mq 30s linear infinite}}
@keyframes mq{{to{{transform:translateX(-50%)}}}}
.pill{{background:#fff;border-radius:12px;padding:12px 26px;display:flex;align-items:center}}
.pill img{{height:38px;width:auto;object-fit:contain}}

/* sections */
section.block{{padding:110px 0 30px}}
.shead{{margin-bottom:54px}}

/* project blocks */
.proj{{margin-bottom:84px}}
.phead{{display:flex;align-items:baseline;gap:18px;border-bottom:1px solid var(--line);padding-bottom:16px;margin-bottom:26px;flex-wrap:wrap}}
.pnum{{font-family:Anton;font-size:15px;color:var(--purple);letter-spacing:.1em}}
.ptitle{{font:600 24px/1.1 Oswald;letter-spacing:.06em;text-transform:uppercase}}
.par{{color:var(--slate);font-size:15px;font-weight:600}}
.pcount{{margin-left:auto;font:500 11px/1 Oswald;letter-spacing:.22em;color:var(--slate);text-transform:uppercase}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px}}
.card{{position:relative;border-radius:14px;overflow:hidden;border:1px solid var(--line);background:var(--panel);cursor:pointer}}
.card img{{width:100%;height:100%;object-fit:cover;aspect-ratio:4/3;transition:transform .5s}}
.card:hover img{{transform:scale(1.06)}}
.card figcaption{{position:absolute;inset:auto 0 0 0;padding:34px 16px 14px;display:flex;flex-direction:column;gap:3px;
  background:linear-gradient(transparent,rgba(4,4,10,.92));opacity:0;transition:.3s}}
.card:hover figcaption{{opacity:1}}
.ccat{{font:500 10px/1 Oswald;letter-spacing:.24em;color:var(--cyan);text-transform:uppercase}}
.cttl{{font-size:14px;color:var(--white)}}
.cbadge{{position:absolute;top:10px;right:10px;font:600 10px/1 Oswald;letter-spacing:.14em;color:#04121a;background:var(--cyan);
  border-radius:6px;padding:5px 8px}}

/* stats */
.stats{{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:20px;margin:20px 0 0}}
.stat{{border:1px solid var(--line);border-radius:16px;background:var(--panel);padding:30px 26px;text-align:center}}
.stat b{{font-family:Anton;font-size:46px;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}}
.stat span{{display:block;margin-top:8px;font:500 11px/1.4 Oswald;letter-spacing:.24em;color:var(--slate);text-transform:uppercase}}

/* about */
.about{{display:grid;grid-template-columns:1.05fr .95fr;gap:64px;align-items:center}}
.frame{{position:relative;border-radius:18px;overflow:visible}}
.frame .collage{{display:grid;grid-template-columns:1fr 1fr;gap:8px;border-radius:18px;overflow:hidden;border:1px solid var(--line);background:var(--panel)}}
.frame .collage img{{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}}
.frame::before,.frame::after{{content:"";position:absolute;width:44px;height:44px;border:2px solid var(--cyan)}}
.frame::before{{top:-14px;left:-14px;border-right:none;border-bottom:none;border-radius:14px 0 0 0}}
.frame::after{{bottom:-14px;right:-14px;border-left:none;border-top:none;border-radius:0 0 14px 0}}
.badge3{{position:absolute;bottom:-22px;left:-22px;background:var(--grad);color:#04121a;border-radius:14px;padding:16px 22px;
  font:600 13px/1.3 Oswald;letter-spacing:.14em;text-transform:uppercase;box-shadow:0 12px 34px rgba(59,130,246,.35)}}
.about p.bio{{color:var(--slate);line-height:1.8;margin-top:26px;font-size:16px}}
.about p.bio b{{color:var(--white);font-weight:500}}
.tools{{display:flex;gap:14px;flex-wrap:wrap;margin-top:30px}}
.tool{{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:12px;padding:10px 16px;background:var(--panel);
  animation:floaty 5s ease-in-out infinite}}
.tool:nth-child(2n){{animation-delay:-1.2s}}.tool:nth-child(3n){{animation-delay:-2.4s}}.tool:nth-child(5n){{animation-delay:-3.1s}}
@keyframes floaty{{0%,100%{{transform:translateY(0)}}50%{{transform:translateY(-7px)}}}}
.tool img{{width:26px;height:26px;object-fit:contain;border-radius:7px;animation:glowp 4s ease-in-out infinite}}
@keyframes glowp{{0%,100%{{box-shadow:0 0 5px var(--tg,transparent)}}50%{{box-shadow:0 0 18px var(--tg,transparent)}}}}
.tool:hover{{transform:translateY(-4px);animation-play-state:paused;border-color:rgba(34,211,238,.45)}}
.tool b{{font:500 12px/1 Oswald;letter-spacing:.16em;text-transform:uppercase;color:var(--slate)}}

/* services */
.svcs{{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px}}
.svc{{border:1px solid var(--line);border-radius:16px;background:var(--panel);padding:32px 28px;transition:.25s}}
.svc:hover{{border-color:rgba(34,211,238,.45);transform:translateY(-4px)}}
.svcic{{display:inline-flex;width:52px;height:52px;border-radius:14px;background:#12121e;border:1px solid var(--line);
  align-items:center;justify-content:center;font-size:22px;color:var(--cyan);margin-bottom:20px}}
.svc h4{{font:600 19px/1.2 Oswald;letter-spacing:.08em;text-transform:uppercase;margin-bottom:12px}}
.svc p{{color:var(--slate);font-size:14.5px;line-height:1.7}}

/* contact */
.contact{{text-align:center;padding-bottom:120px}}
.contact .kick{{justify-content:center}}
.contact .kick::after{{display:block}}
.giant{{display:inline-block;margin:34px 0 10px;font-family:Anton;font-size:clamp(26px,4.6vw,58px);
  background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent;letter-spacing:.01em}}
.giant:hover{{filter:brightness(1.15)}}
.cline{{color:var(--slate);font-size:15px;margin-bottom:34px}}
.foot{{border-top:1px solid var(--line);padding:28px 0;display:flex;justify-content:space-between;align-items:center;color:var(--slate);font-size:13px}}

/* lightbox */
.lb{{position:fixed;inset:0;z-index:100;background:rgba(3,3,8,.94);display:none;align-items:center;justify-content:center;flex-direction:column;gap:16px;padding:40px}}
.lb.open{{display:flex}}
.lb img{{max-width:min(1100px,92vw);max-height:82vh;border-radius:14px;border:1px solid var(--line)}}
.lb figcaption{{font:500 13px/1 Oswald;letter-spacing:.2em;color:var(--slate);text-transform:uppercase}}
.lbx{{position:absolute;top:24px;right:30px;font-size:30px;color:var(--slate);cursor:pointer;background:none;border:none}}
.lbx:hover{{color:var(--cyan)}}

@media(max-width:900px){{
  .about{{grid-template-columns:1fr}}
  .dotnav{{display:none}}
  .badge3{{left:10px;bottom:-18px}}
}}
</style></head>
<body>
<header class="hdr"><span class="mono">AM<i>.</i></span><span class="avail">Available for work</span></header>
<nav class="dotnav">
  <a href="#top" class="on"><b></b><span>Home</span></a>
  <a href="#work"><b></b><span>Work</span></a>
  <a href="#about"><b></b><span>About</span></a>
  <a href="#services"><b></b><span>Services</span></a>
  <a href="#contact"><b></b><span>Contact</span></a>
</nav>
<main id="top">

<section class="hero"><div class="wrap">
  <p class="kick">3D Booth Visualization — Cairo, Egypt</p>
  <h1>Abdelaziz<span class="gr">Mohey</span></h1>
  <p class="sub"><b>3D exhibition booths</b> modeled and rendered in 3ds Max (V-Ray, Corona) — backed by three years of print and branding design for schools, brands and full exhibition floors.</p>
  <div class="cta">
    <a class="btn solid" href="#work">View Work ↓</a>
    <a class="btn" href="#contact">Get in Touch →</a>
  </div>
</div><span class="scrollcue">Scroll</span></section>

{marquee}

<section class="block" id="work"><div class="wrap">
  <header class="shead"><p class="kick">Portfolio</p>
    <h2 class="big">The <em>Work</em></h2></header>
  {work_html}
</div></section>

<section class="block"><div class="wrap">
  <div class="stats">{stats_html}</div>
</div></section>

<section class="block" id="about"><div class="wrap">
  <div class="about">
    <div>
      <p class="kick">Who I Am</p>
      <h2 class="big">Creative eye, <em>precise 3D.</em></h2>
      <p class="bio">I'm Abdelaziz Mohey, a <b>graphic designer at 2art in Cairo</b>. My focus is <b>3D exhibition booth visualization</b> — every booth on this page is modeled and rendered by me in 3ds Max (V-Ray, Corona), from structure to final lighting. That work stands on three years of print and branding design: school identities, event campaigns and exhibition kits, from concept to press-ready output. A background in information systems keeps the work structured; the print shop keeps it honest.</p>
      <div class="tools">{tools_html}</div>
      <div class="cta"><a class="btn" href="Abdelaziz_Mohey_CV.pdf" target="_blank">Download CV ↓</a></div>
    </div>
    <div class="frame">
      <div class="collage">
        <img src="assets/full/043.jpg" alt="Ceva exhibition booth — 3D render by Abdelaziz Mohey">
        <img src="assets/full/033.jpg" alt="IBEX International exhibition booth — 3D render">
        <img src="assets/full/037.jpg" alt="Rival Pharm exhibition booth — 3D render">
        <img src="assets/full/044.jpg" alt="Galaxy Pharma exhibition booth — 3D render">
      </div>
      <span class="badge3">3D Booth<br>Visualization</span>
    </div>
  </div>
</div></section>

<section class="block" id="services"><div class="wrap">
  <header class="shead"><p class="kick">What I Do</p>
    <h2 class="big">Serv<em>ices</em></h2></header>
  <div class="svcs">{services_html}</div>
</div></section>

<section class="block contact" id="contact"><div class="wrap">
  <p class="kick">Let's Talk</p>
  <h2 class="big">Start a <span class="gr">Project</span></h2>
  <a class="giant" href="mailto:abdelazizmohey79@gmail.com">abdelazizmohey79@gmail.com</a>
  <p class="cline">Cairo, Egypt · +20 101 956 9373</p>
  <div class="cta" style="justify-content:center">
    <a class="btn solid" href="mailto:abdelazizmohey79@gmail.com">Email Me →</a>
    <a class="btn" href="https://wa.me/201019569373" target="_blank" rel="noopener">WhatsApp</a>
    <a class="btn" href="Abdelaziz_Mohey_CV.pdf" target="_blank">Download CV ↓</a>
  </div>
</div></section>

</main>
<footer class="foot"><div class="wrap" style="display:flex;justify-content:space-between;width:100%">
  <span class="mono" style="font-size:18px">AM<i>.</i></span>
  <span>© 2026 Abdelaziz Mohey — Cairo</span>
</div></footer>

<div class="lb" id="lb"><button class="lbx" id="lbx">✕</button><img id="lbimg" alt=""><figcaption id="lbcap"></figcaption></div>
<script>
const lb=document.getElementById('lb'),li=document.getElementById('lbimg'),lc=document.getElementById('lbcap');
document.querySelectorAll('.card').forEach(c=>c.addEventListener('click',()=>{{
  li.src=c.dataset.full;lc.textContent=c.dataset.cap;lb.classList.add('open');document.body.style.overflow='hidden';}}));
const close=()=>{{lb.classList.remove('open');document.body.style.overflow='';li.src='';}};
document.getElementById('lbx').onclick=close;lb.onclick=e=>{{if(e.target===lb)close();}};
addEventListener('keydown',e=>{{if(e.key==='Escape')close();}});
const dots=[...document.querySelectorAll('.dotnav a')];
const secs=dots.map(a=>document.querySelector(a.getAttribute('href')));
addEventListener('scroll',()=>{{
  let cur=0;secs.forEach((s,i)=>{{if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=i;}});
  dots.forEach((a,i)=>a.classList.toggle('on',i===cur));}},{{passive:true}});
</script>
</body></html>'''

open('/downloads/site-v2/index.html','w').write(html_doc)
print('written', len(html_doc), 'bytes;', total, 'cards in', nsec, 'sections')
