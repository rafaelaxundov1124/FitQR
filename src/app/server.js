const mongoose = require('mongoose');
const User=require('./qida');
const Istifadeci = require('./User');
const Post= require('./Post');
mongoose.connect('mongodb+srv://fitqruser:Fitqr2024@cluster7.yxmtj1z.mongodb.net/fitqr')
.then(() => console.log('MongoDB qoşuldu!'))
.catch((err) => console.log('Xəta:', err));
const express=require('express');
const app= express();
app.use(express.json());
app.get('/',(req,res) => {
    res.send('FitQR server isleyir');
});
app.post('/post',(req,res)=>{
    const IstifadeciId=req.body.IstifadeciId;
    const sekilLinki=req.body.sekilLinki;
    const videoLinki=req.body.videoLinki;
    const basliq=req.body.basliq;
    const tarix=req.body.tarix;
    const post=new Post({IstifadeciId,sekilLinki,videoLinki,basliq,tarix});
    post.save();
    res.json({post:post})

});
app.post('/auth/qeydiyyat',(req,res)=>{
    const ad=req.body.ad;
    const ceki=req.body.ceki;
    const yas= req.body.yas;
    const boy= req.body.boy;
    const cins=req.body.cins;
    const email=req.body.email;
    const parol=req.body.parol;
    const istifadeci=new Istifadeci({ad,ceki,boy,yas,cins,email,parol});
    istifadeci.save();
    res.json({istifadeci:istifadeci})

});
app.post('/auth/giris',(req,res)=>{
    const email=req.body.email;
    const parol=req.body.parol;
    Istifadeci.findOne({email}).then(istifadeci => {
        if(istifadeci && istifadeci.parol === parol){
            res.json({mesaj:"Giriş uğurlu!",istifadeci:istifadeci});
        }
        else{
            res.json({mesaj: "Email və ya parol yanlişdir!"});
        }
    });
});
app.post('/kalori',(req,res) =>{
    const ad=req.body.ad;
    const ceki=req.body.ceki;
    const yas= req.body.yas;
    const boy= req.body.boy;
    const cins=req.body.cins;
    const secim=req.body.secim;
    const user=new User(ad,ceki,boy,yas,cins);
    const kalori=Math.round(user.gunlukKalori(secim));
    res.json({kalori:kalori})
});
app.post('/qida',(req,res)=>{
    const ad=req.body.ad;
    const ceki=req.body.ceki;
    const yas= req.body.yas;
    const boy= req.body.boy;
    const cins=req.body.cins;
    const secim=req.body.secim;
    const user=new User(ad,ceki,boy,yas,cins);
    const kalori = user.gunlukKalori(secim);
    const qida=user.qidaTovsiyesi(kalori);
    res.json({qida:qida});

});
app.post('/mesq',(req,res)=>{
    const ad=req.body.ad;
    const ceki=req.body.ceki;
    const yas= req.body.yas;
    const boy= req.body.boy;
    const cins=req.body.cins;
    const secim=req.body.secim;
    const hedef=req.body.hedef;
    const suret=req.body.suret;
    const user=new User(ad,ceki,boy,yas,cins);
    const kalori= user.gunlukKalori(secim);
    const mesq=user.mesqPlan(kalori,hedef,suret);
    res.json({mesq:mesq});

});
app.listen(3000, () => {
    console.log('Server 3000 portunda işləyir');
});