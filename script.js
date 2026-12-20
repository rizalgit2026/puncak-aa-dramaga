let dataKota = {
  "Jakarta Pusat": { emoji:"🏛️", info:"Jarak: ~70 km • Normal 1,5 jam • Kalau macet 3-4 jam",
    rute:[
      {judul:"JALUR UTAMA - Via Tol Jagorawi", badge:"REKOMENDASI PAGI HARI", badgeClass:"hijau", langkah:["Dari Jakpus → Tol Jagorawi arah Bogor","Keluar Tol di <b>GADOG / CIAWI</b>","Belok kanan → Jl. Raya Puncak → Cisarua → Puncak Pass"], waktu:"1,5 jam kalau lancar", navDari:"Jakarta Pusat", navKe:"Puncak Pass via Gadog"},
      {judul:"JALUR ALTERNATIF - Via Cibubur → Jonggol", badge:"PILIH INI KALAU WEEKEND", badgeClass:"kuning", langkah:["Dari Jakpus → Tol Jagorawi → keluar <b>CIBUBUR</b>","Lanjut ke Cileungsi → Jonggol → Sukamakmur"], waktu:"2 jam, tapi jalan terus", navDari:"Jakarta Pusat", navKe:"Cipanas via Sukamakmur"},
    ]},
  "Bekasi": { emoji:"🏭", info:"Jarak: ~65 km • Normal 1,5 jam • Kamu paling dekat ke Jonggol!",
    rute:[
      {judul:"JALUR TERBAIK DARI BEKASI - Via Jonggol", badge:"PALING DISARANKAN BUAT BEKASI", badgeClass:"hijau", langkah:["Dari Bekasi → ke <b>Cileungsi</b>","Lanjut ke <b>Jonggol → Sukamakmur → Cipanas</b>"], waktu:"1,5 - 2 jam", navDari:"Bekasi", navKe:"Cipanas via Jonggol Sukamakmur"},
      {judul:"JALUR CADANGAN - Via Tol Japek → Jagorawi → Gadog", badge:"KALAU MAU LEWAT GADOG", badgeClass:"biru", langkah:["Dari Bekasi → Tol JORR → Tol Jagorawi","Keluar Tol <b>Gadog</b> → Cisarua → Puncak"], waktu:"1,5 jam kalau jam 5 pagi", navDari:"Bekasi", navKe:"Puncak Pass via Gadog"},
    ]},
  "Tangerang Selatan": { emoji:"🏙️", info:"Jarak: ~85 km • Normal 2 jam • Paling jauh!",
    rute:[
      {judul:"JALUR UTAMA - Via Tol JORR → Jagorawi → Gadog", badge:"REKOMENDASI", badgeClass:"hijau", langkah:["Dari Tangsel → Tol JORR → Tol Jagorawi","Keluar Tol <b>Gadog</b> → Cisarua → Puncak"], waktu:"2 jam kalau pagi", navDari:"Tangerang Selatan", navKe:"Puncak Pass via Gadog"},
      {judul:"JALUR ALTERNATIF - Via Parung → Ciawi", badge:"HEMAT TOL", badgeClass:"kuning", langkah:["Dari Tangsel → ke <b>Parung → Bogor → Ciawi</b>","Dari Ciawi naik ke Gadog → Cisarua → Puncak"], waktu:"2,5 jam tapi santai", navDari:"Tangerang Selatan", navKe:"Puncak via Parung Ciawi"},
    ]},
  "Depok": { emoji:"🏡", info:"Jarak: ~50 km • Normal 1 jam 15 menit • Paling dekat!",
    rute:[
      {judul:"JALUR UTAMA - Via Juanda → Ciawi → Gadog", badge:"PALING CEPAT", badgeClass:"hijau", langkah:["Dari Depok → Jl. Juanda → Jl. Raya Bogor","Lanjut ke <b>Ciawi → Gadog</b>","Belok kanan ke Jl. Raya Puncak → Cisarua → Puncak"], waktu:"1 jam 15 menit", navDari:"Depok", navKe:"Puncak Pass via Gadog"},
      {judul:"JALUR ALTERNATIF - Via Tol Desari → Jagorawi", badge:"NYAMAN KALAU HUJAN", badgeClass:"biru", langkah:["Dari Depok → Tol Desari → Tol Jagorawi","Keluar <b>Gadog</b> → Puncak"], waktu:"1,5 jam", navDari:"Depok", navKe:"Puncak via Tol Desari"},
    ]},
  "Parung": { emoji:"🌾", info:"Jarak: ~45 km • Normal 1 jam!",
    rute:[
      {judul:"JALUR UTAMA - Via Parung → Ciawi → Gadog", badge:"PALING LURUS", badgeClass:"hijau", langkah:["Dari Parung → Jl. Raya Parung - Bogor → ke <b>Ciawi</b>","Dari Ciawi → <b>Gadog</b>","Belok kanan → Cisarua → Puncak Pass"], waktu:"1 jam - 1,5 jam", navDari:"Parung", navKe:"Puncak Pass via Gadog"},
      {judul:"JALUR SANTAI - Via Parung → Sentul → Sukamakmur", badge:"ANTI MACET TOTAL", badgeClass:"kuning", langkah:["Dari Parung → ke <b>Sentul → Babakan Madang</b>","Lanjut ke <b>Sukamakmur → Cipanas → Puncak</b>"], waktu:"1,5 - 2 jam", navDari:"Parung", navKe:"Cipanas via Sentul Sukamakmur"},
    ]},
};
let kotaAktif="Jakarta Pusat";
let lastSuhu="--", lastKondisi="Cerah", lastHujan="0", lastAngin="0", lastLokasi="Puncak Pass";
function renderKota(){
  let h=document.getElementById('kotaBtn'); h.innerHTML='';
  Object.keys(dataKota).forEach(k=>{
    let b=document.createElement('button'); b.innerText=dataKota[k].emoji+' '+k;
    if(k==kotaAktif) b.className='active';
    b.onclick=()=>{ kotaAktif=k; renderKota(); tampilRute(); };
    h.appendChild(b);
  });
}
function tampilRute(){
  let d=dataKota[kotaAktif];
  let html=`<div style="background:#0f172a;padding:12px;border-radius:12px"><b>${d.emoji} DARI ${kotaAktif.toUpperCase()} KE PUNCAK</b><br><small>${d.info}</small></div>`;
  d.rute.forEach((r,i)=>{
    html+=`<div class="jalur ${i==0?'rekomendasi':''}"><span class="badge ${r.badgeClass}">${r.badge}</span><h3>${i+1}. ${r.judul}</h3><ol>`;
    r.langkah.forEach(l=> html+=`<li>${l}</li>`);
    html+=`</ol><p>⏱️ <b>Waktu:</b> ${r.waktu}</p><div class="nav"><button style="background:#3b82f6;color:white" onclick="nav('${r.navDari}','${r.navKe}')">🗺️ Navigasi Maps</button><button style="background:#22c55e" onclick="navWaze('${r.navDari}','${r.navKe}')">🚙 Navigasi Waze</button></div></div>`;
  });
  document.getElementById('ruteKota').innerHTML=html;
}
let sedangNgomong=false;
function putarSuaraAsli(){
  stopTTS();
  let audio=document.getElementById('audioAsli');
  document.getElementById('priaAnim').classList.add('bicara');
  document.getElementById('bubbleAa').innerHTML=`🎤 <b>Ini suara asli Aa Dramaga...</b><br>"Halo kawargi Bogor atau sekitarna, anu tadi awalna panas sekarang jadi hujan disertai petir, harap hati-hati jika memasuki wilayah Gadog, jangan lupa berdoa minta perlindungan dari Allah subhanahu wa taala."`;
  document.getElementById('statusSuara').innerText='Lagi putar suara asli Rizal...';
  audio.currentTime=0;
  audio.play().catch(e=>{
    document.getElementById('statusSuara').innerText='File aa-dramaga.ogg belum ketemu! Pastikan file-nya satu folder dengan index.html.';
    document.getElementById('priaAnim').classList.remove('bicara');
  });
  audio.onended=()=>{
    document.getElementById('priaAnim').classList.remove('bicara');
    document.getElementById('statusSuara').innerText='Suara asli selesai ✅';
    document.getElementById('bubbleAa').innerHTML=`Tos kedengeran suara asli Aa kan? 😄<br>Klik tombol kedua buat dengerin info cuaca + jalan yang update!`;
  };
}
function putarKeduanya(){
  let audio=document.getElementById('audioAsli');
  document.getElementById('statusSuara').innerText='Putar suara asli dulu, habis itu lanjut info jalan...';
  audio.currentTime=0;
  audio.play().catch(e=>{ aaBicara(); });
  audio.onended=()=>{ aaBicara(); };
}
function stopTTS(){ sedangNgomong=false; window.speechSynthesis.cancel(); }
function stopSemua(){
  sedangNgomong=false; window.speechSynthesis.cancel();
  let a=document.getElementById('audioAsli'); a.pause(); a.currentTime=0;
  document.getElementById('priaAnim').classList.remove('bicara');
  document.getElementById('bubbleAa').innerHTML=`Oke, Aa eureun heula nya! 😊`;
}
let kalimatList=[], indexKalimat=0;
function ngomongHalus(teksArray, onSelesai){
  window.speechSynthesis.cancel(); sedangNgomong=true; kalimatList=teksArray; indexKalimat=0;
  document.getElementById('priaAnim').classList.add('bicara');
  function tampilBubble(){
    let html=''; kalimatList.forEach((k,i)=>{
      if(i==indexKalimat) html+=`<span class="kalimat-aktif">▶ ${k}</span> `;
      else if(i<indexKalimat) html+=`<span style="opacity:.5">${k}</span> `;
      else html+=`${k} `;
    });
    document.getElementById('bubbleAa').innerHTML=html;
  }
  function ucapBerikutnya(){
    if(indexKalimat>=kalimatList.length || !sedangNgomong){
      document.getElementById('priaAnim').classList.remove('bicara'); sedangNgomong=false;
      if(onSelesai) onSelesai(); return;
    }
    tampilBubble();
    let ucap=new SpeechSynthesisUtterance(kalimatList[indexKalimat]);
    ucap.lang='id-ID'; ucap.rate=0.92; ucap.pitch=0.75; ucap.volume=1.0;
    let voices=window.speechSynthesis.getVoices();
    let indo=voices.find(v=>v.lang.toLowerCase().includes('id'))||voices[0];
    if(indo) ucap.voice=indo;
    ucap.onend=()=>{ indexKalimat++; setTimeout(ucapBerikutnya, 350); };
    ucap.onerror=()=>{ indexKalimat++; setTimeout(ucapBerikutnya, 200); };
    window.speechSynthesis.resume(); window.speechSynthesis.speak(ucap);
  }
  ucapBerikutnya();
}
function aaBicara(){
  let jam=new Date().getHours();
  let infoJalan = "";
  if(jam>=7 && jam<12) infoJalan="Ayeuna jam "+jam+". Polisi nuju one way naek ka Puncak. Ti Gadog nepi ka Puncak Pass macet parah. Khususna di Pasar Cisarua jeung Gunung Mas.";
  else if(jam>=12 && jam<18) infoJalan="Ayeuna jam "+jam+". Polisi nuju one way turun ti Puncak ka Jakarta. Lamun baraya bade naek, bakal ditahan heula di Gadog. Mending ngopi heula di bawah.";
  else infoJalan="Ayeuna jalan Gadog nepi ka Puncak Pass relatif lancar. Tapi tetep ati-ati, jalan naik turun, jeung seueur tikungan tajam di Gunung Mas.";
  let saranCuaca = parseFloat(lastHujan)>=2.5 ? "Hujan gede, tong maksakeun berangkat. Tunda heula hiji nepi ka dua jam, antosan reda." : "Cuacana aman, gas berangkat. Tapi tetep siapkeun jas hujan, soalna siang biasana ujug-ujug hujan.";
  let kalimat = [
    "Wilujeng sumping, baraya! Saya Aa Dramaga, ti Dramaga Bogor.",
    "Saya jelasin kondisi Puncak ayeuna, ti cuaca nepi ka info jalan.",
    "Ayeuna di "+lastLokasi+", suhuna "+lastSuhu+" derajat.",
    "Kondisina "+lastKondisi+". Hujan "+lastHujan+" milimeter. Angin "+lastAngin+" kilometer per jam.",
    saranCuaca,
    infoJalan,
    "Titik macet parahna di Simpang Gadog, Pasar Cisarua, jeung Gunung Mas.",
    "Lamun ti "+kotaAktif+", saya saranin berangkat isuk-isuk, biar teu kena macet.",
    "Lamun Gadog tos macet total, tong maksakeun lewat Gadog.",
    "Candak jalur alternatif lewat Jonggol, Sukamakmur, teras ka Cipanas. Jalanna sepi, pemandanganna sae pisan.",
    "Tong hilap berdoa, minta perlindungan ti Allah subhanahu wa taala, sateuacan berangkat.",
    "Hati-hati di jalan, selamat sampai Puncak, baraya!"
  ];
  ngomongHalus(kalimat, ()=>{
    document.getElementById('bubbleAa').innerHTML=`Tos Aa jelasin nya, ti cuaca nepi ka jalan! 👋<br>Klik lagi kalau mau dengerin ulang.`;
  });
}
let lokasiList=[
  {nama:'🏔️ Puncak Pass', lat:-6.7, lon:106.99},
  {nama:'🚦 Gadog', lat:-6.657, lon:106.91},
  {nama:'🏘️ Cipanas', lat:-6.725, lon:107.04},
  {nama:'🏙️ Cianjur Kota', lat:-6.817, lon:107.14},
  {nama:'🌧️ Bogor Kota', lat:-6.597, lon:106.806},
  {nama:'🍓 Cisarua', lat:-6.68, lon:106.95},
];
let current=lokasiList[0];
let currentKode=0, currentHujan=0;
let audioCtx=null, rainGain=null, rainSource=null, thunderTimer=null, birdTimer=null, suaraAktif=false, volume=0.6;
function setVolume(v){ volume=v/100; if(rainGain) rainGain.gain.value=volume*0.5; }
function buatSuaraHujan(intensitas){
  if(!audioCtx) return; stopSuaraHujan();
  let len=audioCtx.sampleRate*2; let buffer=audioCtx.createBuffer(1,len,audioCtx.sampleRate); let data=buffer.getChannelData(0);
  for(let i=0;i<len;i++) data[i]=Math.random()*2-1;
  rainSource=audioCtx.createBufferSource(); rainSource.buffer=buffer; rainSource.loop=true;
  let f1=audioCtx.createBiquadFilter(); f1.type='highpass'; f1.frequency.value=800;
  let f2=audioCtx.createBiquadFilter(); f2.type='lowpass'; f2.frequency.value=4000;
  rainGain=audioCtx.createGain(); rainGain.gain.value=volume*(0.25+intensitas*0.25);
  rainSource.connect(f1); f1.connect(f2); f2.connect(rainGain); rainGain.connect(audioCtx.destination); rainSource.start();
}
function stopSuaraHujan(){ try{ if(rainSource) rainSource.stop(); }catch(e){} rainSource=null; }
function bunyiPetir(){
  if(!audioCtx||!suaraAktif) return;
  let dur=1.5; let buffer=audioCtx.createBuffer(1,audioCtx.sampleRate*dur,audioCtx.sampleRate); let d=buffer.getChannelData(0);
  for(let i=0;i<d.length;i++){ let t=i/audioCtx.sampleRate; d[i]=(Math.random()*2-1)*Math.pow(1-t/dur,2)*Math.sin(t*80); }
  let src=audioCtx.createBufferSource(); src.buffer=buffer; let g=audioCtx.createGain(); g.gain.value=volume*1.2; let f=audioCtx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=400;
  src.connect(f); f.connect(g); g.connect(audioCtx.destination); src.start();
  thunderTimer=setTimeout(bunyiPetir,4000+Math.random()*5000);
}
function bunyiBurung(){
  if(!audioCtx||!suaraAktif) return;
  let o=audioCtx.createOscillator(); o.type='sine'; o.frequency.setValueAtTime(2500,audioCtx.currentTime); o.frequency.linearRampToValueAtTime(3200,audioCtx.currentTime+0.1); o.frequency.linearRampToValueAtTime(2200,audioCtx.currentTime+0.2);
  let g=audioCtx.createGain(); g.gain.setValueAtTime(0,audioCtx.currentTime); g.gain.linearRampToValueAtTime(volume*0.25,audioCtx.currentTime+0.05); g.gain.linearRampToValueAtTime(0,audioCtx.currentTime+0.25);
  o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime+0.3);
  birdTimer=setTimeout(bunyiBurung,1500+Math.random()*2500);
}
function updateSuara(){
  if(!suaraAktif||!audioCtx) return; clearTimeout(thunderTimer); clearTimeout(birdTimer); stopSuaraHujan();
  if(currentKode>=95){ buatSuaraHujan(1); bunyiPetir(); }
  else if(currentKode>=61||currentHujan>=2.5){ buatSuaraHujan(0.9); }
  else if(currentKode>=51){ buatSuaraHujan(0.4); }
  else if(currentKode<=2){ bunyiBurung(); }
}
function toggleSuara(){
  let btn=document.getElementById('btnSuara');
  if(!suaraAktif){ audioCtx=new (window.AudioContext||window.webkitAudioContext)(); audioCtx.resume(); suaraAktif=true; btn.className='btn btn-suara'; btn.innerText='🔊 SUARA HUJAN NYALA - KLIK UNTUK MATIKAN'; updateSuara(); }
  else{ suaraAktif=false; clearTimeout(thunderTimer); clearTimeout(birdTimer); stopSuaraHujan(); if(audioCtx) audioCtx.close(); audioCtx=null; btn.className='btn btn-suara off'; btn.innerText='🔇 SUARA HUJAN MATI - KLIK UNTUK NYALAKAN'; }
}
function renderBtn(){
  let h=document.getElementById('lokasiBtn'); h.innerHTML='';
  lokasiList.forEach(l=>{ let b=document.createElement('button'); b.innerText=l.nama; if(l==current) b.className='active'; b.onclick=()=>{current=l; renderBtn(); load(); updateMap();}; h.appendChild(b); });
}
function updateMap(){ document.getElementById('namaLokasiMap').innerText=current.nama; document.getElementById('mapsFrame').src=`https://maps.google.com/maps?q=${current.lat},${current.lon}&z=13&output=embed`; }
function bukaMaps(){ window.location.href = `https://www.google.com/maps/search/?api=1&query=${current.lat},${current.lon}`; }
function bukaWaze(){ window.location.href = `https://www.waze.com/live-map/?lat=${current.lat}&lon=${current.lon}&zoom=13`; }
function nav(dari,ke){ window.location.href = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(dari)}&destination=${encodeURIComponent(ke)}&travelmode=driving`; }
function navWaze(dari,ke){ window.location.href = `https://www.waze.com/live-map/?lat=${current.lat}&lon=${current.lon}&zoom=13`; }
function setAnimasi(kode,hujanMm){
  let box=document.getElementById('animasi'); box.innerHTML='';
  if(kode>=61||hujanMm>=2.5){ document.body.style.background='#1e293b'; for(let i=0;i<80;i++){ let d=document.createElement('div'); d.className='drop'; d.style.left=Math.random()*100+'%'; d.style.animationDuration=(0.5+Math.random()*0.5)+'s'; box.appendChild(d); } if(kode>=95){ let f=document.createElement('div'); f.className='flash'; box.appendChild(f); } }
  else if(kode<=1){ document.body.style.background='linear-gradient(#38bdf8,#0ea5e9)'; let s=document.createElement('div'); s.className='sun'; box.appendChild(s); }
  else if(kode<=3){ document.body.style.background='linear-gradient(#64748b,#475569)'; ['cloud1','cloud2'].forEach(cls=>{ let c=document.createElement('div'); c.className='cloud '+cls; box.appendChild(c); }); }
  else if(kode>=51){ document.body.style.background='#334155'; for(let i=0;i<40;i++){ let d=document.createElement('div'); d.className='drop'; d.style.left=Math.random()*100+'%'; d.style.animationDuration=(0.8+Math.random()*0.6)+'s'; box.appendChild(d); } }
}
function updateInfoOneWay(){
  let now=new Date(); let jam=now.getHours();
  let box=document.getElementById('infoOneWay');
  if(jam>=7 && jam<12) box.innerText='🚨 SEKARANG JAM '+jam+':00 - Kemungkinan besar ONE WAY NAIK Jakarta → Puncak. Gadog - Cisarua macet parah.';
  else if(jam>=12 && jam<18) box.innerText='⚠️ SEKARANG JAM '+jam+':00 - Kemungkinan besar ONE WAY TURUN Puncak → Jakarta. Yang mau naik ditahan di Gadog.';
  else box.innerText='ℹ️ JAM '+jam+':00 - Di luar jam one way, jalan dua arah.';
}
async function load(){
  try{
    let url=`https://api.open-meteo.com/v1/forecast?latitude=${current.lat}&longitude=${current.lon}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,visibility&hourly=temperature_2m,precipitation_probability,weather_code&timezone=Asia%2FJakarta&forecast_days=1`;
    let res=await fetch(url); let j=await res.json(); let c=j.current;
    document.getElementById('suhu').innerText=Math.round(c.temperature_2m)+'°';
    document.getElementById('hujan').innerText=c.precipitation+' mm';
    document.getElementById('angin').innerText=Math.round(c.wind_speed_10m)+' km/j';
    document.getElementById('lembab').innerText=c.relative_humidity_2m+'%';
    document.getElementById('pandang').innerText=(c.visibility/1000).toFixed(1)+' km';
    document.getElementById('waktu').innerText=current.nama+' • Update: '+new Date(c.time).toLocaleString('id-ID',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})+' WIB';
    let kode=c.weather_code; currentKode=kode; currentHujan=c.precipitation;
    lastSuhu=Math.round(c.temperature_2m); lastHujan=c.precipitation; lastAngin=Math.round(c.wind_speed_10m); lastLokasi=current.nama;
    let teks='Cerah';
    if(kode==0) teks='☀️ CERAH TOTAL'; else if(kode<=2) teks='🌤️ CERAH BERAWAN'; else if(kode<=3) teks='☁️ MENDUNG'; else if(kode<=48) teks='🌫️ BERKABUT'; else if(kode<=67) teks='🌧️ HUJAN'; else if(kode<=77) teks='🌧️ HUJAN + BADAI'; else teks='⛈️ HUJAN PETIR';
    lastKondisi=teks;
    document.getElementById('kondisi').innerText=teks;
    let alertBox=document.getElementById('alert');
    if(c.precipitation>=2.5||kode>=65){alertBox.className='warn hujan';alertBox.innerText='⛔ HUJAN GEDE! Tunda dulu!';}
    else if(c.precipitation>0||kode>=51){alertBox.className='warn waspada';alertBox.innerText='⚠️ WASPADA! Gerimis / Mendung Tebal!';}
    else{alertBox.className='warn aman';alertBox.innerText='✅ AMAN! Cuaca Cerah, Gas!';}
    setAnimasi(kode,c.precipitation); updateSuara();
    let html=''; j.hourly.time.forEach((t,i)=>{ let jam=new Date(t).getHours(); let h=j.hourly; let icon=h.weather_code[i]>=61?'🌧️':h.weather_code[i]>=3?'☁️':h.weather_code[i]>=1?'🌤️':'☀️'; html+=`<div>${jam}:00<br>${icon}<br><b>${Math.round(h.temperature_2m[i])}°</b><br><small>☔ ${h.precipitation_probability[i]}%</small></div>`; });
    document.getElementById('perjam').innerHTML=html;
  }catch(e){ document.getElementById('kondisi').innerText='Gagal ambil data, cek internet!'; }
}
function share(){ let text='Ada Aa Dramaga wajah & suara asli yang jelasin Cuaca + Jalan Puncak! 🌦️🎤 '+location.href; window.open('https://wa.me/?text='+encodeURIComponent(text)); }
renderKota(); tampilRute(); renderBtn(); updateMap(); load(); updateInfoOneWay();

