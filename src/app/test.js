let ad="FitQR";
let yaş=24;
let çeki=76;
let boy=1.69;
class User{
    constructor(ad,ceki,boy,yas){
        this.ad=ad;
        this.ceki=ceki;
        this.boy=boy;
        this.yas=yas;
    }
hesablaBKI(){
    return this.ceki/(this.boy*this.boy);
}
diaqnozQoy(){
    let bki=this.hesablaBKI();
    if(bki>18.5 && bki<24.9){
        return"Ideal cekidesiniz";
    }
    else if(bki<18.5){
        return"boy kutle indeksiniz asaqidir";
    }
    else{
        return"boy kutle indeksiniz yuxaridir";

    }
}
}
  
let user=new User("Tural",76,1.69,24);
console.log(user.diaqnozQoy())
        
    

    