const mongoose = require('mongoose');
let trackSchema = mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:[true,"UserId Is mandatory"]
    },
    foodId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"foods",
        required:[true,"Food Is mandatory"]
    },
    date:{
        type:String,
        default:new Date().toLocaleDateString()
    },
    quantity:{
            type:Number,
            required:[true,"Quantity Is mandatory"]
    }
},{timestamps:true})

let trackModel = mongoose.model("tracks",trackSchema)


module.exports = trackModel;
