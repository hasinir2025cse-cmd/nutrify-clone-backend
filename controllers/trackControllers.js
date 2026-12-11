const trackModel = require('../models/trackSchema');

const myTrack = async (req, res)=> {
    let userId = req.params.id;
    try {
        let data = await trackModel.find({ userId: userId }).populate('userId').populate('foodId');
        res.status(200).send(data);
    } catch (err) {
        res.status(500).send({ "message": "Server Failed To Load" });
        console.log(err);
    }
}


const myTrackDate =  async (req, res)=> {
    let id = req.params.id;
    let userDate = new Date(req.params.date);
    let stringDate = userDate.getDate() + "/" + (userDate.getMonth() + 1) + "/" + userDate.getFullYear();
    try {
        let data = await trackModel.find({ userId: id, date: stringDate }).populate('userId').populate('foodId');
        res.send(data);
    } catch (err) {
        res.status(500).send({ "message": "Server Failed To Load" });
        console.log(err);
    }
}


const addFoodTrack = async (req, res) => {
    let dishData = req.body;
    try {
        let data = await trackModelModel.create(dishData);
        res.status(201).send({ "message": "New Dish Added Successfully", "data": data });
    } catch (err) {
        console.log(err);
        res.status(500).send({ "message": "Failed to Add Dish", "error": err.message });
    }
}


module.exports = {addFoodTrack,myTrack,myTrackDate};

