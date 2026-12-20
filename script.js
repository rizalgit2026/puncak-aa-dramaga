document.addEventListener('DOMContentLoaded', function(){
let suaraOn = true;
const vol = document.getElementById('vol');
if(vol){ vol.oninput = function(){ document.getElementById('volLabel').textContent = vol.value + '%'; }; }
window.toggleSuara = function(){
  suaraOn = !suaraOn;
  const b = document.getElementById('btnSuara');
  if(b){ b.textContent = suaraOn ? '🔊 Suara: ON' : '🔇 Suara: OFF'; b.classList.toggle('off', !suaraOn); }
  if(!suaraOn){ try{speechSynthesis.cancel();}catch(e){} stopBicara(); }
};
window.mulaiBicara = function(){ const p = document.getElementById('priaAnim'); if(p) p.classList.add('bicara'); };
window.stopBicara = function(){ const p = document.getElementById('priaAnim'); if(p) p.classList.remove('bicara'); };
window.ngomong = function(teks){
  if(!suaraOn) return;
  try{speechSynthesis.cancel();}catch(e){}
  mulaiBicara();
  const bub = document.getElementById('bubbleAa'); if(bub) bub.innerHTML = teks;
  try{
    const u = new SpeechSynthesisUtterance(teks.replace(/<[^>]*>/g,''));
    u.lang = 'id-ID'; u.rate = 0.95; u.volume = vol ? vol.value/100 : 0.9;
    u.onend = stopBicara; u.onerror = stopBicara;
    speechSynthesis.speak(u);
  }catch(e){ stopBicara(); }
};
window.panduJalan = function(){ ngomong('Wilujeng sumping, Baraya! Dari Dramaga, ambil Jalan Raya Dramaga ke arah Bogor Kota, terus ke Ciawi, naik ke Puncak Pass. Kalau macet di Gadog, belok ke jalur alternatif via Ciawi - Sukabumi, lebih sepi. Hati-hati, jangan ngebut di turunan!'); };
window.ceritaAa = function(){ ngomong('Saya Aa Dramaga, asli Dramaga Bogor. Dulu saya sering naik ke Puncak naik motor, kehujanan, macet-macetan. Makanya saya bikin web ini, biar Baraya nggak ngalamin nasib kayak saya. Cek cuaca dulu, cek macet dulu, baru gas!'); };
// ===== CCTV - UDAH GABUNG DI SINI, NGGAK PISAH LAGI =====
window.gantiCCTV = function(lokasi){
  const frame = document.getElementById('cctvUtama');
  const judul = document.getElementById('cctvJudul');
  const ket = document.getElementById('cctvKet');
  if(!frame) return;
  if(lokasi == 'Gadog'){ frame.src = 'https://www.youtube.com/embed/JJ3MWNYVCU4?autoplay=1&mute=1'; judul.textContent = '📹 CCTV SIMPANG GADOG - LIVE'; ket.textContent = 'Pintu masuk Puncak, paling macet!'; }
  else if(lokasi == 'Cisarua'){ frame.src = 'https://www.youtube.com/embed/AQd-p5hFtQo?autoplay=1&mute=1'; judul.textContent = '📹 CCTV CISARUA - LIVE'; ket.textContent = 'Depan Polsek Cisarua, tengah-tengah!'; }
  else if(lokasi == 'GunungMas'){ frame.src = 'https://www.youtube.com/embed/WSa_OemHOr8?autoplay=1&mute=1'; judul.textContent = '📹 CCTV GUNUNG MAS - LIVE'; ket.textContent = 'Arah Puncak Pass, sepi atau rame?'; }
  else if(lokasi == 'Ciawi'){ frame.src = 'https://www.youtube.com/embed/JJ3MWNYVCU4?autoplay=1&mute=1'; judul.textContent = '📹 CCTV CIAWI / GADOG - LIVE'; ket.textContent = 'Akses dari Tol Ciawi!'; }
  ngomong('Saya ganti CCTV-nya ke ' + lokasi + ' ya, Baraya! Liat langsung macetnya!');
};
window.bukaCCTV = function(lokasi){
  window.open('https://cekpuncak.id', '_blank');
  ngomong('Saya bukain web resmi Polres Bogor ya, Baraya! Di situ ada semua CCTV Puncak lengkap!');
};
// ===== SAMPAI SINI CCTV-nya =====
window.bukaMaps = function(q){ window.open('https://www.google.com/maps/search/' + encodeURIComponent(q), '_blank'); };
const LOKASI = [{n:'Puncak Pass',lat:-6.7,lon:107.02},{n:'Cisarua',lat:-6.68,lon:106.94},{n:'Cipanas',lat:-6.73,lon:107.04},{n:'Gadog',lat:-6.66,lon:106.88}];
let lokAktif = 0;
const boxLok = document.getElementById('lokasiBtn');
if(boxLok){
  LOKASI.forEach(function(l,i){
    const b = document.createElement('button');
    b.textContent = l.n;
    if(i==0) b.classList.add('active');
    b.onclick = function(){ lokAktif = i; Array.from(boxLok.children).forEach(function(x){x.classList.remove('active');}); b.classList.add('active'); refreshCuaca(); };
    boxLok.appendChild(b);
  });
}
window.refreshCuaca = async function(){
  try{
    const l = LOKASI[lokAktif];
    const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude='+l.lat+'&longitude='+l.lon+'&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&hourly=temperature_2m,precipitation_probability&timezone=Asia%2FJakarta&forecast_days=1');
    const d = await r.json(); const c = d.current;
    document.getElementById('suhu').textContent = Math.round(c.temperature_2m) + '°';
    document.getElementById('lembab').textContent = c.relative_humidity_2m + '%';
    document.getElementById('hujan').textContent = c.precipitation + ' mm';
    document.getElementById('angin').textContent = Math.round(c.wind_speed_10m) + ' km/j';
    document.getElementById('pandang').textContent = '10 km';
    const kode = c.weather_code;
    let kond = 'Cerah', warn = 'aman', pesan = '✅ AMAN KE PUNCAK - Cuaca cerah, gas!';
    if(kode>=95){ kond='⛈️ Badai Petir'; warn='hujan'; pesan='⛔ JANGAN KE PUNCAK - Badai petir!'; }
    else if(kode>=61){ kond='🌧️ Hujan Deras'; warn='hujan'; pesan='⚠️ HATI-HATI - Hujan deras, licin!'; }
    else if(kode>=51){ kond='🌦️ Gerimis'; warn='waspada'; pesan='⚠️ WASPADA - Gerimis, bawa jas hujan'; }
    else if(kode>=3){ kond='☁️ Berawan'; warn='waspada'; pesan='⚠️ WASPADA - Mendung, siap jas hujan'; }
    else if(kode>=1){ kond='🌤️ Cerah Berawan'; warn='aman'; pesan='✅ AMAN - Cerah berawan, enak jalan'; }
    document.getElementById('kondisi').textContent = kond;
    const w = document.getElementById('peringatan'); w.textContent = pesan; w.className = 'warn ' + warn;
    document.getElementById('jamUpdate').textContent = 'Update: ' + new Date().toLocaleString('id-ID') + ' - ' + l.n;
    let h = ''; const jamNow = new Date().getHours();
    for(let i=0;i<12;i++){
      const hh = (jamNow + i) % 24;
      const suhuH = d.hourly.temperature_2m[hh] !== undefined ? Math.round(d.hourly.temperature_2m[hh]) : '-';
      const hujH = d.hourly.precipitation_probability[hh] !== undefined ? d.hourly.precipitation_probability[hh] : 0;
      h += '<div>' + hh + ':00<br><b>' + suhuH + '°</b><br>' + hujH + '% 💧</div>';
    }
    document.getElementById('perJam').innerHTML = h;
    animasiCuaca(warn);
  }catch(e){ const k = document.getElementById('kondisi'); if(k) k.textContent = 'Gagal load - cek internet'; }
};
function animasiCuaca(tipe){
  const a = document.getElementById('animasi'); if(!a) return;
  if(tipe == 'hujan'){
    let s = '';
    for(let i=0;i<60;i++) s += '<div class="drop" style="left:' + (Math.random()*100) + '%;animation-duration:' + (0.5+Math.random()*0.5) + 's;animation-delay:' + Math.random() + 's"></div>';
    a.innerHTML = s + '<div class="flash"></div>';
  } else {
    a.innerHTML = '<div class="sun"></div><div class="cloud cloud1"></div><div class="cloud cloud2"></div>';
  }
}
const SEGMEN = [{n:'Gadog - Ciawi',s:'MACET',d:'Antrean 2 km, buka-tutup ganjil genap'},{n:'Ciawi - Megamendung',s:'PADAT',d:'Rame, jalan pelan 20 km/j'},{n:'Megamendung - Cisarua',s:'LANCAR',d:'Lancar, bisa 40 km/j'},{n:'Cisarua - Puncak Pass',s:'PADAT',d:'Banyak parkir liar, hati-hati'}];
window.refreshMacet = function(){
  const jm = document.getElementById('jamMacet'); if(jm) jm.textContent = new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
  const ls = document.getElementById('listSegmen'); if(!ls) return;
  ls.innerHTML = SEGMEN.map(function(x,i){
    return '<div class="segmen ' + (x.s=='MACET'?'macet':x.s=='PADAT'?'padat':'lancar') + '"><div class="no">' + (i+1) + '</div><div><b>' + x.n + ' - ' + x.s + '</b><span>' + x.d + '</span></div></div>';
  }).join('');
};
const JALUR = [{j:'Jalur Utama via Gadog',w:'35-60 menit',r:'Lancar',rec:true,ket:'Jalur paling cepet kalau nggak macet.',langkah:['Dari Dramaga ke Ciawi (20 menit)','Gadog naik ke Cisarua','Lanjut ke Puncak Pass']},{j:'Jalur Alternatif via Sukabumi',w:'50-80 menit',r:'Sepi',rec:false,ket:'Lebih jauh tapi sepi, cocok pas weekend.',langkah:['Dramaga - Ciawi - Sukabumi','Belok ke Cianjur - Cipanas','Naik dari Cipanas ke Puncak Pass']}];
const lj = document.getElementById('listJalur');
if(lj){ lj.innerHTML = JALUR.map(function(j){
  return '<div class="jalur ' + (j.rec?'rekomendasi':'') + '">' + (j.rec?'<span class="badge hijau">REKOMENDASI AA</span>':'') + '<h3>' + j.j + '</h3><p>⏱️ ' + j.w + ' | 🚗 ' + j.r + '<br>' + j.ket + '</p><ol>' + j.langkah.map(function(s){return '<li>'+s+'</li>';}).join('') + '</ol><button class="btn btn2" style="margin:0" onclick="bukaMaps(\'' + j.j + '\')">📍 Buka di Maps</button></div>';
}).join(''); }
const KOTA = [{n:'Bogor Kota',q:'Bogor'},{n:'Jakarta',q:'Jakarta'},{n:'Depok',q:'Depok'},{n:'Tangerang',q:'Tangerang'}];
const kb = document.getElementById('kotaBtn');
if(kb){ KOTA.forEach(function(k){ const b = document.createElement('button'); b.textContent = 'Dari ' + k.n; b.onclick = function(){ bukaMaps(k.q + ' ke Puncak Pass Bogor'); }; kb.appendChild(b); }); }
refreshCuaca(); refreshMacet();
});
