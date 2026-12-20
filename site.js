// Tontoville Studio site: language switch, scroll reveal, latest videos.
// To show a new video: add it to the top of VIDEOS (yt = YouTube video id, long:1 = full-length video).
// Rule (KARARLAR §site): refresh this list and the art whenever brand visuals, channels or videos change.
var VIDEOS = {
  tonto: [
    {yt:"WxfdnGcjkew", scene:"street", cast:["bolt","mila","pom"], en:"Taking Turns: Bolt Always Goes First", tr:"Sırayla Oynamak: Bolt Hep İlk"},
    {yt:"2lOhhDDUdS4", long:1, scene:"park", cast:["mila","pom","bolt","hoot"], en:"The Great Shape Hunt: Where Do Shapes Hide?", tr:"Şekilleri Öğren: Büyük Şekil Avı"},
    {yt:"TlLYTjH4uTE", scene:"night", cast:["hoot","pom"], en:"Why Are Winter Birds So Puffy?", tr:"Kışın Kuşlar Neden Kabarır?"},
    {yt:"thiZsyz2ZHo", scene:"park", cast:["pom","hoot"], en:"Why Can We See Our Breath?", tr:"Soğukta Nefes Neden Görünür?"},
    {yt:"YkwnJ4Vgk-c", scene:"park", cast:["pom","bolt"], en:"Help Pom's Seed Grow! 🌱", tr:"Pom'un Tohumuna Yardım Et! 🌱"},
    {yt:"DD2JTV0TkxM", scene:"park", cast:["bolt","mila"], en:"Who Broke The Kite? 🪁", tr:"Uçurtmayı Kim Yırttı? 🪁"}
  ],
  loot: [
    {yt:"32WKo0LN0_c", game:"The Witcher 4", color:"#f5c542", fmt:["NEWS","HABER"], en:"The Witcher 4: Lady Gaga Joins, 2028 Target 🐺", tr:"The Witcher 4: Kadroda Lady Gaga, Hedef 2028 🐺"},
    {yt:"xsXRfC02zHg", game:"BioShock", color:"#c8553d", fmt:["NEWS","HABER"], en:"BioShock Remake Announced With a Major Twist", tr:"BioShock Remake Duyuruldu ve Büyük Sürprizi Var"},
    {yt:"AJ9zqSHDSbA", game:"GTA 6", color:"#ff5ca0", fmt:["SECRETS","SIRLAR"], en:"GTA 6 Race Challenges: The 3 Golds You Can Skip 🥇", tr:"GTA 6 Race Challenge: Atlayabileceğin 3 Altın 🥇"},
    {yt:"eKhIRn21Ghg", game:"GTA 6", color:"#ff5ca0", fmt:["SECRETS","SIRLAR"], en:"GTA 6 Races: 3 Groups You Can Play Right Now 🏁", tr:"GTA 6 Yarışları: Hemen Girebileceğin 3 Grup 🏁"},
    {yt:"NKXAOapY2xw", game:"GTA 6", color:"#ff5ca0", fmt:["SECRETS","SIRLAR"], en:"GTA 6: Follow The Parrot For Free Early Cash 🦜", tr:"GTA 6: Papağanı Takip Et, Başta Bedava Para Kazan 🦜"},
    {yt:"8ALqPvo_b-o", game:"GTA 6", color:"#ff5ca0", fmt:["SECRETS","SIRLAR"], en:"GTA 6 Demolition Derby: The $6,300 Catch Nobody Explains 💥", tr:"GTA 6 Derby: Kimsenin Söylemediği 6.300 Dolarlık Şart 💥"},
    {yt:"hpoxgzo9dTo", game:"TGA 2026", color:"#ffb020", fmt:["TGA 2026","TGA 2026"], en:"TGA 2026 #4: All 8 GTA 6 Nominations In 25 Seconds 🏆", tr:"TGA 2026 #4: GTA 6'nın 8 Adaylığı 25 Saniyede 🏆"},
    {yt:"cWT2NqwQRHI", long:1, game:"TGA 2026", color:"#ffb020", fmt:["TGA 2026 RECAP","TGA 2026 ÖZET"], en:"The Game Awards 2026: Every Big Winner And Reveal (GTA 6 Won 7 of 8)", tr:"The Game Awards 2026: Kazananlar ve Duyurular (GTA 6 7 Ödül Aldı)"}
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
