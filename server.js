const express = require("express");
const crypto = require("crypto");

const app = express();
app.use(express.json());

// ─── In-memory verilənlər bazası ─────────────────────────────────────────────
const istifadeciler = new Map();   // email → { ad, email, sifre, ceki, boy, yas, cins, id }
const sessionlar    = new Map();   // token → istifadeci
const saglamliq     = new Map();   // userId → { nebz: [], qansekeri: [], kaloriKayit: [] }

// ─── User sinifi (qida.js-dən) ───────────────────────────────────────────────
class User {
    constructor(ceki, boy, yas, cins) {
        if (ceki < 40 || ceki > 250)  throw new Error("Çəki 40-250 kq arasında olmalıdır");
        if (boy < 1   || boy > 2.5)   throw new Error("Boy 1-2.5 m arasında olmalıdır");
        if (yas < 10  || yas > 100)   throw new Error("Yaş 10-100 arasında olmalıdır");
        this.ceki = ceki;
        this.boy  = boy;
        this.yas  = yas;
        this.cins = cins;
    }

    gunlukKalori(secim = 1) {
        const GKH = this.cins === "kisi"
            ? 66 + 13.7 * this.ceki + 5 * this.boy * 100 - 6.8 * this.yas
            : 655 + 9.6 * this.ceki + 1.8 * this.boy * 100 - 4.7 * this.yas;
        const carpanlar = { 1: 1.2, 2: 1.375, 3: 1.55, 4: 1.725 };
        return Math.round(GKH * (carpanlar[secim] || 1.2));
    }

    qidaTovsiyesi(GKH) {
        const protein = this.ceki * 2;
        const yag     = GKH * (0.25 / 9);
        const karb    = (GKH - protein * 4 - yag * 9) / 4;
        return {
            protein:  Math.round(protein),
            yag:      Math.round(yag),
            karb:     Math.round(karb),
        };
    }

    mesqKalori(GKH, hedef = "saxlamaq", suret = "orta") {
        const ferqler = { yavash: 300, orta: 500, suretli: 700 };
        const ferq    = ferqler[suret] || 300;
        if      (hedef === "kilovermek") GKH -= ferq;
        else if (hedef === "kiloalmaq")  GKH += ferq;
        return Math.round(GKH);
    }
}

// ─── Auth middleware ──────────────────────────────────────────────────────────
function authYoxla(req, res, next) {
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (!token || !sessionlar.has(token)) {
        return res.status(401).json({ xeta: "Giriş tələb olunur" });
    }
    req.istifadeci = sessionlar.get(token);
    next();
}

// ─── Yardımçı ─────────────────────────────────────────────────────────────────
function istifadeciniTap(email) {
    return istifadeciler.get(email.toLowerCase());
}

function saglamliqAl(userId) {
    if (!saglamliq.has(userId)) {
        saglamliq.set(userId, { nebz: [], qansekeri: [], kaloriKayit: [] });
    }
    return saglamliq.get(userId);
}

// ═══════════════════════════════════════════════════════════════════════════════
// AUTH endpointləri
// ═══════════════════════════════════════════════════════════════════════════════

// POST /auth/qeydiyyat
// Body: { ad, email, sifre, ceki, boy, yas, cins }
app.post("/auth/qeydiyyat", (req, res) => {
    try {
        const { ad, email, sifre, ceki, boy, yas, cins } = req.body;

        if (!ad || !email || !sifre || !ceki || !boy || !yas || !cins) {
            return res.status(400).json({ xeta: "Bütün sahələr mütləqdir" });
        }
        if (istifadeciniTap(email)) {
            return res.status(409).json({ xeta: "Bu email artıq qeydiyyatdadır" });
        }

        new User(ceki, boy, yas, cins); // validasiya

        const id = crypto.randomUUID();
        const yeniIstifadeci = { id, ad, email: email.toLowerCase(), sifre, ceki, boy, yas, cins };
        istifadeciler.set(email.toLowerCase(), yeniIstifadeci);

        const token = crypto.randomBytes(32).toString("hex");
        sessionlar.set(token, yeniIstifadeci);

        const { sifre: _, ...profil } = yeniIstifadeci;
        res.status(201).json({ token, istifadeci: profil });
    } catch (e) {
        res.status(400).json({ xeta: e.message });
    }
});

