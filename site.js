// Tontoville Studio site: language switch, scroll reveal, latest videos.
// To show a new video: add it to the top of VIDEOS (yt = YouTube video id, long:1 = full-length video).
// Rule (KARARLAR §site): refresh this list and the art whenever brand visuals, channels or videos change.
var VIDEOS = {
  tonto: [
    {yt:"A1PKafyj62Y", long:1, scene:"park", cast:["mila","pom","bolt"], en:"The Counting Picnic: How Do We Share Fairly?", tr:"Saymayı Öğrenelim: Sayı Pikniği"},
    {yt:"uLVHSrEjxw8", scene:"park", cast:["mila","bolt","pom"], en:"Mila Is Scared Of The Big Slide 🛝", tr:"Mila Büyük Kaydıraktan Korkuyor 🛝"},
    {yt:"L8GBcZNtcms", scene:"night", cast:["pom","hoot"], en:"Pom Tries To Count Every Star ⭐", tr:"Pom Bütün Yıldızları Saymaya Çalışıyor ⭐"},
    {yt:"xYJuYrXqcYk", scene:"street", cast:["bolt","mila"], en:"Can A Robot Be Happy? 🤖💛", tr:"Bir Robot Mutlu Olabilir mi? 🤖💛"},
    {yt:"0zGsrH6RdZE", long:1, scene:"street", cast:["bolt","pom","mila"], en:"Bolt's Lost Beep: How Is Sound Made?", tr:"Bolt'un Kayıp Bip'i: Ses Nasıl Oluşur?"},
    {yt:"N5lNGoniub4", scene:"park", cast:["pom","hoot"], en:"Pom Has Never Seen Rain ☔", tr:"Pom Hiç Yağmur Görmemiş ☔"}
  ],
  loot: [
    {yt:"I6nmkyiTw5Y", game:"GTA 6", color:"#ff5ca0", fmt:["SECRETS","SIRLAR"], en:"GTA 6 Secrets #3: The UFO Nobody Sees In Kelly County 🛸", tr:"GTA 6 Sırları #3: Kelly County'de Kimsenin Görmediği UFO 🛸"},
    {yt:"u27a8HptUOY", long:1, game:"GTA 6", color:"#ff5ca0", fmt:["MONEY GUIDE","PARA REHBERİ"], en:"GTA 6 Money Guide: Fastest Way to Get Rich, Chapter by Chapter", tr:"GTA 6 Para Rehberi: Bölüm Bölüm En Hızlı Zengin Olma Yolu"},
    {yt:"vzUgqrPqPYo", game:"GTA 6", color:"#ff5ca0", fmt:["SECRETS","SIRLAR"], en:"GTA 6 Secrets #2: The Dog That Saves You At Sea 🐶", tr:"GTA 6 Sırları #2: Denizde Seni Kurtaran Köpek 🐶"},
    {yt:"xL1CUVStQNo", game:"GTA 6", color:"#ff5ca0", fmt:["SECRETS","SIRLAR"], en:"GTA 6 Secrets #1: The Statue That Beeps At You 🐴", tr:"GTA 6 Sırları #1: Sana Bip Diye Öten Heykel 🐴"},
    {yt:"pgpSr6QI0b4", game:"Fortnite", color:"#5096ff", fmt:["NEWS THIS WEEK","BU HAFTANIN HABERİ"], en:"Fortnite First-Person Mode Is Finally Here 👀", tr:"Fortnite Birinci Şahıs Modu Sonunda Geldi 👀"},
    {yt:"i_WBZsiZ2T4", long:1, game:"EA SPORTS FC", color:"#3cdc96", fmt:["BEGINNER'S GUIDE","BAŞLANGIÇ REHBERİ"], en:"FC 27 Ultimate Team Beginner's Guide: The Rules Nobody Explains", tr:"FC 27 Ultimate Team Başlangıç Rehberi: Kimsenin Anlatmadığı Kurallar"}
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

function setLang(l, save){
  var h=document.documentElement;
  h.classList.toggle("tr", l==="tr"); h.lang=l;
  if(save){try{localStorage.setItem("site_lang",l)}catch(e){}}
  document.querySelectorAll(".lang button").forEach(function(b){b.classList.toggle("on", b.dataset.lang===l)});
}

document.addEventListener("DOMContentLoaded",function(){
  setLang(document.documentElement.lang==="en"?"en":"tr");
  document.querySelectorAll(".lang button").forEach(function(b){b.onclick=function(){setLang(b.dataset.lang, true)}});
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
