/* ═══ IX-A SMART SCHEDULE v3 ═══ */
/* ═══ TAHUN AJARAN 2025/2026 ═══ */

/* ═══ DATA GURU ═══ */
const T = {
    'Matematika': 'Abdul Fatah, S.Pd.Gr.',
    'IPA': 'Mulyasari Sahara, S.Pd.',
    'Fikih': 'Yayah, S.Pd.I',
    'SKI': 'Cucu Siti Maspupah, S.Pd.I',
    'B. Inggris': 'R. Hendra Purnama, S.Pd.',
    'B. Indonesia': 'Asep Warna Sutisna, S.Pd.',
    'Aqidah Akhlak': 'Siti Nurohmah, S.Pd.Gr.',
    'B. Sunda': 'Dedi Sopian, S.Pd.',
    'PKn': 'Hani Maria Sopandi, S.H.',
    'IPS': 'Laila Sari, S.Ag.',
    'B. Arab': 'Ihsan Mauludi, S.Pd.',
    "Al-Qur'an Hadits": 'Sahlan Mubarok, S.Pd.I',
    'Kegiatan Keagamaan': 'Tim BK'
};

/* ═══ ICON MAP ═══ */
const IC = {
    'Matematika': 'fa-calculator',
    'IPA': 'fa-flask',
    'Fikih': 'fa-mosque',
    'SKI': 'fa-book-open',
    'B. Inggris': 'fa-language',
    'B. Indonesia': 'fa-pen-fancy',
    'Aqidah Akhlak': 'fa-hands-praying',
    'B. Sunda': 'fa-masks-theater',
    'PKn': 'fa-landmark',
    'IPS': 'fa-earth-asia',
    'B. Arab': 'fa-kaaba',
    "Al-Qur'an Hadits": 'fa-book-quran',
    'Kegiatan Keagamaan': 'fa-person-praying'
};

/* ═══ COLOR MAP ═══ */
const CL = {
    'Matematika': ['#6366f1', '#818cf8'],
    'IPA': ['#10b981', '#34d399'],
    'Fikih': ['#f59e0b', '#fbbf24'],
    'SKI': ['#8b5cf6', '#a78bfa'],
    'B. Inggris': ['#3b82f6', '#60a5fa'],
    'B. Indonesia': ['#ef4444', '#f87171'],
    'Aqidah Akhlak': ['#ec4899', '#f472b6'],
    'B. Sunda': ['#14b8a6', '#2dd4bf'],
    'PKn': ['#f97316', '#fb923c'],
    'IPS': ['#06b6d4', '#22d3ee'],
    'B. Arab': ['#84cc16', '#a3e635'],
    "Al-Qur'an Hadits": ['#8b5cf6', '#a78bfa'],
    'Kegiatan Keagamaan': ['#6366f1', '#818cf8']
};

/* ═══════════════════════════════════════════
   JADWAL BARU 2025-2026
   Sumber: jadwal baru.txt
   ═══════════════════════════════════════════ */
const SD = {
    senin: {
        subjects: [
            { name: 'Matematika', start: '08:00', end: '08:30' },
            { name: 'Matematika', start: '08:30', end: '09:00' },
            { type: 'break', start: '09:00', end: '09:30' },
            { name: 'IPA', start: '09:30', end: '10:00' },
            { name: 'IPA', start: '10:00', end: '10:30' },
            { name: 'B. Sunda', start: '10:30', end: '11:00' },
            { type: 'break', start: '11:00', end: '11:30' },
            { name: 'B. Sunda', start: '11:30', end: '12:00' }
        ],
        piket: {
            ketua: 'Fauzan Haidar Akram',
            anggota: ['Airra Nazwa', 'Devita Maharani', 'Fauzan Haidar Akram', 'Putri Fadhilah Sari', 'Muhammad Rizky Maulana', 'Moch Nabil Fauzi', 'M. Shohibul Wafa']
        }
    },
    selasa: {
        subjects: [
            { name: 'B. Arab', start: '08:00', end: '08:30' },
            { name: 'B. Arab', start: '08:30', end: '09:00' },
            { name: 'Aqidah Akhlak', start: '09:00', end: '09:30' },
            { type: 'break', start: '09:30', end: '10:00' },
            { name: 'Aqidah Akhlak', start: '10:00', end: '10:30' },
            { name: 'IPS', start: '10:30', end: '11:00' },
            { type: 'break', start: '11:00', end: '11:30' },
            { name: 'IPS', start: '11:30', end: '12:00' }
        ],
        piket: {
            ketua: 'Elsiana Putri Ramadhan',
            anggota: ['Zakia Nurfadilah', 'Muhammad Hafiz', 'Mellisa Trirahma Maulida', 'Fadil Nurohmat', 'Elsiana Putri Ramadhan', 'Rafkha Septa Sonjaya', 'Rayyan Azka Malik']
        }
    },
    rabu: {
        subjects: [
            { name: 'Fikih', start: '08:00', end: '08:30' },
            { name: 'Fikih', start: '08:30', end: '09:00' },
            { name: 'SKI', start: '09:00', end: '09:30' },
            { type: 'break', start: '09:30', end: '10:00' },
            { name: 'SKI', start: '10:00', end: '10:30' },
            { name: 'PKn', start: '10:30', end: '11:00' },
            { type: 'break', start: '11:00', end: '11:30' },
            { name: 'PKn', start: '11:30', end: '12:00' }
        ],
        piket: {
            ketua: 'Elsiana Putri Ramadhan',
            anggota: ['Muhammad Iqbal Maulana', 'Muhammad Siddik Safaat', 'Muhammad Naufal Fauzan', 'Nadia Putri', 'Luthfiyah Ulul Azmy', 'Sofa Rachmadani Kurnia Putri', 'Rayyan Azka Malik']
        }
    },
    kamis: {
        subjects: [
            { name: 'B. Indonesia', start: '08:00', end: '08:30' },
            { name: 'B. Indonesia', start: '08:30', end: '09:00' },
            { name: "Al-Qur'an Hadits", start: '09:00', end: '09:30' },
            { type: 'break', start: '09:30', end: '10:00' },
            { name: "Al-Qur'an Hadits", start: '10:00', end: '10:30' },
            { name: 'Kegiatan Keagamaan', start: '10:30', end: '11:00' },
            { type: 'break', start: '11:00', end: '11:30' },
            { name: 'Kegiatan Keagamaan', start: '11:30', end: '12:00' }
        ],
        piket: {
            ketua: 'Marissa Rajiyyah Sutanto',
            anggota: ['Dzubyan Shafiq Abdillah', 'Marissa Rajiyyah Sutanto', 'Nygita Aulia Novita', 'Nurmailani', 'Ar Rasyid Rangga Riandi', 'Attario Maulana']
        }
    },
    jumat: {
        subjects: [
            { name: 'B. Inggris', start: '08:00', end: '08:40' },
            { name: 'B. Inggris', start: '08:40', end: '09:20' },
            { type: 'break', start: '09:20', end: '09:40' },
            { name: 'Kegiatan Keagamaan', start: '09:40', end: '10:20' },
            { name: 'Kegiatan Keagamaan', start: '10:20', end: '11:00' }
        ],
        piket: {
            ketua: 'Dira Faturonman',
            anggota: ['Dira Faturonman', 'Mutiara Eldianati Yusuf', 'Meisya Siti Najlima Putri Sasongko', 'Muhamad Rizki Swaqi Bayumi', 'Wahid Anggian', 'Siti Azqia Nur Al Fiah', 'Clara Calista Putri Safa Anhal', 'Laesa Firzan Rampatik']
        }
    }
};

/* ═══════════════════════════════════════════
   DAFTAR SISWA — 37 ORANG
   Moch Alif di urutan ke-18 (index 17 cowok, posisi 8 cowok)
   ═══════════════════════════════════════════ */
