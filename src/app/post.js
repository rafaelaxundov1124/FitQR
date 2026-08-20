const mongoose=require('mongoose');
const postSchema=new mongoose.Schema({
    IstifadeciId:String,
    sekilLinki:String,
    videoLinki:String,
    basliq:String,
    tarix:Date

});
module.exports = mongoose.model('Post', postSchema);
