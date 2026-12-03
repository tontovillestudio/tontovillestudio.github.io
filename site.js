// Tontoville Studio site: language switch, scroll reveal, latest videos.
// To show a new video: add it to the top of VIDEOS (yt = YouTube video id, optional).
var VIDEOS = {
  tonto: [
    {yt:"JvDxV8myZCc", scene:"night", cast:["pom","mila","bolt"], en:"Pom Thinks The Moon Is Broken 🌙", tr:"Pom Ay'ın Kırıldığını Sanıyor 🌙"},
    {scene:"park", cast:["bolt","mila"], en:"Can A Robot Catch A Cold? 🤖🤧", tr:"Robotlar Nezle Olur mu? 🤖🤧"},
    {scene:"street", cast:["pom","mila"], en:"Pom Has Only One Cookie 🍪", tr:"Pom'un Tek Bir Kurabiyesi Var 🍪"},
    {scene:"park", cast:["hoot","mila"], en:"Why Is The Sky Blue? 💙", tr:"Gökyüzü Neden Mavi? 💙"},
    {scene:"street", cast:["bolt","pom"], en:"Bolt Tries To Dance 🕺🤖", tr:"Bolt Dans Etmeyi Deniyor 🕺🤖"},
    {scene:"park", cast:["hoot","pom"], en:"Professor Hoot Can't Find His Glasses 👓", tr:"Profesör Hoot Gözlüğünü Bulamıyor 👓"}
  ],
  loot: [
    {game:"GTA 6", color:"#ff5ca0", fmt:["NEWS THIS WEEK","BU HAFTANIN HABERİ"], en:"GTA 6's Secret Soundtrack Drops Dec 11 🎧", tr:"GTA 6'nın Gizli Müzikleri 11 Aralık'ta Geliyor 🎧"},
    {game:"Fortnite", color:"#5096ff", fmt:["NEWS THIS WEEK","BU HAFTANIN HABERİ"], en:"Fortnite Chapter 7 Ends This Saturday ⏰", tr:"Fortnite Bölüm 7 Bu Cumartesi Bitiyor ⏰"},
    {game:"EA SPORTS FC", color:"#3cdc96", fmt:["PRO GUIDE","PRO REHBER"], en:"5 FC 27 Tips Pros Use To Stop Conceding ⚽", tr:"FC 27'de Gol Yememek İçin 5 Pro Taktik ⚽"},
    {game:"Call of Duty", color:"#78c85a", fmt:["PRO GUIDE","PRO REHBER"], en:"5 Ways To Win More In Modern Warfare 4 🎯", tr:"Modern Warfare 4'te Daha Çok Kazanmanın 5 Yolu 🎯"}
  ]
};
var CHANNEL = {tonto:"https://www.youtube.com/@Tontoville", loot:"https://www.youtube.com/@lootlenstv"};

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function bi(en,tr){return '<span class="en">'+esc(en)+'</span><span class="tr">'+esc(tr)+'</span>'}

function renderVideos(tab){
  var html = VIDEOS[tab].map(function(v,i){
    var href = v.yt ? "https://www.youtube.com/shorts/"+v.yt : CHANNEL[tab];
    var badge = i===0 ? '<span class="badge">'+bi("New","Yeni")+'</span>' : '';
    var thumb;
    if(tab==="tonto"){
      thumb = '<div class="thumb sc-'+v.scene+'">'+badge+v.cast.map(function(c){return '<img class="ch" src="img/'+c+'.webp" alt="" loading="lazy">'}).join("")+'<span class="play"></span></div>';
    } else {
      thumb = '<div class="thumb news" style="--g:'+v.color+'">'+badge+'<div class="game"><small>'+bi(v.fmt[0],v.fmt[1])+'</small>'+esc(v.game)+'</div><span class="play"></span></div>';
    }
    var meta = tab==="tonto" ? bi("Tontoville · Short","Tontoville · Kısa video") : bi("LootLens · "+v.game,"LootLens · "+v.game);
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