const ST = {
    all: [
        'Ar Rasyid Rangga Riandi', 'Attario Maulana', 'Dzubyan Shafiq Abdillah', 'Fadil Nurohmat',
        'Fauzan Haidar Akram', 'Laesa Firzan Rampatik', 'M. Shohibul Wafa', 'Moch Alif',
        'Moch Nabil Fauzi', 'Muhamad Rizki Swaqi Bayumi', 'Muhammad Hafiz', 'Muhammad Iqbal Maulana',
        'Muhammad Naufal Fauzan', 'Muhammad Rizky Maulana', 'Muhammad Siddik Safaat', 'Rafkha Septa Sonjaya',
        'Rayyan Azka Malik', 'Wahid Anggian',
        'Airra Nazwa', 'Clara Calista Putri Safa Anhal', 'Devita Maharani', 'Dira Faturonman',
        'Elsiana Putri Ramadhan', 'Luthfiyah Ulul Azmy', 'Marissa Rajiyyah Sutanto', 'Marsa Wulandari',
        'Meisya Siti Najlima Putri Sasongko', 'Mellisa Trirahma Maulida', 'Mutiara Eldianati Yusuf',
        'Nadia Putri', 'Nayla Rizki Kamalia Haq', 'Nurmailani', 'Nygita Aulia Novita',
        'Putri Fadhilah Sari', 'Siti Azqia Nur Al Fiah', 'Sofa Rachmadani Kurnia Putri', 'Zakia Nurfadilah'
    ],
    cowo: [
        'Ar Rasyid Rangga Riandi', 'Attario Maulana', 'Dzubyan Shafiq Abdillah', 'Fadil Nurohmat',
        'Fauzan Haidar Akram', 'Laesa Firzan Rampatik', 'M. Shohibul Wafa', 'Moch Alif',
        'Moch Nabil Fauzi', 'Muhamad Rizki Swaqi Bayumi', 'Muhammad Hafiz', 'Muhammad Iqbal Maulana',
        'Muhammad Naufal Fauzan', 'Muhammad Rizky Maulana', 'Muhammad Siddik Safaat', 'Rafkha Septa Sonjaya',
        'Rayyan Azka Malik', 'Wahid Anggian'
    ],
    cewe: [
        'Airra Nazwa', 'Clara Calista Putri Safa Anhal', 'Devita Maharani', 'Dira Faturonman',
        'Elsiana Putri Ramadhan', 'Luthfiyah Ulul Azmy', 'Marissa Rajiyyah Sutanto', 'Marsa Wulandari',
        'Meisya Siti Najlima Putri Sasongko', 'Mellisa Trirahma Maulida', 'Mutiara Eldianati Yusuf',
        'Nadia Putri', 'Nayla Rizki Kamalia Haq', 'Nurmailani', 'Nygita Aulia Novita',
        'Putri Fadhilah Sari', 'Siti Azqia Nur Al Fiah', 'Sofa Rachmadani Kurnia Putri', 'Zakia Nurfadilah'
    ]
};

const TOTAL_SISWA = ST.all.length; // 37

/* ═══ ABSEN COLOR CONFIG ═══ */
const AB_COLORS = {
    kehadiran: { gradient: 'linear-gradient(135deg,#3b82f6,#2563eb)', icon: 'fa-user-check', title: 'ABSEN KEHADIRAN' },
    dhuha: { gradient: 'linear-gradient(135deg,#f59e0b,#d97706)', icon: 'fa-sun', title: 'ABSEN SOLAT DHUHA' },
    keagamaan: { gradient: 'linear-gradient(135deg,#8b5cf6,#7c3aed)', icon: 'fa-mosque', title: 'ABSEN KEAGAMAAN' },
    wajib: { gradient: 'linear-gradient(135deg,#10b981,#059669)', icon: 'fa-pray', title: 'ABSEN SOLAT WAJIB' },
    telat: { gradient: 'linear-gradient(135deg,#ef4444,#dc2626)', icon: 'fa-clock', title: 'ABSEN TELAT' }
};

/* ═══ STATE VARIABLES ═══ */
let curDay = null;
let curPiket = null;
let editTI = null;
let prevDig = {};
let tgsData = JSON.parse(localStorage.getItem('tgs9')) || { senin: [], selasa: [], rabu: [], kamis: [], jumat: [] };
let cfg = JSON.parse(localStorage.getItem('cfg9')) || {
    theme: 'cyber', mode: 'default', ff: 'inter', fs: 'normal',
    particles: true, scanline: false, grid: false, sounds: true,
    animations: true, cs: 'glass', radius: 'round'
};
let snd = true;
let pomo = { on: false, mode: 'focus', left: 25 * 60, total: 25 * 60, sess: 0, mins: 0, iv: null };
let pickF = 'all';
let pickH = [];
let picking = false;
let curAbType = null;
let abData = {};

function loadAbData() {
    try { abData = JSON.parse(localStorage.getItem('abData9')) || {}; }
    catch (e) { abData = {}; }
}
function saveAbData() { localStorage.setItem('abData9', JSON.stringify(abData)); }


/* ═══════════════════════════════════════════
   SOUND SYSTEM
   ═══════════════════════════════════════════ */
let actx;
function gC() {
    if (!actx) actx = new (AudioContext || webkitAudioContext)();
    return actx;
}
function tn(f, d, t, v) {
    t = t || 'sine'; v = v || 0.1;
    if (!snd || !cfg.sounds) return;
    try {
        var c = gC(), o = c.createOscillator(), g = c.createGain();
        o.connect(g); g.connect(c.destination); o.type = t;
        o.frequency.setValueAtTime(f, c.currentTime);
        g.gain.setValueAtTime(v, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + d);
        o.start(); o.stop(c.currentTime + d);
    } catch (e) { }
}
function playClick() { tn(800, 0.05); tn(1200, 0.03, 'sine', 0.04); }
function playOk() { tn(523, 0.1); setTimeout(function () { tn(659, 0.1); }, 80); setTimeout(function () { tn(784, 0.15); }, 160); }
function playErr() { tn(200, 0.12, 'sawtooth', 0.06); }
function tgSound() {
    snd = !snd;
    document.getElementById('sndBtn').classList.toggle('muted', !snd);
    document.getElementById('sndIco').className = snd ? 'fas fa-volume-up' : 'fas fa-volume-mute';
    if (snd) playClick();
}


/* ═══════════════════════════════════════════
   GALAXY LOADER (THREE.JS)
   ═══════════════════════════════════════════ */