// POST /auth/giris
// Body: { email, sifre }
app.post("/auth/giris", (req, res) => {
    const { email, sifre } = req.body;
    if (!email || !sifre) {
        return res.status(400).json({ xeta: "Email və şifrə tələb olunur" });
    }

    const istifadeci = istifadeciniTap(email);
    if (!istifadeci || istifadeci.sifre !== sifre) {
        return res.status(401).json({ xeta: "Email və ya şifrə yanlışdır" });
    }

    const token = crypto.randomBytes(32).toString("hex");
    sessionlar.set(token, istifadeci);

    const { sifre: _, ...profil } = istifadeci;
    res.json({ token, istifadeci: profil });
});

// POST /auth/cix  (Authorization: Bearer <token>)
app.post("/auth/cix", authYoxla, (req, res) => {
    const token = req.headers.authorization.replace("Bearer ", "");
    sessionlar.delete(token);
    res.json({ mesaj: "Uğurla çıxış edildi" });
});

// ═══════════════════════════════════════════════════════════════════════════════
// İSTİFADƏÇİ endpointləri
// ═══════════════════════════════════════════════════════════════════════════════

// GET /istifadeci/me
app.get("/istifadeci/me", authYoxla, (req, res) => {
    const { sifre: _, ...profil } = req.istifadeci;
    res.json(profil);
});

// PUT /istifadeci/me
// Body: { ad?, ceki?, boy?, yas?, cins? }
app.put("/istifadeci/me", authYoxla, (req, res) => {
    try {
        const izinVerilenSaheler = ["ad", "ceki", "boy", "yas", "cins"];
        const istifadeci = req.istifadeci;

        for (const sahə of izinVerilenSaheler) {
            if (req.body[sahə] !== undefined) {
                istifadeci[sahə] = req.body[sahə];
            }
        }

        new User(istifadeci.ceki, istifadeci.boy, istifadeci.yas, istifadeci.cins);
        istifadeciler.set(istifadeci.email, istifadeci);

        const { sifre: _, ...profil } = istifadeci;
        res.json(profil);
    } catch (e) {
        res.status(400).json({ xeta: e.message });
    }
});

// ═══════════════════════════════════════════════════════════════════════════════
// FİTNESS endpointləri (auth tələb olunmur — birbaşa istifadə üçün)
// ═══════════════════════════════════════════════════════════════════════════════

// POST /kalori
// Body: { ceki, boy, yas, cins, secim? }
app.post("/kalori", (req, res) => {
    try {
        const { ceki, boy, yas, cins, secim = 1 } = req.body;
        const user   = new User(ceki, boy, yas, cins);
        const kalori = user.gunlukKalori(secim);
        res.json({ kalori, fealiyyetSeviiyesi: secim });
    } catch (e) {
        res.status(400).json({ xeta: e.message });
    }
});

// POST /qida
// Body: { ceki, boy, yas, cins, secim? }
app.post("/qida", (req, res) => {
    try {
        const { ceki, boy, yas, cins, secim = 1 } = req.body;
        const user   = new User(ceki, boy, yas, cins);
        const kalori = user.gunlukKalori(secim);
        const tovsiye = user.qidaTovsiyesi(kalori);
        res.json({ kalori, ...tovsiye });
    } catch (e) {
        res.status(400).json({ xeta: e.message });
    }
});

// POST /mesq
// Body: { ceki, boy, yas, cins, secim?, hedef?, suret? }
// hedef: "kilovermek" | "kiloalmaq" | "saxlamaq"
// suret: "yavash" | "orta" | "suretli"
app.post("/mesq", (req, res) => {
    try {
        const { ceki, boy, yas, cins, secim = 1, hedef = "saxlamaq", suret = "orta" } = req.body;
        const user   = new User(ceki, boy, yas, cins);
        const kalori = user.gunlukKalori(secim);
        const hədəf  = user.mesqKalori(kalori, hedef, suret);
        res.json({ gunlukKalori: kalori, mesqHedefindeKalori: hədəf, hedef, suret });
    } catch (e) {
        res.status(400).json({ xeta: e.message });
    }
});

// ═══════════════════════════════════════════════════════════════════════════════
// SAĞLAMLIQ İZLƏMƏ endpointləri (auth tələb olunur)
// ═══════════════════════════════════════════════════════════════════════════════

// POST /saglamliq/nebz
// Body: { deger }   (döyüş/dəq)
app.post("/saglamliq/nebz", authYoxla, (req, res) => {
    const { deger } = req.body;
    if (!deger || deger < 30 || deger > 220) {
        return res.status(400).json({ xeta: "Nəbz 30-220 arasında olmalıdır" });
    }
    const qeyd = { deger, tarix: new Date().toISOString() };
    saglamliqAl(req.istifadeci.id).nebz.push(qeyd);
    res.status(201).json(qeyd);
});

// GET /saglamliq/nebz
app.get("/saglamliq/nebz", authYoxla, (req, res) => {
    const data = saglamliqAl(req.istifadeci.id).nebz;
    res.json({ nebzTarixce: data, son: data.at(-1) || null });
});

