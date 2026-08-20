class User{
    constructor(ad,ceki,boy,yas,cins){
        if(ceki<40 || ceki>250){
            throw new Error("XETA:ceki 40-250 kq araliqinda olmalidir");
        }
        if(boy<1 || boy>2.5){
            throw new Error("XETA:boy 1-2.5 metr araliqinda olmalidir");
        }
        if(yas<10 || yas>100){
            throw new Error("XETA:yas 10-100 il araliqinda olmalidir");
        }
        this.ad=ad;
        this.ceki=ceki;
        this.boy=boy;
        this.yas=yas;
        this.cins=cins;
    }
kisiFormul(){
    return 66+(13.7*this.ceki)+(5*this.boy*100)-(6.8*this.yas);
}
qadinFormul(){
    return 655+(9.6*this.ceki)+(1.8*this.boy*100)-(4.7*this.yas);
}
gunlukKalori(secim) {
    let GKH;
    if(this.cins==="kisi"){
        GKH=this.kisiFormul();
    }
    else{
        GKH=this.qadinFormul();
    }
if(secim===1){
    GKH=GKH*1.2;
}
else if(secim===2){
   GKH=GKH*1.375;
}
else if(secim===3){
   GKH=GKH*1.55;
}
else{
   GKH=GKH*1.725;
}
return GKH;
}
qidaTovsiyesi(GKH){
    let alinacaqProtein;
    alinacaqProtein=this.ceki*2;
    let alinacaqYag;
    alinacaqYag=GKH*(0.25/9);
    let alinacaqKarb;
    alinacaqKarb=(GKH-(alinacaqProtein*4)-(alinacaqYag*9))/4;
    return {
    alinacaqProtein:Math.round(alinacaqProtein),alinacaqYag:Math.round(alinacaqYag),alinacaqKarb:Math.round(alinacaqKarb)
}
}
mesqPlan(GKH,hedef,suret){
    let kalorideFerq;
    if(suret==="yavash"){
        kalorideFerq=300;
    }
    else if(suret==="orta"){
        kalorideFerq=500;
    }
    else if(suret==="suretli"){
        kalorideFerq=700;
    } 
    if(hedef==="kilovermek"){
        GKH=GKH-kalorideFerq;
    }
    else if(hedef==="kiloalmaq"){
        GKH=GKH+kalorideFerq;
    }
    else{

    }
    return Math.round(GKH);
}
}
try{
    let user=new User("Tural",76,1.69,24,"kisi");
let kalori = user.gunlukKalori(1);
let netice = user.qidaTovsiyesi(kalori);
console.log("Protein: " + netice.alinacaqProtein + " qram");
console.log("Yağ: " + netice.alinacaqYag + " qram");
console.log("Karbohidrat: " + netice.alinacaqKarb + " qram");
console.log("Məşq plani kalori: " + user.mesqPlan(kalori, "kilovermek", "orta"));

}catch(XETA){
    console.log(XETA.message);
}
let istifadeciler=[
    new User("Rafael",76,1.69,24,"kisi"),
    new User("Nihad",70,1.86,24,"kisi"),
    new User("Ebil",90,1.84,24,"kisi"),
    new User("Rozeee",54,1.58,21,"qadin")
];
for(let i=0;i<istifadeciler.length;i++){
    let kalori=Math.round(istifadeciler[i].gunlukKalori(1));
    let qida=istifadeciler[i].qidaTovsiyesi(kalori);
    console.log(istifadeciler[i].ad + ":" +kalori+ "kalori" + "/" + qida.alinacaqProtein + "gr protein" + "/"  + qida.alinacaqKarb+ " gr karbohidrat" +"/" +qida.alinacaqYag+ "gr yag");
}

module.exports=User;