let galaxyReady = false;
function initGalaxy() {
    var container = document.getElementById('galaxy-container');
    if (!container) return;

    var scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020205, 0.0008);
    var camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 5000);
    camera.position.z = 1000;
    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(innerWidth, innerHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    var al = new THREE.AmbientLight(0x1a1a2e, 0.4); scene.add(al);
    var pl = new THREE.PointLight(0x8b5cf6, 2, 3000); pl.position.set(500, 400, 500); scene.add(pl);
    var cl = new THREE.PointLight(0x22d3ee, 2, 3000); cl.position.set(-500, -400, 500); scene.add(cl);

    // Stars
    var sg = new THREE.BufferGeometry(), sc = 12000, sp = new Float32Array(sc * 3), sclr = new Float32Array(sc * 3);
    for (var i = 0; i < sc; i++) {
        var i3 = i * 3, r = 500 + Math.random() * 1800, t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1);
        sp[i3] = r * Math.sin(p) * Math.cos(t); sp[i3 + 1] = r * Math.sin(p) * Math.sin(t); sp[i3 + 2] = r * Math.cos(p);
        var c = new THREE.Color(), rn = Math.random();
        if (rn < .3) c.setHex(0xffffff); else if (rn < .5) c.setHex(0x22d3ee); else if (rn < .7) c.setHex(0xc084fc); else c.setHex(0x60a5fa);
        sclr[i3] = c.r; sclr[i3 + 1] = c.g; sclr[i3 + 2] = c.b;
    }
    sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    sg.setAttribute('color', new THREE.BufferAttribute(sclr, 3));
    var sm = new THREE.PointsMaterial({ size: 2, vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending });
    var sf = new THREE.Points(sg, sm); scene.add(sf);

    // Core
    var cg = new THREE.BufferGeometry(), cc = 4000, cp = new Float32Array(cc * 3), ccl = new Float32Array(cc * 3);
    for (var i = 0; i < cc; i++) {
        var i3 = i * 3, r = Math.random() * 350, t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1);
        cp[i3] = r * Math.sin(p) * Math.cos(t); cp[i3 + 1] = r * Math.sin(p) * Math.sin(t) * .3; cp[i3 + 2] = r * Math.cos(p);
        var c = new THREE.Color(); c.setHSL(.75, 1, .5 + Math.random() * .5);
        ccl[i3] = c.r; ccl[i3 + 1] = c.g; ccl[i3 + 2] = c.b;
    }
    cg.setAttribute('position', new THREE.BufferAttribute(cp, 3));
    cg.setAttribute('color', new THREE.BufferAttribute(ccl, 3));
    var cm = new THREE.PointsMaterial({ size: 3.5, vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending });
    var gc = new THREE.Points(cg, cm); scene.add(gc);

    // Spiral
    var spg = new THREE.BufferGeometry(), spc = 6000, spp = new Float32Array(spc * 3), spcc = new Float32Array(spc * 3);
    for (var i = 0; i < spc; i++) {
        var i3 = i * 3, r = 150 + Math.random() * 900, spin = r * .01, branch = (i % 4) * ((Math.PI * 2) / 4), spread = (Math.random() - .5) * 120;
        spp[i3] = Math.cos(branch + spin) * r + spread; spp[i3 + 1] = (Math.random() - .5) * 60; spp[i3 + 2] = Math.sin(branch + spin) * r + spread;
        var c = new THREE.Color(); c.setHSL(.6 + (r / 1000) * .2, .9, .4 + Math.random() * .4);
        spcc[i3] = c.r; spcc[i3 + 1] = c.g; spcc[i3 + 2] = c.b;
    }
    spg.setAttribute('position', new THREE.BufferAttribute(spp, 3));
    spg.setAttribute('color', new THREE.BufferAttribute(spcc, 3));
    var spm = new THREE.PointsMaterial({ size: 3, vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending });
    var sa = new THREE.Points(spg, spm); sa.rotation.x = Math.PI / 2.5; scene.add(sa);

    // Planets
    var pg = new THREE.Group();
    var p1g = new THREE.SphereGeometry(80, 64, 64);
    var p1m = new THREE.MeshStandardMaterial({ color: 0x7c3aed, emissive: 0x5b21b6, emissiveIntensity: .2, roughness: .6, metalness: .1 });
    var p1 = new THREE.Mesh(p1g, p1m); p1.position.set(-600, 150, -400); p1.scale.setScalar(0); pg.add(p1);
    var rg = new THREE.RingGeometry(100, 140, 64);
    var rm = new THREE.MeshBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0, side: THREE.DoubleSide });
    var ring = new THREE.Mesh(rg, rm); ring.position.copy(p1.position); ring.rotation.x = Math.PI / 2.5; pg.add(ring);
    var p2g = new THREE.SphereGeometry(60, 64, 64);
    var p2m = new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x155e75, emissiveIntensity: .3, roughness: .4, metalness: .2 });
    var p2 = new THREE.Mesh(p2g, p2m); p2.position.set(700, -200, -500); p2.scale.setScalar(0); pg.add(p2);
    var p3g = new THREE.SphereGeometry(50, 64, 64);
    var p3m = new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0x991b1b, emissiveIntensity: .15, roughness: .7 });
    var p3 = new THREE.Mesh(p3g, p3m); p3.position.set(400, 300, -700); p3.scale.setScalar(0); pg.add(p3);
    var mg = new THREE.SphereGeometry(20, 32, 32);
    var mm = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: .9 });
    var moon = new THREE.Mesh(mg, mm); moon.position.set(-350, 50, -200); moon.scale.setScalar(0); pg.add(moon);
    scene.add(pg);

    // Dust
    var dg = new THREE.BufferGeometry(), dc = 2500, dp = new Float32Array(dc * 3);
    for (var i = 0; i < dc; i++) {
        var i3 = i * 3;
        dp[i3] = (Math.random() - .5) * 2500; dp[i3 + 1] = (Math.random() - .5) * 1200; dp[i3 + 2] = (Math.random() - .5) * 1500;
    }
    dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
    var dm = new THREE.PointsMaterial({ color: 0x8b5cf6, size: 2, transparent: true, opacity: 0, blending: THREE.AdditiveBlending });
    var dust = new THREE.Points(dg, dm); scene.add(dust);

    // GSAP Timeline
    var tl = gsap.timeline();
    tl.to(cm, { opacity: .9, duration: 2, ease: "power2.out" })
        .to(pl, { intensity: 2, duration: 2, ease: "power2.out" }, 0)
        .to(cl, { intensity: 2, duration: 2, ease: "power2.out" }, .5);
    tl.to(spm, { opacity: .8, duration: 2.5, ease: "power2.out" }, 1.5);
    tl.to(sm, { opacity: .9, duration: 3, ease: "power2.out" }, 2);
    tl.to(dm, { opacity: .4, duration: 2, ease: "power2.out" }, 3);
    tl.to(p1.scale, { x: 1, y: 1, z: 1, duration: 2, ease: "expo.out" }, 3.5)
        .to(p1m, { emissiveIntensity: .4, duration: 1.5 }, 3.5)
        .to(rm, { opacity: .6, duration: 1 }, 4);
    tl.to(p2.scale, { x: 1, y: 1, z: 1, duration: 2, ease: "expo.out" }, 4)
        .to(p2m, { emissiveIntensity: .5, duration: 1.5 }, 4);
    tl.to(p3.scale, { x: 1, y: 1, z: 1, duration: 2, ease: "expo.out" }, 4.5)
        .to(p3m, { emissiveIntensity: .3, duration: 1.5 }, 4.5);
    tl.to(moon.scale, { x: 1, y: 1, z: 1, duration: 2, ease: "expo.out" }, 5);
    tl.to('#galaxyTitle', { opacity: 1, scale: 1, filter: "blur(0px)", duration: 3, ease: "expo.out" }, 2)
        .to('#galaxyAura', { opacity: 1, duration: 2, ease: "power2.out" }, 2.5)
        .to('#galaxyRing', { opacity: 1, scale: 1, duration: 2.5, ease: "expo.out" }, 3);

    var time = 0;
    function animate() {
        requestAnimationFrame(animate);
        time += .0005;
        gc.rotation.y -= .0003; sa.rotation.z += .0002; sf.rotation.y += .0001; dust.rotation.y -= .0001;
        p1.rotation.y += .001; ring.rotation.z += .0005; p2.rotation.y += .002; p3.rotation.y += .0015;
        var or = 280;
        moon.position.x = p1.position.x + Math.cos(time * 1.2) * or;
        moon.position.z = p1.position.z + Math.sin(time * 1.2) * or;
        moon.position.y = p1.position.y + Math.sin(time * .5) * 50;
        camera.position.x += (Math.sin(time * .5) * 15 - camera.position.x) * .005;
        camera.position.y += (Math.cos(time * .3) * 10 - camera.position.y) * .005;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
    }
    animate();

    document.addEventListener('mousemove', function (e) {
        var y = (e.clientY / innerHeight - .5) * 2;
        gsap.to(sa.rotation, { x: Math.PI / 2.5 + y * .08, duration: 3, ease: "power2.out" });
    });
    addEventListener('resize', function () {
        camera.aspect = innerWidth / innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(innerWidth, innerHeight);
    });
    galaxyReady = true;
}


/* ═══════════════════════════════════════════
   INIT
   ═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function () {
    applyCfg();
    loadAbData();
    initGalaxy();

    // Loading progress
    var p = 0;
    var fill = document.getElementById('galaxyFill');
    var pct = document.getElementById('galaxyPct');
    function step() {
        p += Math.random() * 15 + 8;
        if (p >= 100) p = 100;
        fill.style.width = p + '%';
        pct.textContent = Math.round(p) + '%';
        if (p < 100) setTimeout(step, 250 + Math.random() * 150);
        else setTimeout(finishLoad, 800);
    }
    setTimeout(step, 1500);

    setInterval(updateClock, 1000);
    updateClock();
    updateLesson();
    setInterval(updateLesson, 1000);
    initParticles();
    initScroll();
    markToday();
    fillDayInfo();
    fillStats();

    var gatePw = document.getElementById('gatePw');
    if (gatePw) {
        gatePw.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') checkGate();
        });
    }

    var hc = document.getElementById('heroCard');
    if (hc) {
        hc.addEventListener('mousemove', function (e) {
            var r = hc.getBoundingClientRect();
            var x = (e.clientX - r.left) / r.width - .5;
            var y = (e.clientY - r.top) / r.height - .5;
            hc.style.transform = 'perspective(800px) rotateY(' + (x * 4) + 'deg) rotateX(' + (-y * 4) + 'deg)';
        });
        hc.addEventListener('mouseleave', function () {
            hc.style.transform = '';
        });
    }
});

function finishLoad() {
    document.getElementById('loader').classList.add('done');
    setTimeout(function () { document.getElementById('loader').style.display = 'none'; }, 800);
    document.getElementById('app').classList.add('vis');
    playOk();
    document.querySelectorAll('.anim-in').forEach(function (el, i) {
        setTimeout(function () { el.classList.add('v'); }, i * 60);
    });
}

function applyCfg() {
    var b = document.body;
    b.setAttribute('data-theme', cfg.theme);
    b.setAttribute('data-mode', cfg.mode);
    b.setAttribute('data-ff', cfg.ff);
    b.setAttribute('data-fs', cfg.fs || 'normal');
    b.setAttribute('data-cs', cfg.cs || 'glass');
    b.setAttribute('data-radius', cfg.radius || 'round');
    snd = cfg.sounds !== false;
    var gridOv = document.getElementById('gridOv');
    if (gridOv) gridOv.classList.toggle('on', !!cfg.grid);
    var scanOv = document.getElementById('scanOv');
    if (scanOv) scanOv.classList.toggle('on', !!cfg.scanline);
}

function saveCfg() { localStorage.setItem('cfg9', JSON.stringify(cfg)); }


/* ═══════════════════════════════════════════
   PARTICLES
   ═══════════════════════════════════════════ */
function initParticles() {
    var c = document.getElementById('particleCanvas');
    var ctx = c.getContext('2d');
    var ps = [];

    function rs() { c.width = innerWidth; c.height = innerHeight; }
    addEventListener('resize', rs); rs();

    function P() {
        this.x = Math.random() * c.width;
        this.y = Math.random() * c.height;
        this.s = Math.random() * 1.5 + .5;
        this.vx = (Math.random() - .5) * .25;
        this.vy = (Math.random() - .5) * .25;
        this.o = Math.random() * .3 + .1;
        this.ph = Math.random() * 6.28;
    }
    P.prototype.update = function () {
        this.x += this.vx; this.y += this.vy; this.ph += .02;
        if (this.x < 0 || this.x > c.width) this.vx *= -1;
        if (this.y < 0 || this.y > c.height) this.vy *= -1;
    };
    P.prototype.draw = function () {
        var rgb = getComputedStyle(document.documentElement).getPropertyValue('--pr').trim();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.s, 0, 6.28);
        ctx.fillStyle = 'rgba(' + rgb + ',' + (this.o + Math.sin(this.ph) * .08) + ')';
        ctx.fill();
    };

    function init() {
        ps = [];
        var count = Math.min(40, Math.floor(c.width * c.height / 30000));
        for (var i = 0; i < count; i++) ps.push(new P());
    }

    function draw() {
        ctx.clearRect(0, 0, c.width, c.height);
        if (cfg.particles !== false) {
            var rgb = getComputedStyle(document.documentElement).getPropertyValue('--pr').trim();
            for (var i = 0; i < ps.length; i++) { ps[i].update(); ps[i].draw(); }
            for (var i = 0; i < ps.length; i++) {
                for (var j = i + 1; j < ps.length; j++) {
                    var dx = ps[i].x - ps[j].x, dy = ps[i].y - ps[j].y;
                    var d = Math.sqrt(dx * dx + dy * dy);
                    if (d < 90) {
                        ctx.beginPath();
                        ctx.strokeStyle = 'rgba(' + rgb + ',' + (.03 * (1 - d / 90)) + ')';
                        ctx.lineWidth = .5;
                        ctx.moveTo(ps[i].x, ps[i].y);
                        ctx.lineTo(ps[j].x, ps[j].y);
                        ctx.stroke();
                    }
                }
            }
        }
        requestAnimationFrame(draw);
    }
    init(); draw();
    addEventListener('resize', init);
}