// POST /saglamliq/qansekeri
// Body: { deger }   (mmol/L)
app.post("/saglamliq/qansekeri", authYoxla, (req, res) => {
    const { deger } = req.body;
    if (!deger || deger < 1 || deger > 30) {
        return res.status(400).json({ xeta: "Qan şəkəri 1-30 mmol/L arasında olmalıdır" });
    }
    const qeyd = { deger, tarix: new Date().toISOString() };
    saglamliqAl(req.istifadeci.id).qansekeri.push(qeyd);
    res.status(201).json(qeyd);
});

// GET /saglamliq/qansekeri
app.get("/saglamliq/qansekeri", authYoxla, (req, res) => {
    const data = saglamliqAl(req.istifadeci.id).qansekeri;
    res.json({ qanSekeriTarixce: data, son: data.at(-1) || null });
});

// POST /saglamliq/kalori-kayit
// Body: { yediyinizKalori }
app.post("/saglamliq/kalori-kayit", authYoxla, (req, res) => {
    const { yediyinizKalori } = req.body;
    if (!yediyinizKalori || yediyinizKalori < 0) {
        return res.status(400).json({ xeta: "Yediyiniz kalori müsbət ədəd olmalıdır" });
    }

    const i = req.istifadeci;
    const user   = new User(i.ceki, i.boy, i.yas, i.cins);
    const hədəf  = user.gunlukKalori(1);
    const ferq   = hədəf - yediyinizKalori;

    const qeyd = {
        yediyinizKalori,
        hədəfKalori: hədəf,
        ferq,
        veziyyet: ferq > 0 ? "kəsirlə" : ferq < 0 ? "artıqla" : "tam hədəfdə",
        tarix: new Date().toISOString(),
    };
    saglamliqAl(i.id).kaloriKayit.push(qeyd);
    res.status(201).json(qeyd);
});

// GET /saglamliq/kalori-kayit
app.get("/saglamliq/kalori-kayit", authYoxla, (req, res) => {
    const data = saglamliqAl(req.istifadeci.id).kaloriKayit;
    res.json({ tarixce: data, son: data.at(-1) || null });
});

// ═══════════════════════════════════════════════════════════════════════════════
// SAĞLAMLIQ XÜLASƏSİ (auth tələb olunur)
// ═══════════════════════════════════════════════════════════════════════════════

// GET /saglamliq/xulase  — istifadəçinin bütün son göstəriciləri
app.get("/saglamliq/xulase", authYoxla, (req, res) => {
    const i    = req.istifadeci;
    const data = saglamliqAl(i.id);
    const user = new User(i.ceki, i.boy, i.yas, i.cins);
    const kalori  = user.gunlukKalori(1);
    const tovsiye = user.qidaTovsiyesi(kalori);

    res.json({
        istifadeci:   { ad: i.ad, ceki: i.ceki, boy: i.boy, yas: i.yas, cins: i.cins },
        gunlukKalori: kalori,
        qidaTovsiyesi: tovsiye,
        sonNebz:       data.nebz.at(-1)       || null,
        sonQanSekeri:  data.qansekeri.at(-1)  || null,
        sonKaloriKayit: data.kaloriKayit.at(-1) || null,
    });
});

// ─── Server başlat ───────────────────────────────────────────────────────────
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`\nFitQR Server http://localhost:${PORT} adresinde işləyir\n`);
    console.log("Endpointlər:");
    console.log("  POST /auth/qeydiyyat     — hesab yarat");
    console.log("  POST /auth/giris         — daxil ol");
    console.log("  POST /auth/cix           — çıx");
    console.log("  GET  /istifadeci/me      — profil al");
    console.log("  PUT  /istifadeci/me      — profil yenilə");
    console.log("  POST /kalori             — kalori hesabla");
    console.log("  POST /qida               — qida tövsiyəsi");
    console.log("  POST /mesq               — məşq planı");
    console.log("  POST /saglamliq/nebz     — nəbz qeyd et");
    console.log("  GET  /saglamliq/nebz     — nəbz tarixçəsi");
    console.log("  POST /saglamliq/qansekeri — qan şəkəri qeyd et");
    console.log("  GET  /saglamliq/qansekeri — qan şəkəri tarixçəsi");
    console.log("  POST /saglamliq/kalori-kayit — günlük kalori qeyd et");
    console.log("  GET  /saglamliq/kalori-kayit — kalori tarixçəsi");
    console.log("  GET  /saglamliq/xulase   — tam sağlamlıq xülasəsi\n");
});
