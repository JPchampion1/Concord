<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#1e1f22">
<title>Concord</title>
<link rel="icon" type="image/png" href="assets/favicon.png?v=3">
<link rel="apple-touch-icon" href="assets/favicon.png?v=3">
<script src="https://cdn.jsdelivr.net/npm/@twemoji/api@17.0.2/dist/twemoji.min.js" crossorigin="anonymous"></script>
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bangers&family=Creepster&family=Fredoka:wght@600&family=UnifrakturMaguntia&family=Permanent+Marker&family=Lobster&family=Orbitron:wght@600&family=Pacifico&family=Press+Start+2P&display=swap">
</head>
<body>

<!-- TELA DE CARREGAMENTO (estilo aqui dentro pra aparecer antes do style.css) -->
<div id="splash" role="status">
  <style>
    #splash{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:#1e1f22;color:#f2f3f5;font:600 14px "gg sans","Noto Sans",sans-serif;transition:opacity .25s}
    #splash img{width:80px;height:80px;object-fit:contain;animation:entrar .7s cubic-bezier(.2,1.6,.4,1) both,pulsar 1.6s ease-in-out .9s infinite}
    #splash b{font-size:34px;color:#74cc20;animation:subir .5s ease-out .45s both}
    #splash div{animation:subir .5s ease-out .8s both;color:#949ba4}
    @keyframes entrar{from{transform:scale(0) rotate(-180deg);opacity:0}}
    @keyframes subir{from{transform:translateY(14px);opacity:0}}
    @keyframes pulsar{50%{transform:scale(1.08)}}
    #splash.sumir{opacity:0;pointer-events:none;transition:opacity .35s .3s}
    #splash.sumir img{animation:sairzoom .65s ease-in forwards}
    #splash.sumir div,#splash.sumir b{opacity:0}
    @keyframes sairzoom{35%{transform:scale(.8) rotate(-12deg)}100%{transform:scale(7) rotate(8deg);opacity:0}}
    @media(prefers-reduced-motion:reduce){#splash *{animation:none!important}}
  </style>
  <img src="assets/favicon.png?v=3" alt="">
  <b>Concord</b>
  <div>Carregando…</div>
</div>
<script>setTimeout(()=>document.getElementById('splash')?.remove(),10000)</script>

<!-- LOGIN / REGISTRO (sem QR code) -->
<div id="auth">
  <form class="card" id="authForm">
    <img class="logo" src="assets/logo.png" alt="Concord">
    <h1 id="aTitle">Bem-vindo de volta!</h1>
    <p class="sub" id="aSub">Estamos muito animados em ver você de novo!</p>
    <div id="nameWrap" class="hidden">
      <label for="aName">Nome de exibição</label>
      <input id="aName" maxlength="24" autocomplete="nickname">
      <label for="aUser">Nome de usuário (@)</label>
      <input id="aUser" maxlength="20" autocomplete="username" autocapitalize="none" placeholder="ex.: joao_silva">
    </div>
    <label for="aEmail">E-mail</label>
    <input id="aEmail" type="email" required autocomplete="email">
    <label for="aPass">Senha</label>
    <input id="aPass" type="password" required minlength="6" autocomplete="current-password">
    <div style="margin-top:8px"><button type="button" class="link" id="forgot">Esqueceu sua senha?</button></div>
    <button class="btn" id="aBtn">Entrar</button>
    <div class="err" id="aErr"></div>
    <div class="foot"><span id="aAsk">Precisa de uma conta?</span> <button type="button" class="link" id="aSwitch">Registre-se</button></div>
  </form>
</div>

<!-- APP -->
<div id="app" class="hidden">
  <nav id="servers" aria-label="Servidores"></nav>
  <aside id="side">
    <div id="sname"><span id="sTitle">Concord</span><button id="invite" class="hidden" title="Convidar pessoas">Convidar</button><button id="srvSet" class="hidden" title="Configurações do servidor" aria-label="Configurações do servidor" data-ic="settings"></button><button id="srvLeave" class="hidden" title="Sair do servidor" aria-label="Sair do servidor" data-ic="logout"></button></div>
    <div id="chans"></div>
  </aside>
    <div id="me">
      <div class="av" id="meAv"><span class="dot"></span></div>
      <div class="nm"><span id="meName"></span><small id="meSt" title="Mudar status">Online</small></div>
      <button id="setBtn" title="Configurações" aria-label="Configurações" data-ic="settings"></button>
      <button id="logout" title="Sair">Sair</button>
    </div>
  <main id="main">
    <div id="top"><button id="navBtn" aria-label="Abrir menu" data-ic="menu"></button><div id="chtitle"></div><button id="memBtn" aria-label="Membros" data-ic="users"></button></div>
    <div id="msgs"></div>
    <div id="replybar"><span>Respondendo a <b></b></span><small></small><button type="button" id="rpX" title="Cancelar resposta" data-ic="x"></button></div>
    <div id="attbar"><div class="ai"><img alt="Imagem a enviar"><button type="button" id="attX" title="Remover imagem" aria-label="Remover imagem" data-ic="x"></button></div></div>
    <form id="form"><div id="typingBar" aria-live="polite" hidden></div><button type="button" id="attach" title="Adicionar" data-ic="plus"></button><textarea id="msgIn" rows="1" maxlength="2000" autocomplete="off" disabled placeholder="Selecione um canal"></textarea>
      <button type="button" class="fb" id="gifBtn" title="GIF">GIF</button>
      <button type="button" class="fb" id="emoBtn" title="Emoji" data-ic="smile"></button>
      <button type="button" class="fb" id="stkBtn" title="Figurinhas" data-ic="sticker"></button>
      <button type="button" class="fb" id="micBtn" title="Gravar áudio" data-ic="mic"></button>
      <button type="submit" class="fb" id="sendBtn" title="Enviar" data-ic="send"></button>
      <div id="recpop" aria-hidden="true"><div id="recLive"></div><span id="recBig">0:00</span></div>
      <div id="recbar"><span class="rdot"></span><span id="recT">0:00</span><span class="grow"></span><button type="button" id="recX" title="Cancelar" data-ic="trash"></button><button type="button" id="recOk" title="Enviar áudio" data-ic="send"></button></div>
    </form>
    <div id="pick"></div>
    <div id="mpop"></div>
    <div id="plusMenu"></div>
  </main>
  <aside id="members"></aside>
</div>

<div id="settings" class="hidden"></div>
<div id="scrim"></div>
<div id="ov" class="hidden"></div>

<script>
console.log('%cEspere!','color:#f23f42;font-size:48px;font-weight:700');
console.log('%cNão cole nada aqui. Se alguém pediu para você copiar e colar algo neste console, é golpe.','font-size:18px;font-weight:700');
console.log('%cColar um código aqui pode dar a outra pessoa acesso à sua conta do Concord.','color:#f23f42;font-size:16px');
</script>
<script type="module" src="app.js"></script>
</body>
</html>