function initScroll() {
    addEventListener('scroll', function () {
        var s = scrollY, h = document.documentElement.scrollHeight - innerHeight;
        document.getElementById('scrollProg').style.width = (h > 0 ? (s / h) * 100 : 0) + '%';
    });
}


/* ═══════════════════════════════════════════
   CLOCK
   ═══════════════════════════════════════════ */
function updateClock() {
    var n = new Date();
    var h = String(n.getHours()).padStart(2, '0');
    var m = String(n.getMinutes()).padStart(2, '0');
    var s = String(n.getSeconds()).padStart(2, '0');
    var d = { h1: h[0], h2: h[1], m1: m[0], m2: m[1] };

    Object.keys(d).forEach(function (k) {
        var el = document.getElementById(k);
        if (el && d[k] !== prevDig[k]) {
            el.textContent = d[k];
            el.classList.remove('flip');
            void el.offsetWidth;
            el.classList.add('flip');
        }
    });
    prevDig = { h1: d.h1, h2: d.h2, m1: d.m1, m2: d.m2 };
    document.getElementById('sec').textContent = s;

    var dn = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    var mn = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    document.getElementById('dateStr').textContent = dn[n.getDay()] + ', ' + n.getDate() + ' ' + mn[n.getMonth()] + ' ' + n.getFullYear();
}

function markToday() {
    var d = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'][new Date().getDay()];
    document.querySelectorAll('.dy').forEach(function (c) {
        if (c.dataset.d === d) c.classList.add('today');
    });
}

function fillDayInfo() {
    Object.keys(SD).forEach(function (day) {
        var u = [];
        SD[day].subjects.forEach(function (s) {
            if (!s.type && u.indexOf(s.name) === -1) u.push(s.name);
        });
        var el = document.getElementById('d' + cap(day));
        if (el) el.textContent = u.join(' • ');
    });
}

function fillStats() {
    var d = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'][new Date().getDay()];
    var count = 0;
    if (SD[d]) {
        var seen = [];
        SD[d].subjects.forEach(function (s) {
            if (!s.type && seen.indexOf(s.name) === -1) { seen.push(s.name); count++; }
        });
    }
    document.getElementById('stMapel').textContent = count;
}


/* ═══════════════════════════════════════════
   LESSON TRACKER
   ═══════════════════════════════════════════ */
function pt(s) {
    var parts = s.split(':');
    return parseInt(parts[0]) * 60 + parseInt(parts[1]);
}

function updateLesson() {
    var n = new Date();
    var dn = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'][n.getDay()];

    if (dn === 'minggu' || dn === 'sabtu') { rNL('Akhir Pekan 🎉'); return; }

    var ds = SD[dn];
    if (!ds) { rNL('Tidak Ada Jadwal'); return; }

    var ct = n.getHours() * 60 + n.getMinutes();
    var cs = n.getSeconds();
    var cur = null, nxt = null, brk = false;

    for (var i = 0; i < ds.subjects.length; i++) {
        var s = ds.subjects[i];
        var st = pt(s.start), en = pt(s.end);
        if (ct >= st && ct < en) {
            cur = { name: s.name, type: s.type, start: s.start, end: s.end, st: st, en: en };
            brk = s.type === 'break';
            break;
        }
        if (ct < st && !nxt) nxt = s;
    }

    if (ct < pt(ds.subjects[0].start)) {
        var m = pt(ds.subjects[0].start) - ct;
        rNL('Mulai Dalam ' + (Math.floor(m / 60) > 0 ? Math.floor(m / 60) + 'j ' : '') + (m % 60) + 'm');
        return;
    }

    if (ct >= pt(ds.subjects[ds.subjects.length - 1].end)) {
        rNL('Selesai 🎉');
        return;
    }

    if (cur) {
        var rm = cur.en - ct - 1;
        var rs = 60 - cs;
        var tot = cur.en - cur.st;
        var el = ct - cur.st;
        rL({
            name: brk ? 'Istirahat ☕' : cur.name,
            brk: brk,
            rm: rm,
            rs: rs,
            pr: (el / tot) * 100,
            teacher: brk ? null : T[cur.name]
        });
    } else if (nxt) {
        var nm = pt(nxt.start) - ct;
        rNL('Jeda — ' + (nxt.type === 'break' ? 'Istirahat' : nxt.name) + ' ' + nm + 'm');
    }
}

function rL(d) {
    var c = document.getElementById('lessonBox');
    var t = d.rm >= 0 ? String(d.rm).padStart(2, '0') + ':' + String(d.rs).padStart(2, '0') : '00:00';
    c.className = 'lesson-box' + (d.brk ? ' brk' : '');
    c.innerHTML = '<div class="lb-glow"></div><div class="lb-body">' +
        '<div class="lb-label">' + (d.brk ? 'Sedang' : 'Sekarang') + '</div>' +
        '<div class="lb-name">' + d.name + '</div>' +
        (d.teacher ? '<div class="lb-tchr">' + d.teacher + '</div>' : '') +
        '<div class="lb-timer">' + t + '</div>' +
        '<div class="lb-prog"><div class="lb-prog-bar" style="width:' + Math.min(100, Math.max(0, d.pr)) + '%"></div></div>' +
        '</div>';
}

function rNL(m) {
    var c = document.getElementById('lessonBox');
    c.className = 'lesson-box idle';
    c.innerHTML = '<div class="lb-glow"></div><div class="lb-body"><div class="lb-label">Status</div><div class="lb-name">' + m + '</div></div>';
}


/* ═══════════════════════════════════════════
   SCHEDULE VIEW
   ═══════════════════════════════════════════ */
function selDay(day) {
    playClick(); curDay = day;
    document.getElementById('daySection').style.display = 'none';
    var sv = document.getElementById('schedView');
    sv.classList.add('show');
    document.getElementById('svT').textContent = 'Jadwal ' + cap(day);
    var u = [];
    SD[day].subjects.forEach(function (s) {
        if (!s.type && u.indexOf(s.name) === -1) u.push(s.name);
    });
    document.getElementById('svS').textContent = u.length + ' mapel';
    rSch(day);
}

function backDays() {
    playClick();
    document.getElementById('schedView').classList.remove('show');
    document.getElementById('daySection').style.display = 'block';
}

function rSch(day) {
    var d = SD[day], c = document.getElementById('tlContent');
    c.innerHTML = '';
    d.subjects.forEach(function (s, i) {
        if (s.type === 'break') {
            c.innerHTML += '<div class="tl brk" style="animation-delay:' + (i * .04) + 's">' +
                '<div class="tl-d"></div>' +
                '<div class="brk-in"><i class="fas fa-mug-hot"></i> Istirahat ' + s.start + '-' + s.end + '</div></div>';
        } else {
            var a = isCur(s);
            var ic = IC[s.name] || 'fa-book';
            var cl = CL[s.name] || ['#6366f1', '#818cf8'];
            c.innerHTML += '<div class="tl' + (a ? ' act' : '') + '" style="animation-delay:' + (i * .04) + 's">' +
                '<div class="tl-d"></div>' +
                '<div class="sc' + (a ? ' act' : '') + '">' +
                '<div class="sc-i" style="background:linear-gradient(135deg,' + cl[0] + ',' + cl[1] + ')"><i class="fas ' + ic + '"></i></div>' +
                '<div style="flex:1"><div class="sc-n">' + s.name + '</div><div class="sc-tc">' + (T[s.name] || '-') + '</div></div>' +
                '<div><div class="sc-tm">' + s.start + '</div><div class="sc-te">' + s.end + '</div></div>' +
                '</div></div>';
        }
    });
}

function isCur(s) {
    if (s.type === 'break') return false;
    var ct = new Date(), m = ct.getHours() * 60 + ct.getMinutes();
    return m >= pt(s.start) && m < pt(s.end);
}


/* ═══════════════════════════════════════════
   PIKET
   ═══════════════════════════════════════════ */
function selPiket(day) {
    playClick(); curPiket = day;
    document.querySelectorAll('#piketChips .chip').forEach(function (b) { b.classList.remove('active'); });
    if (event && event.target) event.target.classList.add('active');
    document.getElementById('piketBody').classList.add('show');
    var d = SD[day];
    document.getElementById('kName').textContent = d.piket.ketua;
    document.getElementById('kDay').textContent = 'Hari ' + cap(day);
    rPk(day); rTgs(day);
}

