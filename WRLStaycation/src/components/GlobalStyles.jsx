import React from 'react';

export default function GlobalStyles() {
  return (
    <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    html,body{overflow-x:hidden;scroll-behavior:smooth;}
    body{font-family:'Jost',sans-serif;background:#faf8f5;color:#2c2419;}
    img{display:block;}
    button{cursor:pointer;font-family:'Jost',sans-serif;}
    a{text-decoration:none;}
    .serif{font-family:'Cormorant Garamond',serif;}
    .tag{font-size:11px;letter-spacing:2.5px;text-transform:uppercase;color:#b8956a;font-family:'Jost',sans-serif;}
    .divider{width:48px;height:1px;background:#b8956a;}
    .section-title{font-family:'Cormorant Garamond',serif;font-size:clamp(32px,5vw,56px);font-weight:300;line-height:1.1;}
    .btn-gold{background:#b8956a;color:#fff;border:1px solid #b8956a;font-size:11px;letter-spacing:3px;text-transform:uppercase;padding:14px 36px;transition:all .3s;}
    .btn-gold:hover{background:#9a7a55;border-color:#9a7a55;}
    .btn-outline-gold{background:transparent;color:#b8956a;border:1px solid #b8956a;font-size:11px;letter-spacing:3px;text-transform:uppercase;padding:14px 36px;transition:all .3s;}
    .btn-outline-gold:hover{background:#b8956a;color:#fff;}
    .btn-outline-white{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.65);font-size:11px;letter-spacing:3px;text-transform:uppercase;padding:14px 36px;transition:all .3s;}
<<<<<<< HEAD
    .btn-outline-white:hover{background:rgba(255,255,255,.12);}    
=======
    .btn-outline-white:hover{background:rgba(255,255,255,.12);}
>>>>>>> ccf38d8 (Update UI, assets, and restructure components)
    .photo-hover img{transition:transform .6s ease;}
    .photo-hover:hover img{transform:scale(1.06);}
    .card{background:#fff;border:1px solid #e8e0d5;}
    .form-field{border:none;border-bottom:1px solid #c8bfb0;background:transparent;padding:10px 0;color:#2c2419;outline:none;font-family:'Jost',sans-serif;font-size:13px;width:100%;transition:border-color .2s;}
    .form-field:focus{border-bottom-color:#b8956a;}
    .form-label{font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#9a8a7a;display:block;margin-bottom:4px;}
    @keyframes fadeUp{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}
    .fade-up{animation:fadeUp .8s ease forwards;}
    .d1{animation-delay:.1s;opacity:0;}
    .d2{animation-delay:.25s;opacity:0;}
    .d3{animation-delay:.4s;opacity:0;}
    @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
    .fade-in{animation:fadeIn .5s ease forwards;}
    .overlay-bg{position:fixed;inset:0;background:rgba(20,15,10,.7);z-index:999;display:flex;align-items:center;justify-content:center;padding:20px;overflow-y:auto;}
    .modal{background:#faf8f5;width:100%;max-width:580px;padding:40px;position:relative;max-height:90vh;overflow-y:auto;}
    .gallery-lb{position:fixed;inset:0;background:rgba(10,8,5,.96);z-index:1000;display:flex;align-items:center;justify-content:center;}
    .lb-nav{position:absolute;top:50%;transform:translateY(-50%);background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);color:#fff;width:50px;height:50px;font-size:22px;display:flex;align-items:center;justify-content:center;transition:background .2s;}
    .lb-nav:hover{background:rgba(255,255,255,.2);}
    @media(max-width:768px){
      .hide-mobile{display:none!important;}
      .show-mobile{display:flex!important;}
      .two-col{grid-template-columns:1fr!important;}
      .three-col{grid-template-columns:1fr 1fr!important;}
    }
    @media(min-width:769px){
      .show-mobile{display:none!important;}
    }
  `}</style>
  );
}
