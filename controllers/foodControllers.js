const foodModel =require('../models/foodSchema');

const Foods = async (req, res) => {
    try {
        let data = await foodModel.find();
        res.send(data);
    } catch (err) {
        console.log(err);
    }
}

const Search = async (req, res) => {
    let userFood = req.params.name;
    try {
        let data = await foodModel.find({ name: { $regex: userFood, $options: 'i' } });
        if (!data || data.length === 0) {
            res.status(404).send({ "message": "Food Item Not Found" });
        } else {
            res.status(200).send(data);
        }
    } catch (err) {
        res.status(500).send({ "message": "Server Failed To Load" });
    }
}

let AddNewFood = async (req, res) => {
    let userData = req.body;
    try {
        let data = await trackModel.create(userData);
        res.status(201).send({ "message": "Food Item Added to Your Track" });
    } 
    catch (err) {
    console.log(err);
    }
}

module.exports = {Foods,Search,AddNewFood};