function rPk(day) {
    var d = SD[day], g = document.getElementById('agGrid');
    g.innerHTML = '';
    var n = 1;
    d.piket.anggota.forEach(function (nm) {
        if (nm !== d.piket.ketua) {
            g.innerHTML += '<div class="ag"><div class="ag-n">' + n + '</div><div class="ag-nm">' + nm + '</div></div>';
            n++;
        }
    });
}

function rTgs(day) {
    var l = document.getElementById('tgsList');
    var e = document.getElementById('tgsEmpty');
    var it = tgsData[day] || [];
    if (!it.length) {
        l.innerHTML = '';
        e.style.display = 'block';
    } else {
        e.style.display = 'none';
        l.innerHTML = it.map(function (t, i) {
            return '<div class="tg-item"><div class="tg-n">' + (i + 1) + '</div><div class="tg-tx">' + esc(t) + '</div>' +
                '<div class="tg-acts"><button class="tg-a e" onclick="editTgs(' + i + ')"><i class="fas fa-edit"></i></button>' +
                '<button class="tg-a d" onclick="delTgs(' + i + ')"><i class="fas fa-trash"></i></button></div></div>';
        }).join('');
    }
}

function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
function showTI() { playClick(); editTI = null; document.getElementById('tgsTA').value = ''; document.getElementById('tgsInput').classList.add('show'); document.getElementById('tgsTA').focus(); }
function hideTI() { document.getElementById('tgsInput').classList.remove('show'); }

function saveTgs() {
    var t = document.getElementById('tgsTA').value.trim();
    if (!t || !curPiket) return;
    if (editTI !== null) tgsData[curPiket][editTI] = t;
    else tgsData[curPiket].push(t);
    localStorage.setItem('tgs9', JSON.stringify(tgsData));
    hideTI(); rTgs(curPiket); playOk(); toast('Tugas disimpan!');
}

function editTgs(i) { playClick(); editTI = i; document.getElementById('tgsTA').value = tgsData[curPiket][i]; document.getElementById('tgsInput').classList.add('show'); document.getElementById('tgsTA').focus(); }

function delTgs(i) {
    playErr();
    if (confirm('Hapus?')) {
        tgsData[curPiket].splice(i, 1);
        localStorage.setItem('tgs9', JSON.stringify(tgsData));
        rTgs(curPiket);
    }
}


/* ═══════════════════════════════════════════
   BOTTOM SHEETS
   ═══════════════════════════════════════════ */
function openSheet(id) {
    playClick();
    document.getElementById(id + 'Ov').classList.add('open');
    document.getElementById(id + 'Sh').classList.add('open');
    if (id === 'absen') {
        document.getElementById('abMenu').style.display = 'flex';
        document.getElementById('abDetail').style.display = 'none';
    }
}

function closeSheet(id) {
    document.getElementById(id + 'Ov').classList.remove('open');
    document.getElementById(id + 'Sh').classList.remove('open');
}


/* ═══════════════════════════════════════════
   POMODORO
   ═══════════════════════════════════════════ */
function pMode(m) {
    playClick(); pomo.mode = m; pomo.on = false; clearInterval(pomo.iv);
    var t = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };
    pomo.left = t[m]; pomo.total = t[m];
    document.getElementById('pIco').className = 'fas fa-play';
    document.querySelectorAll('.pm').forEach(function (b) { b.classList.toggle('active', b.dataset.m === m); });
    updP();
}

function pToggle() {
    playClick();
    if (pomo.on) {
        pomo.on = false; clearInterval(pomo.iv);
        document.getElementById('pIco').className = 'fas fa-play';
    } else {
        pomo.on = true;
        document.getElementById('pIco').className = 'fas fa-pause';
        pomo.iv = setInterval(function () {
            if (pomo.left <= 0) {
                clearInterval(pomo.iv); pomo.on = false;
                document.getElementById('pIco').className = 'fas fa-play';
                if (pomo.mode === 'focus') {
                    pomo.sess++; pomo.mins += pomo.total / 60;
                    document.getElementById('pSess').textContent = pomo.sess;
                    document.getElementById('pMin').textContent = Math.round(pomo.mins) + 'm';
                }
                tn(880, .2); tn(1100, .15); confetti();
                return;
            }
            pomo.left--; updP();
        }, 1000);
    }
}

function pReset() {
    playClick(); pomo.on = false; clearInterval(pomo.iv);
    var t = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };
    pomo.left = t[pomo.mode]; pomo.total = t[pomo.mode];
    document.getElementById('pIco').className = 'fas fa-play';
    updP();
}

function pSkip() { pomo.left = 0; }

function updP() {
    var m = Math.floor(pomo.left / 60), s = pomo.left % 60;
    document.getElementById('pTime').textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    document.getElementById('pLbl').textContent = { focus: 'FOKUS', short: 'ISTIRAHAT', long: 'ISTIRAHAT PANJANG' }[pomo.mode];
    var r = document.getElementById('prFill');
    if (r) r.style.strokeDashoffset = 553 * (1 - (pomo.left / pomo.total));
}


/* ═══════════════════════════════════════════
   RANDOM PICKER
   ═══════════════════════════════════════════ */
function setPF(f) {
    playClick(); pickF = f;
    document.querySelectorAll('#pickSh .chip').forEach(function (b) { b.classList.toggle('active', b.dataset.f === f); });
}

function doSpin() {
    if (picking) return;
    playClick();
    var pool = (ST[pickF] || ST.all).filter(function (n) {
        var excl = document.getElementById('pkExcl');
        return !excl || !excl.checked || pickH.indexOf(n) === -1;
    });
    if (!pool.length) {
        document.getElementById('pkSlot').innerHTML = '<div class="pk-ph">Semua sudah!</div>';
        playErr(); return;
    }
    picking = true;
    document.getElementById('spinBtn').classList.add('spinning');
    document.getElementById('pkResult').style.display = 'none';
    var sl = document.getElementById('pkSlot');
    var ct = 0, tot = 18 + Math.floor(Math.random() * 8);
    var iv = setInterval(function () {
        sl.innerHTML = '<div class="pk-name">' + pool[Math.floor(Math.random() * pool.length)] + '</div>';
        tn(500 + Math.random() * 400, .02);
        ct++;
        if (ct >= tot) {
            clearInterval(iv);
            var w = pool[Math.floor(Math.random() * pool.length)];
            sl.innerHTML = '<div class="pk-name" style="color:var(--p)">' + w + '</div>';
            pickH.unshift(w);
            setTimeout(function () {
                document.getElementById('pkResult').style.display = 'block';
                document.getElementById('pkResult').className = 'pk-result show';
                document.getElementById('pkRN').textContent = w;
                tn(523, .1); setTimeout(function () { tn(784, .1); }, 100); setTimeout(function () { tn(1047, .2); }, 200);
                confetti(); rPH();
                document.getElementById('spinBtn').classList.remove('spinning');
                picking = false;
            }, 250);
        }
    }, 70 + ct * 6);
}

function rPH() {
    var l = document.getElementById('pkHist');
    if (!pickH.length) { l.innerHTML = '<div class="empty-s">Belum ada</div>'; return; }
    l.innerHTML = pickH.map(function (n, i) {
        return '<div class="ph-i"><div class="ph-n">' + (i + 1) + '</div><div class="ph-nm">' + n + '</div></div>';
    }).join('');
}

function clearPH() {
    playClick(); pickH = []; rPH();
    document.getElementById('pkSlot').innerHTML = '<div class="pk-ph">Tekan SPIN!</div>';
    document.getElementById('pkResult').style.display = 'none';
}

function confetti() {
    var c = document.getElementById('confettiCanvas'), ctx = c.getContext('2d');
    c.width = innerWidth; c.height = innerHeight;
    var ps = [], cols = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#8b5cf6', '#ef4444'];
    for (var i = 0; i < 60; i++) {
        ps.push({
            x: innerWidth / 2 + (Math.random() - .5) * 180, y: innerHeight / 2,
            vx: (Math.random() - .5) * 10, vy: Math.random() * -10 - 3,
            s: Math.random() * 5 + 2, c: cols[Math.floor(Math.random() * cols.length)],
            r: Math.random() * 360, rv: (Math.random() - .5) * 8, l: 1
        });
    }
    function a() {
        ctx.clearRect(0, 0, c.width, c.height);
        var alive = false;
        ps.forEach(function (p) {
            if (p.l <= 0) return;
            alive = true;
            p.x += p.vx; p.y += p.vy; p.vy += .25; p.r += p.rv; p.l -= .015; p.vx *= .99;
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r * Math.PI / 180);
            ctx.globalAlpha = p.l; ctx.fillStyle = p.c;
            ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s); ctx.restore();
        });
        if (alive) requestAnimationFrame(a);
        else ctx.clearRect(0, 0, c.width, c.height);
    }
    a();
}


/* ═══════════════════════════════════════════
   ABSEN SYSTEM
   ═══════════════════════════════════════════ */
function getDateStr() {
    var n = new Date();
    var dn = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    var mn = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    return dn[n.getDay()] + ', ' + n.getDate() + ' ' + mn[n.getMonth()] + ' ' + n.getFullYear();
}

