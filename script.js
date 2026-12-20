// script buat web puncak, aa dramaga
// kalo ada yg error, cek console aja

document.addEventListener('DOMContentLoaded', function(){

var suaraOn = true;
var vol = document.getElementById('vol');

if(vol){
  vol.oninput = function(){
    document.getElementById('volLabel').textContent = vol.value + '%';
  }
}

window.toggleSuara = function(){
  suaraOn = !suaraOn;
  var b = document.getElementById('btnSuara');
  if(b){
    b.textContent = suaraOn ? 'Suara : ON' : 'Suara : OFF';
    b.classList.toggle('off', !suaraOn);
  }
  if(!suaraOn){
    try{ speechSynthesis.cancel(); }catch(e){}
    stopBicara();
  }
}

window.mulaiBicara = function(){
  var p = document.getElementById('priaAnim');
  if(p) p.classList.add('bicara');
}

window.stopBicara = function(){
  var p = document.getElementById('priaAnim');
  if(p) p.classList.remove('bicara');
}

// cari suara pria, biar aa suaranya cowok beneran
var suaraPria = null;

function cariSuaraPria(){
  var semua = [];
  try{ semua = speechSynthesis.getVoices(); }catch(e){}
  if(!semua || semua.length == 0) return null;

  // 1. cari yang namanya cowok, ardi itu suara cowok di edge / windows
  var ketemu = null;
  for(var i=0; i<semua.length; i++){
    var nama = semua[i].name.toLowerCase();
    var bahasa = (semua[i].lang || '').toLowerCase();
    if(bahasa.indexOf('id') > -1 && (nama.indexOf('ardi') > -1 || nama.indexOf('rizky') > -1 || nama.indexOf('andi') > -1 || nama.indexOf('budi') > -1 || nama.indexOf('male') > -1)){
      ketemu = semua[i];
      break;
    }
  }
  // 2. kalau nggak ada yang namanya cowok, cari yang bahasa indonesia aja
  if(!ketemu){
    for(var j=0; j<semua.length; j++){
      if((semua[j].lang || '').toLowerCase().indexOf('id') > -1){
        ketemu = semua[j];
        break;
      }
    }
  }
  return ketemu;
}

// ini dipanggil pas suara udah ke-load, soalnya di chrome kadang telat
if('speechSynthesis' in window){
  speechSynthesis.onvoiceschanged = function(){
    suaraPria = cariSuaraPria();
  };
  suaraPria = cariSuaraPria();
}

window.ngomong = function(teks){
  if(!suaraOn) return;
  try{ speechSynthesis.cancel(); }catch(e){}
  mulaiBicara();
  var bub = document.getElementById('bubbleAa');
  if(bub) bub.innerHTML = teks;
  try{
    var u = new SpeechSynthesisUtterance(teks.replace(/<[^>]*>/g,''));
    u.lang = 'id-ID';
    u.rate = 0.92;
    // pitch kecil = suara lebih berat, kayak cowok
    // 1 itu normal, 0.75 itu lebih bass
    u.pitch = 0.75;
    u.volume = vol ? vol.value/100 : 0.9;
    // kalau ketemu suara pria, pakai itu
    if(!suaraPria) suaraPria = cariSuaraPria();
    if(suaraPria) u.voice = suaraPria;
    u.onend = stopBicara;
    u.onerror = stopBicara;
    speechSynthesis.speak(u);
  }catch(e){ stopBicara(); }
}

window.panduJalan = function(){
  ngomong('Wilujeng sumping, Baraya! Dari Dramaga, ambil Jalan Raya Dramaga ke arah Bogor Kota, terus ke Ciawi, naik ke Puncak Pass. Kalau macet di Gadog, belok ke jalur alternatif via Ciawi - Sukabumi, lebih sepi. Hati-hati, jangan ngebut di turunan!');
}

window.ceritaAa = function(){
  ngomong('Saya Aa Dramaga, asli Dramaga Bogor. Dulu saya sering naik ke Puncak naik motor, kehujanan, macet-macetan. Makanya saya bikin web ini, biar Baraya nggak ngalamin nasib kayak saya. Cek cuaca dulu, cek macet dulu, baru gas!');
}

// buat cctv
window.gantiSumberCCTV = function(sumber){
  var y = document.getElementById('cctvYoutube');
  var r = document.getElementById('cctvResmi');
  if(sumber == 'resmi'){
    if(y) y.style.display = 'none';
    if(r) r.style.display = 'block';
  } else {
    if(y) y.style.display = 'block';
    if(r) r.style.display = 'none';
  }
}

window.gantiCCTV = function(lokasi){
  gantiSumberCCTV('youtube');
  var frame = document.getElementById('cctvUtama');
  var judul = document.getElementById('cctvJudul');
  var judul2 = document.getElementById('cctvJudul2');
  var ket = document.getElementById('cctvKet');
  if(!frame) return;
  var base = '?autoplay=1&mute=1&playsinline=1&rel=0';

  if(lokasi == 'Gadog'){
    frame.src = 'https://www.youtube.com/embed/Lw8fjG2yk78' + base;
    judul.textContent = 'CCTV SIMPANG GADOG - LIVE';
    if(judul2) judul2.textContent = 'GADOG';
    ket.textContent = 'Pintu masuk Puncak, paling macet!';
  }
  else if(lokasi == 'Cisarua'){
    frame.src = 'https://www.youtube.com/embed/AQd-p5hFtQo' + base;
    judul.textContent = 'CCTV CISARUA - LIVE';
    if(judul2) judul2.textContent = 'CISARUA';
    ket.textContent = 'Depan Polsek Cisarua!';
  }
  else if(lokasi == 'GunungMas'){
    frame.src = 'https://www.youtube.com/embed/N-wP_uSjWmE' + base;
    judul.textContent = 'CCTV GUNUNG MAS - LIVE';
    if(judul2) judul2.textContent = 'GUNUNG MAS';
    ket.textContent = 'Arah Puncak Pass!';
  }
  else if(lokasi == 'Ciawi'){
    frame.src = 'https://www.youtube.com/embed/Lw8fjG2yk78' + base;
    judul.textContent = 'CCTV CIAWI / GADOG - LIVE';
    if(judul2) judul2.textContent = 'CIAWI';
    ket.textContent = 'Akses dari Tol Ciawi!';
  }
  ngomong('Saya ganti CCTV-nya ke ' + lokasi + ' ya, Baraya!');
}

window.bukaCCTV = function(){
  window.open('https://cekpuncak.id', '_blank');
  ngomong('Saya bukain web resmi Polres Bogor ya, Baraya! Di situ ada semua CCTV Puncak lengkap!');
}

window.bukaMaps = function(q){
  window.open('https://www.google.com/maps/search/' + encodeURIComponent(q), '_blank');
}

// daftar lokasi
var LOKASI = [
  {n:'Puncak Pass', lat:-6.7, lon:107.02},
  {n:'Cisarua', lat:-6.68, lon:106.94},
  {n:'Cipanas', lat:-6.73, lon:107.04},
  {n:'Gadog', lat:-6.66, lon:106.88}
];
var lokAktif = 0;
var boxLok = document.getElementById('lokasiBtn');

if(boxLok){
  LOKASI.forEach(function(l, i){
    var b = document.createElement('button');
    b.textContent = l.n;
    if(i==0) b.classList.add('active');
    b.onclick = function(){
      lokAktif = i;
      Array.from(boxLok.children).forEach(function(x){ x.classList.remove('active'); });
      b.classList.add('active');
      refreshCuaca();
    }
    boxLok.appendChild(b);
  });
}

// ambil cuaca dari open-meteo
window.refreshCuaca = async function(){
  var btn = document.getElementById('btnRefreshCuaca');
  if(btn){
    btn.classList.add('loading');
    btn.textContent = 'Lagi Refresh...';
  }
  try{
    var l = LOKASI[lokAktif];
    var r = await fetch('https://api.open-meteo.com/v1/forecast?latitude='+l.lat+'&longitude='+l.lon+'&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&hourly=temperature_2m,precipitation_probability&timezone=Asia%2FJakarta&forecast_days=1');
    var d = await r.json();
    var c = d.current;

    document.getElementById('suhu').textContent = Math.round(c.temperature_2m) + '°';
    document.getElementById('lembab').textContent = c.relative_humidity_2m + '%';
    document.getElementById('hujan').textContent = c.precipitation + ' mm';
    document.getElementById('angin').textContent = Math.round(c.wind_speed_10m) + ' km/j';
    document.getElementById('pandang').textContent = '10 km';

    var kode = c.weather_code;
    var kond = 'Cerah';
    var warn = 'aman';
    var pesan = 'AMAN KE PUNCAK - Cuaca cerah, gas!';

    if(kode >= 95){
      kond = 'Badai Petir'; warn = 'hujan'; pesan = 'JANGAN KE PUNCAK - Badai petir!';
    }
    else if(kode >= 61){
      kond = 'Hujan Deras'; warn = 'hujan'; pesan = 'HATI-HATI - Hujan deras, licin!';
    }
    else if(kode >= 51){
      kond = 'Gerimis'; warn = 'waspada'; pesan = 'WASPADA - Gerimis, bawa jas hujan';
    }
    else if(kode >= 3){
      kond = 'Berawan'; warn = 'waspada'; pesan = 'WASPADA - Mendung, siap jas hujan';
    }
    else if(kode >= 1){
      kond = 'Cerah Berawan'; warn = 'aman'; pesan = 'AMAN - Cerah berawan, enak jalan';
    }

    document.getElementById('kondisi').textContent = kond;
    var w = document.getElementById('peringatan');
    w.textContent = pesan;
    w.className = 'warn ' + warn;
    document.getElementById('jamUpdate').textContent = 'Update : ' + new Date().toLocaleString('id-ID') + ' - ' + l.n;

    var h = '';
    var jamNow = new Date().getHours();
    for(var i=0; i<12; i++){
      var hh = (jamNow + i) % 24;
      var suhuH = d.hourly.temperature_2m[hh] !== undefined ? Math.round(d.hourly.temperature_2m[hh]) : '-';
      var hujH = d.hourly.precipitation_probability[hh] !== undefined ? d.hourly.precipitation_probability[hh] : 0;
      h += '<div>' + hh + ':00<br><b>' + suhuH + '°</b><br>' + hujH + '% </div>';
    }
    document.getElementById('perJam').innerHTML = h;
    animasiCuaca(warn);
  }catch(e){
    var k = document.getElementById('kondisi');
    if(k) k.textContent = 'Gagal load - cek internet';
  }
  if(btn){
    setTimeout(function(){ btn.classList.remove('loading'); btn.textContent = 'Refresh Cuaca'; }, 600);
  }
}

var petirTimer = null;
function animasiCuaca(tipe){
  var a = document.getElementById('animasi');
  if(!a) return;
  if(petirTimer) clearInterval(petirTimer);
  document.body.classList.toggle('hujan-mode', tipe == 'hujan');

  if(tipe == 'hujan'){
    var s = '<div class="gelap-hujan"></div>';
    for(var i=0; i<140; i++){
      var tebal = Math.random() > 0.7 ? ' tebal' : '';
      s += '<div class="drop' + tebal + '" style="left:' + (Math.random()*100) + '%;animation-duration:' + (0.45+Math.random()*0.45) + 's;animation-delay:' + Math.random() + 's;opacity:' + (0.4+Math.random()*0.6) + '"></div>';
    }
    for(var i=0; i<18; i++){
      s += '<div class="cipratan" style="left:' + (Math.random()*100) + '%;animation-delay:' + (Math.random()*0.5) + 's"></div>';
    }
    s += '<div class="cloud cloud1 cloud-gelap"></div><div class="cloud cloud2 cloud-gelap"></div><div class="flash" id="flashPetir"></div><div class="petir-garis" id="garisPetir"></div>';
    a.innerHTML = s;
    petirTimer = setInterval(function(){
      var f = document.getElementById('flashPetir');
      var g = document.getElementById('garisPetir');
      if(!f) return;
      if(g){
        g.style.left = (15+Math.random()*70) + '%';
        g.classList.remove('nyambar'); void g.offsetWidth; g.classList.add('nyambar');
      }
      f.classList.remove('nyambar'); void f.offsetWidth; f.classList.add('nyambar');
    }, 2800);
  } else {
    a.innerHTML = '<div class="sun"></div><div class="cloud cloud1"></div><div class="cloud cloud2"></div>';
  }
}

// macet, ini masih data contoh dulu
var SEGMEN = [
  {n:'Gadog - Ciawi', s:'MACET', d:'Antrean 2 km, buka-tutup ganjil genap'},
  {n:'Ciawi - Megamendung', s:'PADAT', d:'Rame, jalan pelan 20 km/j'},
  {n:'Megamendung - Cisarua', s:'LANCAR', d:'Lancar, bisa 40 km/j'},
  {n:'Cisarua - Puncak Pass', s:'PADAT', d:'Banyak parkir liar, hati-hati'}
];

window.refreshMacet = function(){
  var btn = document.getElementById('btnRefreshMacet');
  if(btn){ btn.textContent = 'Lagi Refresh...'; }
  var jm = document.getElementById('jamMacet');
  if(jm) jm.textContent = new Date().toLocaleTimeString('id-ID', {hour:'2-digit', minute:'2-digit'});
  var ls = document.getElementById('listSegmen');
  if(!ls) return;
  ls.innerHTML = SEGMEN.map(function(x, i){
    return '<div class="segmen ' + (x.s=='MACET'?'macet':x.s=='PADAT'?'padat':'lancar') + '"><div class="no">' + (i+1) + '</div><div><b>' + x.n + ' - ' + x.s + '</b><span>' + x.d + '</span></div></div>';
  }).join('');
  if(btn
