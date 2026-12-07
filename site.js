// Tontoville Studio site: language switch, scroll reveal, latest videos.
// To show a new video: add it to the top of VIDEOS (yt = YouTube video id, long:1 = full-length video).
// Rule (KARARLAR §site): refresh this list and the art whenever brand visuals, channels or videos change.
var VIDEOS = {
  tonto: [
    {yt:"9V0YwfIOj9c", long:1, scene:"night", cast:["pom","mila","hoot"], en:"Lantern Night: Pom's Big Little Adventure", tr:"Fener Gecesi: Pom'un Küçük Büyük Macerası"},
    {yt:"7bep_XKULZU", scene:"park", cast:["hoot","pom"], en:"Professor Hoot Can't Find His Glasses 👓", tr:"Profesör Hoot Gözlüğünü Bulamıyor 👓"},
    {yt:"E6ifIB0ny7M", scene:"street", cast:["bolt","pom"], en:"Bolt Tries To Dance 🕺🤖", tr:"Bolt Dans Etmeyi Deniyor 🕺🤖"},
    {yt:"U6-Phg4rtkk", scene:"park", cast:["hoot","mila"], en:"Why Is The Sky Blue? 💙", tr:"Gökyüzü Neden Mavi? 💙"},
    {yt:"C1hfArsBH3g", scene:"street", cast:["pom","mila"], en:"Pom Has Only One Cookie 🍪", tr:"Pom'un Tek Bir Kurabiyesi Var 🍪"},
    {yt:"e34im2ynvpc", scene:"park", cast:["bolt","mila"], en:"Can A Robot Catch A Cold? 🤖🤧", tr:"Robotlar Nezle Olur mu? 🤖🤧"}
  ],
  loot: [
    {yt:"tsHuS5xVXhA", long:1, game:"GTA 6", color:"#ff5ca0", fmt:["BEGINNER'S GUIDE","BAŞLANGIÇ REHBERİ"], en:"GTA 6 Beginner's Guide: What the Game Never Properly Explains", tr:"GTA 6 Başlangıç Rehberi: Oyunun Doğru Düzgün Anlatmadıkları"},
    {yt:"xPqO7SCapSQ", game:"GTA 6", color:"#ff5ca0", fmt:["PRO GUIDE","PRO REHBER"], en:"5 Things To Do First In GTA 6 💰", tr:"GTA 6'da İlk Yapman Gereken 5 Şey 💰"},
    {yt:"rZIDVCG82AU", game:"Call of Duty", color:"#78c85a", fmt:["NEWS THIS WEEK","BU HAFTANIN HABERİ"], en:"MW4 Season 1 Reloaded Is Live: What's New 🔥", tr:"MW4 1. Sezon Reloaded Yayında: Neler Yeni? 🔥"},
    {yt:"vO-76DwlKzs", game:"Fortnite", color:"#5096ff", fmt:["NEWS THIS WEEK","BU HAFTANIN HABERİ"], en:"Fortnite Infinite: First Look At The New Map 🗺️", tr:"Fortnite Infinite: Yeni Haritaya İlk Bakış 🗺️"},
    {yt:"QXpvJNcDFVs", game:"EA SPORTS FC", color:"#3cdc96", fmt:["PRO GUIDE","PRO REHBER"], en:"5 FC 27 Tips Pros Use To Stop Conceding ⚽", tr:"FC 27'de Gol Yememek İçin 5 Pro Taktik ⚽"},
    {yt:"WoP3ZSpYhwU", game:"GTA 6", color:"#ff5ca0", fmt:["NEWS THIS WEEK","BU HAFTANIN HABERİ"], en:"GTA 6's Secret Soundtrack Drops Dec 11 🎧", tr:"GTA 6'nın Gizli Müzikleri 11 Aralık'ta Geliyor 🎧"}
  ]
};
var CHANNEL = {tonto:"https://www.youtube.com/@Tontoville", loot:"https://www.youtube.com/@lootlenstv"};

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function bi(en,tr){return '<span class="en">'+esc(en)+'</span><span class="tr">'+esc(tr)+'</span>'}

function renderVideos(tab){
  var html = VIDEOS[tab].map(function(v,i){
    var href = !v.yt ? CHANNEL[tab] : (v.long ? "https://www.youtube.com/watch?v="+v.yt : "https://www.youtube.com/shorts/"+v.yt);
    var badge = (i===0 ? '<span class="badge">'+bi("New","Yeni")+'</span>' : '') + (v.long ? '<span class="badge long">'+bi("Full video","Uzun video")+'</span>' : '');
    var thumb;
    if(tab==="tonto"){
      thumb = '<div class="thumb sc-'+v.scene+'">'+badge+v.cast.map(function(c){return '<img class="ch" src="img/'+c+'.webp" alt="" loading="lazy">'}).join("")+'<span class="play"></span></div>';
    } else {
      thumb = '<div class="thumb news" style="--g:'+v.color+'">'+badge+'<div class="game"><small>'+bi(v.fmt[0],v.fmt[1])+'</small>'+esc(v.game)+'</div><img class="gl" src="img/glint.webp" alt="" loading="lazy"><span class="play"></span></div>';
    }
    var kind = v.long ? ["Full episode","Tam bölüm"] : ["Short","Kısa video"];
    var meta = tab==="tonto" ? bi("Tontoville · "+kind[0],"Tontoville · "+kind[1]) : bi("LootLens · "+v.game+(v.long?" · Guide":""),"LootLens · "+v.game+(v.long?" · Rehber":""));
    return '<a class="vcard" href="'+href+'" target="_blank" rel="noopener">'+thumb+'<div class="vmeta"><h3>'+bi(v.en,v.tr)+'</h3><span>'+meta+'</span></div></a>';
  }).join("");
  document.getElementById("vgrid").innerHTML = html;
  document.getElementById("allvids").href = CHANNEL[tab];
}

function setLang(l){
  var h=document.documentElement;
  h.classList.toggle("tr", l==="tr"); h.lang=l;
  try{localStorage.setItem("lang",l)}catch(e){}
  document.querySelectorAll(".lang button").forEach(function(b){b.classList.toggle("on", b.dataset.lang===l)});
}

document.addEventListener("DOMContentLoaded",function(){
  setLang(document.documentElement.classList.contains("tr")?"tr":"en");
  document.querySelectorAll(".lang button").forEach(function(b){b.onclick=function(){setLang(b.dataset.lang)}});
  var grid=document.getElementById("vgrid");
  if(grid){
    renderVideos("tonto");
    document.querySelectorAll(".tabs button").forEach(function(b){b.onclick=function(){
      document.querySelectorAll(".tabs button").forEach(function(x){x.classList.toggle("on",x===b)});
      renderVideos(b.dataset.tab);
    }});
  }
  document.querySelectorAll("#navlinks a").forEach(function(a){a.onclick=function(){document.getElementById("navlinks").classList.remove("open")}});
  var els=document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
    els.forEach(function(el){io.observe(el)});
  } else els.forEach(function(el){el.classList.add("in")});
});