function openAbsenType(type) {
    playClick(); curAbType = type;
    document.getElementById('abMenu').style.display = 'none';
    document.getElementById('abDetail').style.display = 'block';
    var c = AB_COLORS[type];
    document.getElementById('abDetailTitle').textContent = c.title;
    document.getElementById('abInfoDate').textContent = getDateStr();
    document.getElementById('abInfoTotal').textContent = TOTAL_SISWA;
    var hc = document.getElementById('abHeaderCard');
    hc.style.background = c.gradient;
    document.getElementById('abHcIcon').innerHTML = '<i class="fas ' + c.icon + '"></i>';
    document.getElementById('abHcTitle').textContent = c.title;
    renderAbsenTable();
}

function backAbMenu() {
    playClick();
    document.getElementById('abMenu').style.display = 'flex';
    document.getElementById('abDetail').style.display = 'none';
}

function abKey(type, name, sub) {
    return type + '_' + (sub ? sub + '_' : '') + name;
}

function setAbStatus(idx, name, status, type, sub) {
    var key = abKey(type, name, sub);
    if (abData[key] === status) delete abData[key];
    else abData[key] = status;
    saveAbData(); renderAbsenTable(); playClick();
}

function renderAbsenTable() {
    var type = curAbType;
    var wrap = document.getElementById('abTableWrap');
    wrap.innerHTML = '';
    if (type === 'kehadiran') renderKehadiran(wrap);
    else if (type === 'dhuha') renderDhuha(wrap);
    else if (type === 'keagamaan') renderKeagamaan(wrap);
    else if (type === 'wajib') renderWajib(wrap);
    else if (type === 'telat') renderTelat(wrap);
}

function makeRow(idx, name, statusBtns) {
    return '<tr><td class="td-no">' + idx + '</td><td class="td-nm">' + name + '</td><td class="td-st"><div class="ab-st-btns">' + statusBtns + '</div></td></tr>';
}

function stBtn(name, label, status, onCls, type, sub) {
    var key = abKey(type, name, sub);
    var isOn = abData[key] === status;
    return '<button class="ab-st-btn ' + (isOn ? onCls : '') + '" onclick="setAbStatus(0,\'' + name.replace(/'/g, "\\'") + '\',\'' + status + '\',\'' + type + '\',\'' + (sub || '') + '\')">' + label + '</button>';
}

function renderKehadiran(wrap) {
    var c = { H: 0, S: 0, I: 0, A: 0 }, rows = '';
    ST.all.forEach(function (n, i) {
        var k = abKey('kh', n, ''), s = abData[k] || null;
        if (s === 'H') c.H++; else if (s === 'S') c.S++; else if (s === 'I') c.I++; else if (s === 'A') c.A++;
        var btns = stBtn(n, 'H', 'H', 'on-h', 'kh', '') + stBtn(n, 'S', 'S', 'on-s', 'kh', '') + stBtn(n, 'I', 'I', 'on-i', 'kh', '') + stBtn(n, 'A', 'A', 'on-a', 'kh', '');
        rows += makeRow(i + 1, n, btns);
    });
    wrap.innerHTML = '<table class="ab-tbl ab-tbl-kehadiran"><thead><tr><th>NO</th><th class="th-nama">NAMA SISWA</th><th>KETERANGAN</th></tr></thead><tbody>' + rows + '</tbody></table>';
    renderAbStats([{ l: 'Hadir', v: c.H, c: 'green' }, { l: 'Sakit', v: c.S, c: 'yellow' }, { l: 'Izin', v: c.I, c: 'blue' }, { l: 'Alpha', v: c.A, c: 'red' }]);
}

function renderDhuha(wrap) {
    var c = { Solat: 0, Tidak: 0, Haid: 0, N: 0 }, html = '';
    html += '<div class="ab-gender male"><i class="fas fa-mars"></i> Laki-Laki</div>';
    html += '<table class="ab-tbl ab-tbl-dhuha"><thead><tr><th>NO</th><th class="th-nama">NAMA SISWA</th><th>KETERANGAN</th></tr></thead><tbody>';
    ST.cowo.forEach(function (n, i) {
        var k = abKey('dh', n, ''), s = abData[k] || null;
        if (s === 'Solat') c.Solat++; else if (s === 'Tidak') c.Tidak++; else c.N++;
        html += makeRow(i + 1, n, stBtn(n, 'Solat', 'Solat', 'on-h', 'dh', '') + stBtn(n, 'Tidak', 'Tidak', 'on-a', 'dh', ''));
    });
    html += '</tbody></table>';
    html += '<div class="ab-gender female"><i class="fas fa-venus"></i> Perempuan</div>';
    html += '<table class="ab-tbl ab-tbl-dhuha"><thead><tr><th>NO</th><th class="th-nama">NAMA SISWA</th><th>KETERANGAN</th></tr></thead><tbody>';
    ST.cewe.forEach(function (n, i) {
        var k = abKey('dh', n, ''), s = abData[k] || null;
        if (s === 'Solat') c.Solat++; else if (s === 'Tidak') c.Tidak++; else if (s === 'Haid') c.Haid++; else c.N++;
        html += makeRow(i + 1, n, stBtn(n, 'Solat', 'Solat', 'on-h', 'dh', '') + stBtn(n, 'Tidak', 'Tidak', 'on-a', 'dh', '') + stBtn(n, 'Haid', 'Haid', 'on-hd', 'dh', ''));
    });
    html += '</tbody></table>';
    wrap.innerHTML = html;
    renderAbStats([{ l: 'Solat', v: c.Solat, c: 'green' }, { l: 'Tidak', v: c.Tidak, c: 'red' }, { l: 'Haid', v: c.Haid, c: 'purple' }, { l: 'Belum', v: c.N, c: 'gray' }]);
}

function renderKeagamaan(wrap) {
    var c = { Ikut: 0, Tidak: 0, N: 0 }, rows = '';
    ST.all.forEach(function (n, i) {
        var k = abKey('ka', n, ''), s = abData[k] || null;
        if (s === 'Ikut') c.Ikut++; else if (s === 'Tidak') c.Tidak++; else c.N++;
        rows += makeRow(i + 1, n, stBtn(n, 'Ikut', 'Ikut', 'on-h', 'ka', '') + stBtn(n, 'Tidak', 'Tidak', 'on-a', 'ka', ''));
    });
    wrap.innerHTML = '<table class="ab-tbl ab-tbl-keagamaan"><thead><tr><th>NO</th><th class="th-nama">NAMA SISWA</th><th>KETERANGAN</th></tr></thead><tbody>' + rows + '</tbody></table>';
    renderAbStats([{ l: 'Ikut', v: c.Ikut, c: 'green' }, { l: 'Tidak', v: c.Tidak, c: 'red' }, { l: 'Belum', v: c.N, c: 'gray' }]);
}

function renderWajib(wrap) {
    var c = { Solat: 0, Tidak: 0, Sakit: 0, Haid: 0, N: 0 }, html = '';
    html += '<div class="ab-gender male"><i class="fas fa-mars"></i> Laki-Laki</div>';
    html += '<table class="ab-tbl ab-tbl-wajib"><thead><tr><th>NO</th><th class="th-nama">NAMA SISWA</th><th>KETERANGAN</th></tr></thead><tbody>';
    ST.cowo.forEach(function (n, i) {
        var k = abKey('wj', n, ''), s = abData[k] || null;
        if (s === 'Solat') c.Solat++; else if (s === 'Tidak') c.Tidak++; else if (s === 'Sakit') c.Sakit++; else c.N++;
        html += makeRow(i + 1, n, stBtn(n, 'Solat', 'Solat', 'on-h', 'wj', '') + stBtn(n, 'Tidak', 'Tidak', 'on-a', 'wj', '') + stBtn(n, 'Sakit', 'Sakit', 'on-s', 'wj', ''));
    });
    html += '</tbody></table>';
    html += '<div class="ab-gender female"><i class="fas fa-venus"></i> Perempuan</div>';
    html += '<table class="ab-tbl ab-tbl-wajib"><thead><tr><th>NO</th><th class="th-nama">NAMA SISWA</th><th>KETERANGAN</th></tr></thead><tbody>';
    ST.cewe.forEach(function (n, i) {
        var k = abKey('wj', n, ''), s = abData[k] || null;
        if (s === 'Solat') c.Solat++; else if (s === 'Tidak') c.Tidak++; else if (s === 'Sakit') c.Sakit++; else if (s === 'Haid') c.Haid++; else c.N++;
        html += makeRow(i + 1, n, stBtn(n, 'Solat', 'Solat', 'on-h', 'wj', '') + stBtn(n, 'Tidak', 'Tidak', 'on-a', 'wj', '') + stBtn(n, 'Sakit', 'Sakit', 'on-s', 'wj', '') + stBtn(n, 'Haid', 'Haid', 'on-hd', 'wj', ''));
    });
    html += '</tbody></table>';
    wrap.innerHTML = html;
    renderAbStats([{ l: 'Solat', v: c.Solat, c: 'green' }, { l: 'Tidak', v: c.Tidak, c: 'red' }, { l: 'Sakit', v: c.Sakit, c: 'yellow' }, { l: 'Haid', v: c.Haid, c: 'purple' }, { l: 'Belum', v: c.N, c: 'gray' }]);
}

function renderTelat(wrap) {
    var c = { Telat: 0, OK: 0 }, rows = '';
    ST.all.forEach(function (n, i) {
        var k = abKey('tl', n, ''), s = abData[k] || null;
        if (s === 'Telat') c.Telat++; else c.OK++;
        rows += makeRow(i + 1, n, stBtn(n, '✓', 'Telat', 'on-tl', 'tl', ''));
    });
    wrap.innerHTML = '<table class="ab-tbl ab-tbl-telat"><thead><tr><th>NO</th><th class="th-nama">NAMA SISWA</th><th>Telat?</th></tr></thead><tbody>' + rows + '</tbody></table>';
    renderAbStats([{ l: 'Tepat Waktu', v: c.OK, c: 'green' }, { l: 'Telat', v: c.Telat, c: 'red' }]);
}

function renderAbStats(items) {
    document.getElementById('abSummary').innerHTML = items.map(function (i) {
        return '<div class="ab-sc ' + i.c + '"><div class="ab-sc-val">' + i.v + '</div><div class="ab-sc-label">' + i.l + '</div></div>';
    }).join('');
}

function resetAbsen() {
    if (!confirm('Reset semua data absen ' + curAbType + '?')) return;
    var prefix = { kehadiran: 'kh_', dhuha: 'dh_', keagamaan: 'ka_', wajib: 'wj_', telat: 'tl_' }[curAbType];
    Object.keys(abData).forEach(function (k) { if (k.indexOf(prefix) === 0) delete abData[k]; });
    saveAbData(); renderAbsenTable(); playOk(); toast('Data direset!');
}


/* ═══════════════════════════════════════════
   COPY TEXT / WA
   ═══════════════════════════════════════════ */
function buildAbTxt() {
    var n = new Date();
    var dn = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    var mn = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    var dateF = dn[n.getDay()] + ', ' + n.getDate() + ' ' + mn[n.getMonth()] + ' ' + n.getFullYear();
    var m = '';

    if (curAbType === 'kehadiran') {
        m += '*📋 ABSEN KEHADIRAN IX-A*\n📅 ' + dateF + '\n\n';
        var grouped = { S: [], I: [], A: [] };
        ST.all.forEach(function (nm) {
            var s = abData[abKey('kh', nm, '')];
            if (s === 'S') grouped.S.push(nm);
            else if (s === 'I') grouped.I.push(nm);
            else if (s === 'A') grouped.A.push(nm);
        });
        var allAbsent = [];
        grouped.S.forEach(function (x) { allAbsent.push({ name: x, st: 'sakit' }); });
        grouped.I.forEach(function (x) { allAbsent.push({ name: x, st: 'izin' }); });
        grouped.A.forEach(function (x) { allAbsent.push({ name: x, st: 'alpa' }); });
        if (allAbsent.length) {
            allAbsent.forEach(function (x, i) { m += (i + 1) + '. ' + x.name + '  *' + x.st + '*\n'; });
        } else { m += '_Semua hadir!_ ✅\n'; }
        var hCount = TOTAL_SISWA - allAbsent.length;
        m += '\n✅ Hadir: ' + hCount + '\n❌ Tidak Hadir: ' + allAbsent.length + '\n👥 Total: ' + TOTAL_SISWA;

    } else if (curAbType === 'dhuha') {
        m += '*☀️ ABSEN SOLAT DHUHA IX-A*\n📅 ' + dateF + '\n\n';
        m += '*🚹 Laki-Laki:*\n';
        ST.cowo.forEach(function (x, i) { var s = abData[abKey('dh', x, '')] || '-'; m += (i + 1) + '. ' + x + '  *' + s.toLowerCase() + '*\n'; });
        m += '\n*🚺 Perempuan:*\n';
        ST.cewe.forEach(function (x, i) { var s = abData[abKey('dh', x, '')] || '-'; m += (i + 1) + '. ' + x + '  *' + s.toLowerCase() + '*\n'; });

    } else if (curAbType === 'keagamaan') {
        m += '*🕌 ABSEN KEAGAMAAN IX-A*\n📅 ' + dateF + '\n\n';
        var tidak = [];
        ST.all.forEach(function (x) { if (abData[abKey('ka', x, '')] === 'Tidak') tidak.push(x); });
        if (tidak.length) {
            tidak.forEach(function (x, i) { m += (i + 1) + '. ' + x + '  *tidak ikut*\n'; });
        } else { m += '_Semua ikut!_ ✅\n'; }
        m += '\n✅ Ikut: ' + (TOTAL_SISWA - tidak.length) + '\n❌ Tidak: ' + tidak.length + '\n👥 Total: ' + TOTAL_SISWA;

    } else if (curAbType === 'wajib') {
        m += '*🤲 ABSEN SOLAT WAJIB IX-A*\n📅 ' + dateF + '\n\n';
        m += '*🚹 Laki-Laki:*\n';
        ST.cowo.forEach(function (x, i) { var s = abData[abKey('wj', x, '')] || '-'; m += (i + 1) + '. ' + x + '  *' + s.toLowerCase() + '*\n'; });
        m += '\n*🚺 Perempuan:*\n';
        ST.cewe.forEach(function (x, i) { var s = abData[abKey('wj', x, '')] || '-'; m += (i + 1) + '. ' + x + '  *' + s.toLowerCase() + '*\n'; });

    } else if (curAbType === 'telat') {
        m += '*⏰ ABSEN TELAT IX-A*\n📅 ' + dateF + '\n\n';
        var t = ST.all.filter(function (x) { return abData[abKey('tl', x, '')] === 'Telat'; });
        if (t.length) {
            t.forEach(function (x, i) { m += (i + 1) + '. ' + x + '  *telat*\n'; });
        } else { m += '_Tidak ada yang telat_ ✅\n'; }
        m += '\n⏰ Telat: ' + t.length + '\n✅ Tepat Waktu: ' + (TOTAL_SISWA - t.length) + '\n👥 Total: ' + TOTAL_SISWA;
    }
    return m;
}

function copyAbText() {
    var m = buildAbTxt();
    navigator.clipboard.writeText(m).then(function () {
        playOk(); toast('Berhasil disalin! 📋');
    }).catch(function () {
        var ta = document.createElement('textarea');
        ta.value = m; document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); document.body.removeChild(ta);
        playOk(); toast('Berhasil disalin! 📋');
    });
}

