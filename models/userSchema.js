const mongoose =require('mongoose');
let userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name Is required"],
        minlength:[3,"Atleast 3 char Needed In Name"]
    },
    Age:{
        type:Number,
        required:[true,"Age Is Required"],
        min:[16,"Age Should be Required"]
    },
    email:{
        type:String,
        unique:[true,"Email Already Registered"],
        require:[true,"Please Pass EmailId"]
    },
    password:{
        type:String,
        required:[true,"Password Is Required"],
        minlength:[8,"Min 8 char Are Required"]
    },
    height:{
        type:Number,
        required:[true,"Height Field is mandatory"]
    },
    weight:{
        type:Number,
        required:[true,"Weight Field is mandatory"]
    },
    role:{
        type:String,
        required:[true,"Role Field is mandatory"],
        enum:["user","admin"]
    }
},{timestamps:true})


let userModel = mongoose.model("users",userSchema);


module.exports = userModel;