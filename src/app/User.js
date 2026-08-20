const mongoose=require('mongoose');
const istifadeciSchema=new mongoose.Schema({
    ad:String,
    ceki:Number,
    boy:Number,
    yas:Number,
    cins:String,
    email:String,
    parol:String

});
const Istifadeci=mongoose.model('Istifadeci',istifadeciSchema);
module.exports = Istifadeci;