function sendAbWA() {
    playOk();
    window.open('https://api.whatsapp.com/send?phone=6282124142078&text=' + encodeURIComponent(buildAbTxt()), '_blank');
}


/* ═══════════════════════════════════════════
   DOWNLOAD ABSEN - CLEAN IMAGE
   ═══════════════════════════════════════════ */
function buildDownloadHTML() {
    var type = curAbType;
    var c = AB_COLORS[type];
    var dateStr = getDateStr();

    var headerColors = {
        kehadiran: { bg1: '#3b82f6', bg2: '#2563eb', thBg: '#3b82f6' },
        dhuha: { bg1: '#f59e0b', bg2: '#d97706', thBg: '#d97706' },
        keagamaan: { bg1: '#8b5cf6', bg2: '#7c3aed', thBg: '#7c3aed' },
        wajib: { bg1: '#10b981', bg2: '#059669', thBg: '#059669' },
        telat: { bg1: '#ef4444', bg2: '#dc2626', thBg: '#dc2626' }
    }[type];

    function getStatus(prefix, name) {
        return abData[abKey(prefix, name, '')] || null;
    }

    function badgeHTML(status) {
        if (!status) return '<span style="color:#9ca3af;font-size:12px;">—</span>';
        var map = {
            'H': { bg: '#22c55e', label: 'H' }, 'S': { bg: '#eab308', label: 'S' },
            'I': { bg: '#3b82f6', label: 'I' }, 'A': { bg: '#ef4444', label: 'A' },
            'Solat': { bg: '#22c55e', label: 'Solat' }, 'Tidak': { bg: '#ef4444', label: 'Tidak' },
            'Haid': { bg: '#ec4899', label: 'Haid' }, 'Sakit': { bg: '#eab308', label: 'Sakit' },
            'Ikut': { bg: '#22c55e', label: 'Ikut' }, 'Telat': { bg: '#ef4444', label: 'Telat' }
        };
        var s = map[status] || { bg: '#6b7280', label: status };
        return '<span style="display:inline-block;padding:3px 12px;background:' + s.bg + ';color:#fff;border-radius:20px;font-size:11px;font-weight:700;letter-spacing:.5px;">' + s.label + '</span>';
    }

    function rowHTML(idx, name, status) {
        var bgc = idx % 2 === 0 ? '#f8fafc' : '#ffffff';
        return '<tr style="background:' + bgc + ';">' +
            '<td style="padding:10px 8px;text-align:center;font-weight:800;color:' + headerColors.thBg + ';font-size:13px;border-bottom:1px solid #f1f5f9;">' + idx + '</td>' +
            '<td style="padding:10px 12px;text-align:left;font-weight:600;color:#1e293b;font-size:12px;border-bottom:1px solid #f1f5f9;">' + name + '</td>' +
            '<td style="padding:10px 8px;text-align:center;border-bottom:1px solid #f1f5f9;">' + badgeHTML(status) + '</td></tr>';
    }

    function genderLabel(label, color) {
        var bg = color === 'male' ? 'rgba(59,130,246,.08)' : 'rgba(236,72,153,.08)';
        var clr = color === 'male' ? '#3b82f6' : '#ec4899';
        var bdr = color === 'male' ? 'rgba(59,130,246,.15)' : 'rgba(236,72,153,.15)';
        return '<div style="display:flex;align-items:center;gap:8px;padding:10px 14px;margin:16px 0 8px;border-radius:10px;font-size:13px;font-weight:700;background:' + bg + ';color:' + clr + ';border:1px solid ' + bdr + ';">' + label + '</div>';
    }

    function tableStart() {
        return '<table style="width:100%;border-collapse:collapse;font-family:Inter,sans-serif;margin-bottom:4px;">' +
            '<thead><tr style="background:' + headerColors.thBg + ';">' +
            '<th style="padding:12px 8px;color:#fff;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;font-size:10px;text-align:center;width:40px;">NO</th>' +
            '<th style="padding:12px 12px;color:#fff;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;font-size:10px;text-align:left;">NAMA SISWA</th>' +
            '<th style="padding:12px 8px;color:#fff;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;font-size:10px;text-align:center;width:120px;">KETERANGAN</th>' +
            '</tr></thead><tbody>';
    }

    var body = '';
    var prefix = { kehadiran: 'kh', dhuha: 'dh', keagamaan: 'ka', wajib: 'wj', telat: 'tl' }[type];

    if (type === 'kehadiran' || type === 'keagamaan' || type === 'telat') {
        body += tableStart();
        ST.all.forEach(function (n, i) { body += rowHTML(i + 1, n, getStatus(prefix, n)); });
        body += '</tbody></table>';
    } else {
        body += genderLabel('🚹 Laki-Laki', 'male');
        body += tableStart();
        ST.cowo.forEach(function (n, i) { body += rowHTML(i + 1, n, getStatus(prefix, n)); });
        body += '</tbody></table>';
        body += genderLabel('🚺 Perempuan', 'female');
        body += tableStart();
        ST.cewe.forEach(function (n, i) { body += rowHTML(i + 1, n, getStatus(prefix, n)); });
        body += '</tbody></table>';
    }

    return '<div style="font-family:Inter,Segoe UI,sans-serif;background:#ffffff;max-width:500px;margin:0 auto;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,.08);">' +
        '<div style="background:linear-gradient(135deg,' + headerColors.bg1 + ',' + headerColors.bg2 + ');padding:28px 20px;text-align:center;color:#fff;position:relative;">' +
        '<div style="width:52px;height:52px;background:rgba(255,255,255,.2);border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:24px;margin:0 auto 12px;"><i class="fas ' + c.icon + '"></i></div>' +
        '<div style="font-family:Poppins,sans-serif;font-size:20px;font-weight:800;letter-spacing:2px;margin-bottom:4px;">' + c.title + '</div>' +
        '<div style="font-size:11px;opacity:.85;">Kelas IX-A — Tahun Ajaran 2025/2026</div>' +
        '<div style="font-size:10px;opacity:.65;margin-top:2px;">' + dateStr + '</div></div>' +
        '<div style="padding:12px 12px 8px;">' + body + '</div>' +
        '<div style="text-align:center;padding:14px;font-size:9px;color:#9ca3af;border-top:1px solid #f1f5f9;">Dibuat otomatis oleh IX-A Smart Attendance System © 2025</div></div>';
}

