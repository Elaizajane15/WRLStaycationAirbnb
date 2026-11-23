
export default function GlobalStyles() {
  return (
    <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap');

    :root{
      --gold:#424d33; --gold-dark:#2f3824; --gold-rgb:66,77,51; --gold-soft:rgba(66,77,51,.1);
      --tan:#8c7558; --tan-dark:#735f45; --tan-rgb:140,117,88;
      --ink:#24211c; --ink-deep:#2f3726; --muted:#5e584f; --subtle:#8d8579;
      --cream:#f6f1ea; --sand:#ece4d8; --line:#e2d8ca; --line-strong:#c9bca9; --card:#fdfaf6;
      --radius:18px; --radius-sm:12px; --shadow-soft:0 10px 30px rgba(60,48,32,.07);
      --ease:cubic-bezier(.22,1,.36,1); --ease-in-out:cubic-bezier(.65,0,.35,1);
    }
    .on-dark{--gold:#d4c3a3; --gold-dark:#e6d9c0; --gold-rgb:212,195,163;}
    .on-dark .btn-gold{color:var(--ink);}
    .on-dark .btn-gold:hover{color:var(--ink);}

    *{box-sizing:border-box;margin:0;padding:0;}
    html,body{overflow-x:hidden;scroll-behavior:smooth;}
    body{font-family:'Jost',sans-serif;background:var(--cream);color:var(--ink);-webkit-font-smoothing:antialiased;}
    img{display:block;}
    button{cursor:pointer;font-family:'Jost',sans-serif;}
    a{text-decoration:none;color:inherit;}
    ::selection{background:var(--gold);color:#fff;}
    :focus-visible{outline:2px solid var(--gold);outline-offset:3px;}

    .serif{font-family:'Cormorant Garamond',serif;}
    .tag{font-size:11px;letter-spacing:2.5px;text-transform:uppercase;color:var(--gold);font-family:'Jost',sans-serif;}
    .divider{width:48px;height:1px;background:var(--gold);}
    .section-title{font-family:'Cormorant Garamond',serif;font-size:clamp(34px,5vw,60px);font-weight:400;line-height:1.08;letter-spacing:-.5px;color:var(--ink);}
    .section-title em{color:var(--gold);font-style:italic;}
    .card{background:var(--card);border:1px solid var(--line);}

    /* ---------- Buttons ---------- */
    .btn-gold,.btn-outline-gold,.btn-outline-white,.btn-ghost-light{
      position:relative;overflow:hidden;isolation:isolate;display:inline-flex;align-items:center;justify-content:center;gap:10px;
      font-size:13px;letter-spacing:.3px;font-weight:500;padding:14px 30px;border-radius:999px;
      transition:color .45s var(--ease),border-color .45s var(--ease),transform .45s var(--ease),box-shadow .45s var(--ease);
    }
    .btn-gold{background:var(--gold);color:#fff;border:1px solid var(--gold);}
    .btn-gold::before,.btn-outline-gold::before,.btn-outline-white::before,.btn-ghost-light::before{
      content:"";position:absolute;inset:0;z-index:-1;transform:scaleX(0);transform-origin:right;transition:transform .55s var(--ease);
    }
    .btn-gold::before{background:var(--gold-dark);}
    .btn-gold::after{
      content:"";position:absolute;top:0;left:-75%;width:50%;height:100%;z-index:-1;
      background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-20deg);
    }
    .btn-gold:hover::after{animation:shine .9s var(--ease);}
    .btn-gold:hover::before,.btn-outline-gold:hover::before,.btn-outline-white:hover::before,.btn-ghost-light:hover::before{transform:scaleX(1);transform-origin:left;}
    .btn-gold:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(var(--gold-rgb),.35);}
    .btn-outline-gold{background:transparent;color:var(--gold);border:1px solid var(--gold);}
    .btn-outline-gold::before{background:var(--gold);}
    .btn-outline-gold:hover{color:#fff;transform:translateY(-2px);}
    .btn-outline-white{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.65);}
    .btn-outline-white::before{background:#fff;}
    .btn-outline-white:hover{color:var(--ink);border-color:#fff;transform:translateY(-2px);}
    .btn-gold svg,.btn-outline-gold svg,.btn-outline-white svg{transition:transform .45s var(--ease);}
    .btn-gold:hover svg,.btn-outline-gold:hover svg,.btn-outline-white:hover svg{transform:translateX(4px);}
    @keyframes shine{to{left:130%;}}
    .btn-tan{background:var(--tan);border-color:var(--tan);}
    .btn-tan::before{background:var(--tan-dark);}
    .btn-tan:hover{box-shadow:0 10px 28px rgba(var(--tan-rgb),.35);}
    .on-dark .btn-tan,.on-dark .btn-tan:hover{color:#fff;}
    /* Two-line booking button: icon + title + small caption */
    .btn-duo{flex-direction:column;gap:2px;padding:12px 28px;min-width:230px;}
    .btn-duo .duo-title{display:flex;align-items:center;gap:9px;font-size:14px;}
    .btn-duo .duo-sub{font-size:10.5px;font-weight:400;opacity:.8;letter-spacing:.2px;}
    .btn-duo:hover svg{transform:none!important;}
    .btn-ghost-light{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.55);}
    .btn-ghost-light::before{background:rgba(255,255,255,.12);}
    .btn-ghost-light:hover{transform:translateY(-2px);border-color:#fff;}

    .link-line{position:relative;}
    .link-line::after{content:"";position:absolute;left:0;right:0;bottom:-3px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform .45s var(--ease);}
    .link-line:hover::after,.link-line.active::after{transform:scaleX(1);transform-origin:left;}

    /* ---------- Scroll reveal ---------- */
    .reveal{opacity:0;transition:opacity .9s var(--ease) var(--d,0ms),transform 1s var(--ease) var(--d,0ms),filter .9s var(--ease) var(--d,0ms);will-change:opacity,transform;}
    .reveal-up{transform:translateY(40px);}
    .reveal-left{transform:translateX(-48px);}
    .reveal-right{transform:translateX(48px);}
    .reveal-zoom{transform:scale(.92);filter:blur(4px);}
    .reveal-fade{transform:none;}
    .reveal.in{opacity:1;transform:none;filter:none;}

    .reveal .divider,.divider.grow{transform:scaleX(0);transition:transform 1.1s var(--ease) calc(var(--d,0ms) + 200ms);}
    .reveal.in .divider{transform:scaleX(1);}
    .reveal .divider{transform-origin:left;}
    .reveal.center .divider{transform-origin:center;}

    /* Image curtain reveal */
    .img-reveal{position:relative;overflow:hidden;}
    .img-reveal::after{content:"";position:absolute;inset:0;background:var(--sand);transform-origin:right;transition:transform 1.2s var(--ease-in-out) var(--d,0ms);z-index:2;}
    .img-reveal img{transform:scale(1.25);transition:transform 1.6s var(--ease) var(--d,0ms);}
    .img-reveal.in::after{transform:scaleX(0);}
    .img-reveal.in img{transform:scale(1);}

    /* ---------- Photo tiles ---------- */
    .photo-tile{position:relative;overflow:hidden;cursor:pointer;}
    .photo-tile img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--ease),filter .6s var(--ease);}
    .photo-tile::before{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(20,15,10,.6),rgba(20,15,10,0) 60%);opacity:0;transition:opacity .5s var(--ease);z-index:1;}
    .photo-tile .tile-icon{position:absolute;left:50%;top:50%;z-index:2;width:52px;height:52px;border:1px solid rgba(255,255,255,.75);border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;transform:translate(-50%,-50%) scale(.6);opacity:0;transition:all .5s var(--ease);backdrop-filter:blur(4px);}
    .photo-tile:hover img{transform:scale(1.08);}
    .photo-tile:hover::before{opacity:1;}
    .photo-tile:hover .tile-icon{opacity:1;transform:translate(-50%,-50%) scale(1);}

    /* ---------- Feature / amenity cards ---------- */
    .feature-card{position:relative;background:var(--card);border:1px solid var(--line);transition:transform .5s var(--ease),box-shadow .5s var(--ease),border-color .5s var(--ease);height:100%;}
    .feature-card::after{content:"";position:absolute;left:0;bottom:0;height:2px;width:100%;background:var(--gold);transform:scaleX(0);transform-origin:left;transition:transform .6s var(--ease);}
    .feature-card:hover{transform:translateY(-6px);box-shadow:0 18px 40px rgba(44,36,25,.09);border-color:transparent;}
    .feature-card:hover::after{transform:scaleX(1);}
    .icon-ring{width:52px;height:52px;border-radius:50%;border:1px solid var(--gold);color:var(--gold);display:flex;align-items:center;justify-content:center;position:relative;transition:color .5s var(--ease);overflow:hidden;isolation:isolate;flex-shrink:0;}
    .icon-ring::before{content:"";position:absolute;inset:0;border-radius:50%;background:var(--gold);transform:scale(0);transition:transform .5s var(--ease);z-index:-1;}
    .feature-card:hover .icon-ring,.chip:hover .icon-ring{color:#fff;}
    .feature-card:hover .icon-ring::before,.chip:hover .icon-ring::before{transform:scale(1);}
    .feature-card:hover .icon-ring svg{animation:iconPop .6s var(--ease);}
    @keyframes iconPop{0%{transform:scale(1);}40%{transform:scale(.8) rotate(-8deg);}100%{transform:scale(1) rotate(0);}}

    .chip{background:var(--card);border:1px solid var(--line);transition:transform .45s var(--ease),box-shadow .45s var(--ease);}
    .chip:hover{transform:translateY(-4px);box-shadow:0 12px 30px rgba(44,36,25,.08);}
    .chip .icon-ring{width:40px;height:40px;}

    /* ---------- Reviews ---------- */
    .review-card{position:relative;background:var(--card);border:1px solid var(--line);transition:transform .5s var(--ease),box-shadow .5s var(--ease);height:100%;overflow:hidden;}
    .review-card:hover{transform:translateY(-6px);box-shadow:0 20px 44px rgba(44,36,25,.09);}
    .review-card .quote-mark{position:absolute;top:18px;right:20px;color:var(--gold);opacity:.14;transition:transform .7s var(--ease),opacity .5s;}
    .review-card:hover .quote-mark{transform:rotate(-10deg) scale(1.15);opacity:.28;}
    .avatar{width:42px;height:42px;border-radius:50%;background:var(--sand);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:500;color:var(--gold);border:1px solid var(--line);flex-shrink:0;transition:background .4s,color .4s;}
    .review-card:hover .avatar{background:var(--gold);color:#fff;}
    .stars{display:inline-flex;gap:3px;color:var(--gold);}
    .reveal .stars svg{opacity:0;transform:scale(.3) rotate(-40deg);transition:all .5s var(--ease) calc(var(--d,0ms) + 300ms + var(--i) * 90ms);}
    .reveal.in .stars svg{opacity:1;transform:none;}

    .bar{height:3px;background:var(--line);overflow:hidden;}
    .bar>span{display:block;height:100%;background:var(--gold);transform:scaleX(0);transform-origin:left;transition:transform 1.6s var(--ease) var(--d,0ms);}
    .reveal.in .bar>span{transform:scaleX(var(--w));}

    /* ---------- Hero ---------- */
    .hero-video{animation:heroZoom 18s ease-out forwards;}
    @keyframes heroZoom{from{transform:scale(1.15);}to{transform:scale(1);}}
    .hero-media{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 1.4s var(--ease);filter:contrast(1.06) saturate(1.08);backface-visibility:hidden;}
    .hero-media.ready{opacity:1;}
    .hero-grain{position:absolute;inset:0;pointer-events:none;opacity:.12;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");}
    /* ---------- Split hero (home + page headers) ---------- */
    .wordmark{font-family:"Jost",sans-serif;font-size:15px;letter-spacing:4px;text-transform:uppercase;font-weight:400;}
    .hero-split{position:relative;height:100vh;min-height:640px;max-height:980px;overflow:hidden;background:var(--cream);}
    .hero-split-media{position:absolute;top:0;right:0;bottom:0;width:72%;overflow:hidden;}
    .hero-split-media::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(180deg,rgba(241,235,227,.6) 0%,rgba(241,235,227,0) 20%);}
    .hero-split-media .parallax-layer>img,.hero-split-media .parallax-layer>video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
    .hero-split-fade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,var(--cream) 0%,var(--cream) 28%,rgba(241,235,227,.88) 38%,rgba(241,235,227,.35) 55%,rgba(241,235,227,0) 72%);}
    .hero-split-content{position:relative;z-index:2;height:100%;display:flex;flex-direction:column;justify-content:center;padding:90px 6% 0;max-width:820px;}
    .hero-title{font-size:clamp(46px,7vw,104px);font-weight:400;line-height:1.02;letter-spacing:-1.5px;color:var(--ink);}
    .hero-title .hero-line>span{padding-bottom:.06em;}

    .booking-bar{display:flex;align-items:stretch;margin-top:56px;background:var(--card);box-shadow:0 18px 50px rgba(36,33,28,.12);max-width:700px;width:100%;}
    .bb-field{position:relative;flex:1;display:flex;flex-direction:column;justify-content:center;padding:12px 44px 12px 20px;border-right:1px solid var(--line);cursor:pointer;min-width:0;transition:background .3s;}
    .bb-field:hover{background:#fff;}
    .bb-label{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--subtle);}
    .bb-field input,.bb-field select{border:none;background:transparent;font-family:"Jost",sans-serif;font-size:14px;color:var(--ink);padding:4px 0 0;outline:none;width:100%;cursor:pointer;-webkit-appearance:none;appearance:none;min-height:24px;}
    .bb-field input::-webkit-calendar-picker-indicator{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;}
    .bb-icon{position:absolute;right:16px;top:50%;transform:translateY(-50%);color:var(--ink);pointer-events:none;}
    .bb-submit{border-radius:0;padding:0 34px!important;white-space:nowrap;}

    .unit-split{display:grid;grid-template-columns:1.15fr 1fr;min-height:560px;background:var(--sand);}
    .unit-split-img{min-height:460px;}
    .unit-split-img img{width:100%;height:100%;object-fit:cover;position:absolute;inset:0;}
    .unit-split-panel{display:flex;align-items:center;padding:80px 8%;}

    @media(max-width:900px){
      .hero-split{height:auto;min-height:0;max-height:none;display:flex;flex-direction:column;}
      .hero-split-media{position:relative;width:100%;height:56vh;min-height:340px;order:1;}
      .hero-split-fade{background:linear-gradient(180deg,rgba(241,235,227,0) 30%,rgba(241,235,227,0) 45%,var(--cream) 56vh);}
      .hero-split-content{order:2;height:auto;padding:0 6% 56px;margin-top:-90px;}
      .page-split{height:auto!important;}
      .page-split .hero-split-media{height:300px;min-height:0;}
      .page-split .hero-split-fade{background:linear-gradient(180deg,rgba(241,235,227,0) 40%,var(--cream) 300px);}
      .page-split .hero-split-content{padding-top:0!important;margin-top:-70px;}
      .booking-bar{flex-direction:column;margin-top:36px;}
      .bb-field{border-right:none;border-bottom:1px solid var(--line);padding:14px 44px 14px 18px;}
      .bb-submit{padding:18px!important;}
      .unit-split{grid-template-columns:1fr;}
      .unit-split-img{min-height:340px;}
      .unit-split-panel{padding:56px 6%;}
    }

    /* ---------- Scroll effects ---------- */
    .parallax-layer{position:absolute;left:0;right:0;top:-22%;bottom:-22%;translate:0 var(--py,0px);will-change:translate;}
    .parallax-layer>img,.parallax-layer>video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
    [data-scroll-fade]{translate:0 var(--fy,0px);scale:var(--fs,1);will-change:opacity,translate;}
    [data-skew] .marquee-item{transform:skewX(calc(var(--skew,0deg) * -3));}

    /* Headings wipe up from behind a mask */
    .reveal .section-title{clip-path:inset(0 0 100% 0);translate:0 30px;transition:clip-path 1.1s var(--ease) calc(var(--d,0ms) + 100ms),translate 1.1s var(--ease) calc(var(--d,0ms) + 100ms);}
    .reveal.in .section-title{clip-path:inset(-10% -5% -15% -5%);translate:0 0;}
    .reveal .tag{letter-spacing:6px;opacity:0;transition:letter-spacing 1.2s var(--ease) var(--d,0ms),opacity .9s var(--ease) var(--d,0ms);}
    .reveal.in .tag{letter-spacing:2.5px;opacity:1;}

    /* Photos settle from a slight zoom as they enter */
    .reveal .photo-tile img{scale:1.18;transition:scale 1.6s var(--ease) var(--d,0ms),transform 1.2s var(--ease),filter .6s var(--ease);}
    .reveal.in .photo-tile img{scale:1;}

    .hero-line{overflow:hidden;display:block;}
    .hero-line>span{display:inline-block;transform:translateY(110%);animation:lineUp 1.2s var(--ease) var(--d,0ms) forwards;}
    @keyframes lineUp{to{transform:translateY(0);}}
    .hero-fade{opacity:0;animation:fadeUp 1.1s var(--ease) var(--d,0ms) forwards;}
    @keyframes fadeUp{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}
    .grow-line{width:60px;height:1px;background:var(--gold);margin-top:22px;transform:scaleX(0);animation:growX 1.2s var(--ease) var(--d,0ms) forwards;}
    @keyframes growX{to{transform:scaleX(1);}}

    .scroll-cue{position:absolute;bottom:30px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:10px;color:rgba(255,255,255,.7);font-size:10px;letter-spacing:3px;text-transform:uppercase;opacity:0;animation:fadeIn 1s ease 1.6s forwards;z-index:2;}
    .scroll-cue .track{width:1px;height:48px;background:rgba(255,255,255,.25);position:relative;overflow:hidden;}
    .scroll-cue .track::after{content:"";position:absolute;left:0;top:0;width:100%;height:40%;background:#fff;animation:drip 2s var(--ease-in-out) infinite;}
    @keyframes drip{0%{transform:translateY(-100%);}100%{transform:translateY(260%);}}

    .round-btn{width:46px;height:46px;border-radius:50%;background:rgba(20,15,10,.4);border:1px solid rgba(255,255,255,.4);color:#fff;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);transition:background .4s var(--ease),transform .4s var(--ease);}
    .round-btn:hover{background:rgba(var(--gold-rgb),.85);transform:scale(1.08);}

    /* ---------- Marquee ---------- */
    .marquee{overflow:hidden;background:var(--ink-deep);color:rgba(255,255,255,.75);padding:18px 0;}
    .marquee-track{display:flex;width:max-content;animation:marquee 40s linear infinite;}
    .marquee:hover .marquee-track{animation-play-state:paused;}
    .marquee-item{display:flex;align-items:center;gap:28px;padding-right:28px;font-family:'Cormorant Garamond',serif;font-size:22px;font-style:italic;white-space:nowrap;}
    .marquee-item .dot{width:6px;height:6px;background:var(--gold);transform:rotate(45deg);}
    @keyframes marquee{to{transform:translateX(-50%);}}

    /* ---------- Page header ---------- */
    .page-header{position:relative;overflow:hidden;}
    .page-header .kenburns{animation:heroZoom 14s ease-out forwards;}
    .page-header-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,15,10,.35),rgba(20,15,10,.65));}
    .page-header-content{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;color:#fff;padding:0 24px;}
    .page-header-content .tag{margin-bottom:14px;}

    /* ---------- Page transition ---------- */
    .page-enter{animation:pageIn .8s var(--ease) both;}
    @keyframes pageIn{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:none;}}
    @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
    .fade-in{animation:fadeIn .5s ease forwards;}

    /* ---------- Navigation ---------- */
    .scroll-progress{position:fixed;top:0;left:0;height:2px;width:100%;background:var(--gold);transform-origin:left;transform:scaleX(0);z-index:300;}
    .nav-link{background:none;border:none;font-size:13.5px;font-weight:500;letter-spacing:.2px;padding:6px 0;transition:color .4s var(--ease);}
    .nav-link:hover{color:var(--gold)!important;}
    .burger{background:none;border:none;width:40px;height:40px;position:relative;z-index:210;}
    .burger span{position:absolute;left:8px;width:24px;height:1.5px;transition:transform .5s var(--ease),opacity .3s,background .3s;}
    .burger span:nth-child(1){top:13px;} .burger span:nth-child(2){top:19px;} .burger span:nth-child(3){top:25px;}
    .burger.open span:nth-child(1){transform:translateY(6px) rotate(45deg);}
    .burger.open span:nth-child(2){opacity:0;transform:scaleX(0);}
    .burger.open span:nth-child(3){transform:translateY(-6px) rotate(-45deg);}
    .mobile-menu{position:fixed;inset:0;background:var(--cream);z-index:199;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;clip-path:circle(0% at calc(100% - 44px) 35px);transition:clip-path .8s var(--ease-in-out);pointer-events:none;}
    .mobile-menu.open{clip-path:circle(150% at calc(100% - 44px) 35px);pointer-events:auto;}
    .mobile-menu .m-item{opacity:0;transform:translateY(24px);transition:opacity .5s var(--ease),transform .6s var(--ease);}
    .mobile-menu.open .m-item{opacity:1;transform:none;transition-delay:calc(250ms + var(--i) * 70ms);}

    .float-book{position:fixed;bottom:28px;right:28px;z-index:90;box-shadow:0 6px 24px rgba(var(--gold-rgb),.4);font-size:13px;padding:13px 24px;overflow:visible!important;animation:fadeUp .8s var(--ease) 1.2s both;}
    .float-book{transition:opacity .4s var(--ease),translate .5s var(--ease),transform .45s var(--ease),box-shadow .45s var(--ease);}
    .float-book.is-hidden{animation:none;opacity:0;translate:0 24px;pointer-events:none;}
    .float-book::before{border-radius:999px;}
    .float-book::after{display:none;}
    .float-book .pulse{position:absolute;inset:0;border:1px solid var(--gold);border-radius:999px;animation:pulse 2.4s var(--ease) infinite;pointer-events:none;}
    @keyframes pulse{0%{transform:scale(1);opacity:.8;}100%{transform:scale(1.35,1.6);opacity:0;}}

    /* ---------- Forms ---------- */
    .field-wrap{position:relative;}
    .form-field{border:none;border-bottom:1px solid var(--line-strong);background:transparent;padding:10px 0;color:var(--ink);outline:none;font-family:'Jost',sans-serif;font-size:13px;width:100%;transition:border-color .3s;}
    .field-wrap::after{content:"";position:absolute;left:0;bottom:0;width:100%;height:1px;background:var(--gold);transform:scaleX(0);transform-origin:left;transition:transform .5s var(--ease);}
    .field-wrap:focus-within::after{transform:scaleX(1);}
    .field-wrap:focus-within .form-label{color:var(--gold);}
    .form-label{font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:var(--subtle);display:block;margin-bottom:4px;transition:color .3s;}

    /* ---------- Modal & lightbox ---------- */
    .overlay-bg{position:fixed;inset:0;background:rgba(20,15,10,.7);backdrop-filter:blur(6px);z-index:999;display:flex;align-items:center;justify-content:center;padding:20px;overflow-y:auto;animation:fadeIn .4s ease both;}
    .modal{background:var(--cream);width:100%;max-width:580px;padding:40px;position:relative;max-height:90vh;overflow-y:auto;animation:modalIn .7s var(--ease) both;}
    @keyframes modalIn{from{opacity:0;transform:translateY(40px) scale(.96);}to{opacity:1;transform:none;}}
    .icon-btn{background:none;border:1px solid transparent;color:var(--subtle);width:40px;height:40px;display:flex;align-items:center;justify-content:center;border-radius:50%;transition:all .4s var(--ease);}
    .icon-btn:hover{color:var(--ink);border-color:var(--line);transform:rotate(90deg);}
    .success-check{width:76px;height:76px;border-radius:50%;border:1px solid var(--gold);color:var(--gold);display:flex;align-items:center;justify-content:center;margin:0 auto 22px;animation:popIn .8s var(--ease) both;}
    .success-check svg path{stroke-dasharray:30;stroke-dashoffset:30;animation:draw .7s var(--ease) .4s forwards;}
    @keyframes popIn{from{opacity:0;transform:scale(.5);}to{opacity:1;transform:none;}}
    @keyframes draw{to{stroke-dashoffset:0;}}

    .gallery-lb{position:fixed;inset:0;background:rgba(10,8,5,.96);z-index:1000;display:flex;align-items:center;justify-content:center;animation:fadeIn .4s ease both;}
    .lb-img{animation:lbIn .6s var(--ease) both;}
    @keyframes lbIn{from{opacity:0;transform:scale(.94);}to{opacity:1;transform:none;}}
    .lb-nav{position:absolute;top:50%;transform:translateY(-50%);background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.25);color:#fff;width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:background .4s var(--ease),border-color .4s;}
    .lb-nav:hover{background:var(--gold);border-color:var(--gold);}
    .lb-close{position:absolute;top:20px;right:20px;color:#fff;border-color:rgba(255,255,255,.3);}
    .lb-close:hover{color:#fff;border-color:#fff;}
    .lb-thumbs{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);display:flex;gap:8px;max-width:92vw;overflow-x:auto;padding:4px;}
    .lb-thumbs button{flex-shrink:0;width:58px;height:42px;border:1px solid transparent;padding:0;background:none;opacity:.45;transition:opacity .3s,border-color .3s,transform .3s var(--ease);}
    .lb-thumbs button:hover{opacity:.85;transform:translateY(-2px);}
    .lb-thumbs button.active{opacity:1;border-color:var(--gold);}
    .lb-thumbs img{width:100%;height:100%;object-fit:cover;}

    /* ---------- Guest favorite badge ---------- */
    .guest-fav{display:inline-flex;align-items:center;gap:10px;transition:transform .5s var(--ease);}
    .guest-fav:hover{transform:translateY(-2px) scale(1.03);}
    .guest-fav .laurel{transition:transform .6s var(--ease);}
    .guest-fav:hover .laurel{transform:rotate(-6deg);}
    .guest-fav:hover .laurel[style*="scaleX(-1)"]{transform:scaleX(-1) rotate(-6deg)!important;}
    .reveal .guest-fav .laurel{opacity:0;transition:opacity .8s var(--ease) calc(var(--d,0ms) + 250ms),transform .6s var(--ease);}
    .reveal.in .guest-fav .laurel{opacity:1;}
    .fav-banner{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:18px 36px;padding:26px 30px;border:1px solid var(--line);background:var(--card);max-width:760px;margin:0 auto 64px;}

    /* ---------- Footer ---------- */
    .footer-link{background:none;border:none;color:rgba(255,255,255,.55);font-size:11px;letter-spacing:2px;text-transform:uppercase;transition:color .3s;}
    .footer-link:hover{color:var(--gold);}

    /* ---------- Soft, rounded look ---------- */
    .feature-card,.review-card,.chip,.card,.fav-banner{border-radius:var(--radius);overflow:hidden;}
    .feature-card,.review-card{box-shadow:var(--shadow-soft);border-color:transparent;}
    .photo-tile,.img-reveal{border-radius:var(--radius-sm);}
    .img-reveal{isolation:isolate;}
    .modal{border-radius:22px;}
    .booking-bar{border-radius:var(--radius);overflow:hidden;}
    .lb-thumbs button{border-radius:6px;overflow:hidden;}
    .avatar{background:var(--sand);}

    /* Logo */
    .brand{display:flex;align-items:center;gap:12px;background:none;border:none;padding:0;color:var(--ink);text-align:left;}
    .brand-mark{color:var(--gold);flex-shrink:0;}
    .brand-name{font-family:'Cormorant Garamond',serif;font-size:25px;font-weight:500;line-height:1;letter-spacing:-.2px;}
    .brand-sub{display:block;font-family:'Jost',sans-serif;font-size:8.5px;letter-spacing:3px;text-transform:uppercase;color:var(--subtle);margin-top:5px;}

    /* Leafy decoration */
    .leaf-deco{position:absolute;pointer-events:none;color:var(--gold);opacity:.16;z-index:0;}

    /* Home hero card */
    .hero-card{position:relative;margin:96px 2.5% 0;border-radius:28px;overflow:hidden;height:min(84vh,760px);min-height:560px;background:var(--sand);}
    .hero-card .parallax-layer>img,.hero-card .parallax-layer>video{object-position:center 58%;}
    .hero-card-shade{position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(270deg,rgba(246,241,234,0) 25%,rgba(246,241,234,.72) 55%,rgba(246,241,234,.93) 78%);}
    .hero-card-content{position:absolute;z-index:2;top:0;bottom:0;left:4%;width:min(560px,52%);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;}
    .hero-eyebrow{font-size:12px;letter-spacing:5px;text-transform:uppercase;color:var(--ink);}
    .hero-name{font-family:'Cormorant Garamond',serif;font-weight:500;font-size:clamp(52px,6.4vw,92px);line-height:1;letter-spacing:-1px;color:var(--ink);margin:14px 0 18px;}
    .hero-kicker{font-size:13px;letter-spacing:4.5px;text-transform:uppercase;color:var(--ink);line-height:1.9;}
    .hero-blurb{font-size:14.5px;line-height:1.8;color:var(--muted);max-width:420px;margin:22px auto 30px;}
    .hero-ctas{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;}

    /* Feature strip under hero */
    .feature-strip{display:grid;grid-template-columns:repeat(4,1fr);max-width:1100px;margin:0 auto;padding:34px 0;}
    .feature-strip>div{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:4px 16px;border-right:1px solid var(--line);}
    .feature-strip>div:last-child{border-right:none;}
    .feature-strip svg{color:var(--gold);margin-bottom:6px;}
    .feature-strip strong{font-size:13.5px;font-weight:500;color:var(--ink);}
    .feature-strip span{font-size:12px;color:var(--subtle);}

    /* The space */
    .space-split{display:grid;grid-template-columns:1.1fr 1fr;gap:64px;align-items:center;max-width:1100px;margin:0 auto;}
    .space-split .img-reveal{height:440px;border-radius:24px;box-shadow:0 24px 50px rgba(60,48,32,.12);}
    .space-split .img-reveal img{width:100%;height:100%;object-fit:cover;}

    /* Section heading (centered, compact like the reference) */
    .sec-head{text-align:center;margin-bottom:36px;}
    .sec-head h2{font-family:'Cormorant Garamond',serif;font-weight:500;font-size:clamp(32px,4vw,46px);line-height:1.1;color:var(--ink);}
    .sec-head p{font-size:13.5px;color:var(--subtle);margin-top:10px;}

    /* Amenity tiles */
    .amenity-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:14px;max-width:1000px;margin:0 auto;}
    .amenity-tile{background:var(--card);border-radius:var(--radius);box-shadow:var(--shadow-soft);padding:24px 12px 20px;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;font-size:12.5px;color:var(--ink);height:100%;transition:transform .45s var(--ease),box-shadow .45s var(--ease);}
    .amenity-tile svg{color:var(--gold);transition:transform .45s var(--ease);}
    .amenity-tile:hover{transform:translateY(-5px);box-shadow:0 18px 40px rgba(60,48,32,.11);}
    .amenity-tile:hover svg{transform:scale(1.12);}

    /* Gallery grid */
    .gallery-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;max-width:1100px;margin:0 auto;}
    .gallery-grid .photo-tile{height:250px;}

    /* Review carousel */
    .carousel{display:flex;align-items:center;gap:18px;max-width:760px;margin:0 auto;}
    .carousel-arrow{flex-shrink:0;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);display:flex;align-items:center;justify-content:center;transition:background .35s var(--ease),color .35s,transform .35s var(--ease);}
    .carousel-arrow:hover{background:var(--gold);color:#fff;transform:scale(1.06);}
    .carousel-card{flex:1;background:var(--card);border-radius:var(--radius);box-shadow:var(--shadow-soft);padding:30px 34px;display:flex;gap:24px;align-items:center;min-height:180px;}
    .carousel-card .avatar{width:64px;height:64px;font-size:16px;}
    .carousel-card .stars{color:#c9a24a;}
    .carousel-body{animation:fadeUp .6s var(--ease) both;}
    .carousel-dots{display:flex;justify-content:center;gap:8px;margin-top:20px;}
    .carousel-dots button{width:8px;height:8px;border-radius:50%;border:none;padding:0;background:var(--line-strong);transition:background .3s,width .4s var(--ease);}
    .carousel-dots button.active{background:var(--gold);width:22px;border-radius:4px;}

    /* Ready to book band */
    .book-band{position:relative;overflow:hidden;background:var(--gold);color:#fff;border-radius:24px;max-width:1100px;margin:0 auto;padding:46px 6%;text-align:center;}
    .book-band h2{font-family:'Cormorant Garamond',serif;font-weight:500;font-size:clamp(30px,3.6vw,42px);display:flex;align-items:center;justify-content:center;gap:14px;}
    .book-band p{font-size:13.5px;color:rgba(255,255,255,.75);margin:8px 0 28px;}
    .book-band .leaf-deco{color:#fff;opacity:.08;}

    /* FAQ */
    .faq{max-width:820px;margin:0 auto;display:flex;flex-direction:column;gap:10px;}
    .faq-item{background:var(--card);border-radius:var(--radius-sm);box-shadow:0 4px 16px rgba(60,48,32,.05);overflow:hidden;}
    .faq-q{width:100%;display:flex;justify-content:space-between;align-items:center;gap:16px;background:none;border:none;text-align:left;padding:18px 22px;font-size:14.5px;font-weight:500;color:var(--ink);}
    .faq-q .plus{flex-shrink:0;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--gold);transition:transform .45s var(--ease),background .3s;}
    .faq-item.open .faq-q .plus{transform:rotate(45deg);background:var(--gold-soft);}
    .faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s var(--ease);}
    .faq-item.open .faq-a{grid-template-rows:1fr;}
    .faq-a>div{overflow:hidden;}
    .faq-a p{padding:0 22px 20px;font-size:13.5px;line-height:1.85;color:var(--muted);}

    /* Review ticker (scrolls left) */
    .ticker{position:relative;width:100vw;left:50%;margin-left:-50vw;overflow:hidden;padding:12px 0 26px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);}
    .ticker-track{display:flex;width:max-content;animation:tickerLeft var(--ticker-duration,70s) linear infinite;}
    .ticker:hover .ticker-track,.ticker:active .ticker-track,.ticker:focus-within .ticker-track{animation-play-state:paused;}
    @keyframes tickerLeft{from{transform:translateX(0);}to{transform:translateX(-50%);}}
    .ticker-card{flex-shrink:0;width:370px;margin:0 20px 0 0;background:var(--card);border-radius:var(--radius);box-shadow:var(--shadow-soft);padding:24px 26px;display:flex;flex-direction:column;gap:14px;transition:transform .4s var(--ease),box-shadow .4s var(--ease);}
    .ticker-card:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(60,48,32,.11);}
    .ticker-card blockquote{flex:1;font-size:14px;line-height:1.75;color:var(--muted);}
    .ticker-card figcaption{display:flex;align-items:center;gap:12px;}
    .ticker-card .avatar{width:40px;height:40px;font-size:12px;}
    .ticker-card strong{display:block;font-size:13.5px;font-weight:500;color:var(--ink);}
    .ticker-card small{display:block;font-size:12px;color:var(--subtle);}
    .ticker-card .stars{color:#c9a24a;}
    @media(max-width:600px){.ticker-card{width:290px;padding:20px;margin-right:14px;}}
    @media (prefers-reduced-motion: reduce){.ticker-track{animation:none!important;}.ticker{overflow-x:auto;}}

    /* Facebook recommendation badge */
    .rec-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;}
    .rec-badge{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:500;color:var(--gold);background:var(--gold-soft);padding:5px 11px;border-radius:999px;}
    .rec-badge svg{color:#c0504d;fill:#c0504d;}
    .rec-tag{font-size:11.5px;color:var(--muted);border:1px solid var(--line);padding:4px 10px;border-radius:999px;}
    .carousel-card .rec-row{justify-content:flex-start;}
    @media(max-width:900px){.carousel-card .rec-row{justify-content:center;}}

    /* Availability calendar */
    .avail{max-width:980px;margin:0 auto;background:var(--card);border-radius:24px;box-shadow:var(--shadow-soft);padding:30px 34px;}
    .avail-nav{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;}
    .avail-nav .carousel-arrow:disabled{opacity:.35;cursor:default;transform:none;background:var(--card);color:var(--ink);}
    .avail-legend{display:flex;gap:18px;flex-wrap:wrap;justify-content:center;font-size:12px;color:var(--muted);}
    .avail-legend span{display:flex;align-items:center;gap:7px;}
    .avail-legend i{width:14px;height:14px;border-radius:50%;display:inline-block;}
    .lg-free{border:1px solid var(--line-strong);}
    .lg-booked{background:repeating-linear-gradient(135deg,var(--line) 0 3px,var(--sand) 3px 6px);}
    .lg-picked{background:var(--gold);}
    .avail-months{display:grid;grid-template-columns:1fr 1fr;gap:48px;transition:opacity .3s;}
    .avail-months.is-loading{opacity:.45;}
    .cal-title{font-family:'Cormorant Garamond',serif;font-size:23px;font-weight:500;text-align:center;margin-bottom:14px;}
    .cal-grid{display:grid;grid-template-columns:repeat(7,1fr);row-gap:4px;}
    .cal-wd{font-size:11px;letter-spacing:1px;text-transform:uppercase;color:var(--subtle);text-align:center;padding-bottom:8px;}
    .cal-day{position:relative;aspect-ratio:1;max-height:46px;border:none;background:transparent;border-radius:50%;font-size:14px;color:var(--ink);font-family:'Jost',sans-serif;transition:background .2s,color .2s;}
    .cal-day:hover:not(:disabled):not(.start):not(.end){background:var(--sand);}
    .cal-day:disabled{cursor:default;}
    .cal-day.past{color:var(--line-strong);}
    .cal-day.blocked{color:var(--subtle);text-decoration:line-through;background:repeating-linear-gradient(135deg,var(--line) 0 3px,var(--sand) 3px 6px);border-radius:10px;transform:scale(.86);}
    .cal-day.blocked.past{opacity:.5;}
    .cal-day.today::after{content:"";position:absolute;left:50%;bottom:5px;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:var(--tan);}
    .cal-day.in-range{background:var(--gold-soft);border-radius:0;}
    .cal-day.start,.cal-day.end{background:var(--gold);color:#fff;border-radius:50%;text-decoration:none;transform:none;}
    .cal-day.end.blocked{background:var(--gold);}
    .avail-note{margin-top:14px;font-size:12.5px;color:#9a4b32;text-align:center;}
    .avail-summary{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;border-top:1px solid var(--line);margin-top:22px;padding-top:20px;}
    .avail-picked{font-size:14px;color:var(--muted);}
    .avail-picked strong{color:var(--ink);font-weight:500;}
    .avail-times{color:var(--subtle);font-size:12.5px;}
    .btn-gold:disabled{opacity:.45;cursor:not-allowed;transform:none;box-shadow:none;}
    .btn-gold:disabled::before,.btn-gold:disabled::after{display:none;}
    @media(max-width:760px){
      .avail{padding:22px 14px;border-radius:20px;}
      .avail-months{grid-template-columns:1fr;}
      .avail-months .cal-month:nth-child(2){display:none;}
      .avail-legend{gap:10px;font-size:11px;}
      .avail-summary{flex-direction:column;align-items:stretch;text-align:center;}
      .avail-summary>div:last-child{justify-content:center;}
    }

    /* Inner page header card */
    .page-card{position:relative;margin:96px 2.5% 0;border-radius:28px;overflow:hidden;background:var(--sand);}
    .page-card-shade{position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(30,26,20,.15),rgba(30,26,20,.55));}
    .page-card-content{position:relative;z-index:2;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff;padding:0 24px;}
    .page-card-content .tag{color:#fff;letter-spacing:4px;}
    .page-card .kenburns{animation:heroZoom 14s ease-out forwards;}
    @media(max-width:900px){.page-card{height:300px!important;}}

    @media(max-width:900px){
      .hero-card{margin:78px 12px 0;height:auto;min-height:0;display:flex;flex-direction:column;border-radius:24px;}
      .hero-card-media{position:relative!important;height:52vh;min-height:300px;overflow:hidden;}
      .hero-card-shade{background:linear-gradient(180deg,rgba(246,241,234,0) 30%,rgba(246,241,234,0) 40%,rgba(246,241,234,1) 52vh);}
      .hero-card-content{position:relative;left:auto;width:100%;padding:0 22px 36px;margin-top:-70px;}
      .hero-ctas{flex-direction:column;width:100%;max-width:340px;}
      .hero-name{font-size:clamp(40px,11vw,64px);}
      .hero-kicker{font-size:11.5px;letter-spacing:3.5px;}
      .btn-duo{width:100%;min-width:0;}
      .feature-strip{grid-template-columns:1fr 1fr;row-gap:26px;padding:28px 0;}
      .feature-strip>div:nth-child(2){border-right:none;}
      .space-split{grid-template-columns:1fr;gap:36px;}
      .space-split .img-reveal{height:300px;}
      .gallery-grid{grid-template-columns:1fr 1fr;gap:10px;}
      .gallery-grid .photo-tile{height:170px;}
      .carousel{gap:8px;}
      .carousel-arrow{width:36px;height:36px;}
      .carousel-card{flex-direction:column;text-align:center;padding:26px 20px;gap:14px;}
      .page-card{margin:78px 12px 0;}
      .book-band h2{flex-direction:column;gap:8px;}
      .book-band{padding:40px 22px;}
    }

    /* ---------- Responsive ---------- */
    @media(max-width:768px){
      .hide-mobile{display:none!important;}
      .show-mobile{display:flex!important;}
      .two-col{grid-template-columns:1fr!important;gap:40px!important;}
      .three-col{grid-template-columns:1fr 1fr!important;}
      .modal{padding:28px 22px;}
      .modal .grid-2{grid-template-columns:1fr!important;}
      .modal .grid-3{grid-template-columns:1fr 1fr!important;}
      .lb-nav{width:42px;height:42px;}
    }
    @media(min-width:769px){
      .show-mobile{display:none!important;}
    }

    /* ---------- Reduced motion ---------- */
    @media (prefers-reduced-motion: reduce){
      *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;transition-delay:0ms!important;scroll-behavior:auto!important;}
      .reveal,.hero-fade{opacity:1!important;transform:none!important;filter:none!important;}
      .reveal .section-title{clip-path:none!important;translate:none!important;}
      .reveal .tag{opacity:1!important;letter-spacing:2.5px!important;}
      .reveal .photo-tile img{scale:1!important;}
      .hero-line>span{transform:none!important;}
      .marquee-track{animation:none!important;}
    }
  `}</style>
  );
}