function downloadAbsen() {
    var btn = document.getElementById('abDownBtn');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
    btn.style.pointerEvents = 'none';

    var tempDiv = document.createElement('div');
    tempDiv.style.position = 'fixed';
    tempDiv.style.left = '-9999px';
    tempDiv.style.top = '0';
    tempDiv.style.width = '500px';
    tempDiv.style.background = '#ffffff';
    tempDiv.style.zIndex = '-1';
    tempDiv.innerHTML = buildDownloadHTML();
    document.body.appendChild(tempDiv);

    setTimeout(function () {
        html2canvas(tempDiv, {
            scale: 2,
            backgroundColor: '#ffffff',
            useCORS: true,
            logging: false,
            width: 500,
            windowWidth: 500
        }).then(function (canvas) {
            var link = document.createElement('a');
            var now = new Date();
            link.download = 'Absen-' + curAbType + '-IX-A_' + now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0') + '.png';
            link.href = canvas.toDataURL('image/png', 1.0);
            link.click();
            playOk(); toast('Download berhasil! 📸');
            document.body.removeChild(tempDiv);
            btn.innerHTML = '<i class="fas fa-download"></i> Download';
            btn.style.pointerEvents = '';
        }).catch(function (e) {
            console.error(e);
            toast('Gagal download, coba lagi');
            document.body.removeChild(tempDiv);
            btn.innerHTML = '<i class="fas fa-download"></i> Download';
            btn.style.pointerEvents = '';
        });
    }, 500);
}


/* ═══════════════════════════════════════════
   SETTINGS
   ═══════════════════════════════════════════ */
function checkGate() {
    if (document.getElementById('gatePw').value === '1974') {
        playOk();
        document.getElementById('setGate').style.display = 'none';
        document.getElementById('setCont').style.display = 'block';
        syncUI();
    } else {
        playErr();
        var e = document.getElementById('gateErr');
        e.classList.add('show');
        setTimeout(function () { e.classList.remove('show'); }, 2000);
    }
}

function syncUI() {
    document.querySelectorAll('.to').forEach(function (o) { o.classList.toggle('active', o.dataset.t === cfg.theme); });
    document.querySelectorAll('.mo').forEach(function (o) {
        if (o.dataset.m) o.classList.toggle('active', o.dataset.m === cfg.mode);
        if (o.dataset.cs) o.classList.toggle('active', o.dataset.cs === cfg.cs);
    });
    document.querySelectorAll('.fo').forEach(function (o) { o.classList.toggle('active', o.dataset.ff === cfg.ff); });
    var toggleMap = { particles: 'tgP', scanline: 'tgSc', grid: 'tgG', sounds: 'tgSnd', animations: 'tgAnim' };
    Object.keys(toggleMap).forEach(function (k) {
        var el = document.getElementById(toggleMap[k]);
        if (el) el.classList.toggle('on', !!cfg[k]);
    });
}

function setTheme(t) {
    playClick(); cfg.theme = t;
    document.body.setAttribute('data-theme', t);
    document.querySelectorAll('.to').forEach(function (o) { o.classList.toggle('active', o.dataset.t === t); });
    saveCfg();
}

function cycleTheme() {
    var ts = ['cyber', 'rose', 'ocean', 'sunset', 'emerald', 'neon'];
    setTheme(ts[(ts.indexOf(cfg.theme) + 1) % ts.length]);
}

function setMode(m) {
    playClick(); cfg.mode = m;
    document.body.setAttribute('data-mode', m);
    document.querySelectorAll('[data-m]').forEach(function (o) { o.classList.toggle('active', o.dataset.m === m); });
    saveCfg();
}

function setFF(f) {
    playClick(); cfg.ff = f;
    document.body.setAttribute('data-ff', f);
    document.querySelectorAll('.fo').forEach(function (o) { o.classList.toggle('active', o.dataset.ff === f); });
    saveCfg();
}

function setFS(s) { playClick(); cfg.fs = s; document.body.setAttribute('data-fs', s); saveCfg(); }

function setCS(s) {
    playClick(); cfg.cs = s;
    document.body.setAttribute('data-cs', s);
    document.querySelectorAll('[data-cs]').forEach(function (o) { o.classList.toggle('active', o.dataset.cs === s); });
    saveCfg();
}

function setRadius(r) { playClick(); cfg.radius = r; document.body.setAttribute('data-radius', r); saveCfg(); }

function tgOpt(k) {
    playClick(); cfg[k] = !cfg[k];
    var map = { particles: 'tgP', scanline: 'tgSc', grid: 'tgG', sounds: 'tgSnd', animations: 'tgAnim' };
    var el = document.getElementById(map[k]);
    if (el) el.classList.toggle('on', cfg[k]);
    if (k === 'grid') { var g = document.getElementById('gridOv'); if (g) g.classList.toggle('on', cfg[k]); }
    if (k === 'scanline') { var s = document.getElementById('scanOv'); if (s) s.classList.toggle('on', cfg[k]); }
    if (k === 'sounds') {
        snd = cfg[k];
        var sb = document.getElementById('sndBtn'); if (sb) sb.classList.toggle('muted', !snd);
        document.getElementById('sndIco').className = snd ? 'fas fa-volume-up' : 'fas fa-volume-mute';
    }
    saveCfg();
}


/* ═══════════════════════════════════════════
   NAV & UTILITIES
   ═══════════════════════════════════════════ */
function navTo(s) {
    playClick();
    document.querySelectorAll('.nb').forEach(function (b) { b.classList.remove('active'); });
    var target = document.querySelector('[data-s="' + s + '"]');
    if (target) target.classList.add('active');
    if (s === 'hero') scrollTo({ top: 0, behavior: 'smooth' });
    else if (s === 'piket') { var sec = document.getElementById('piketSec'); if (sec) sec.scrollIntoView({ behavior: 'smooth' }); }
}

function toast(m) {
    var t = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = m;
    t.classList.add('show');
    setTimeout(function () { t.classList.remove('show'); }, 2500);
}

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }