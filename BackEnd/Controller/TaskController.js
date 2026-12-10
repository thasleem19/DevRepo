const Taskmodel = require('../models/TaskModel');
const mongoose = require('mongoose')
const createTask = async (req, res) => {

    const { title, description } = req.body;

    try {
        const task = await Taskmodel.create({
            title,
            description
        });

        res.status(200).json(task);
    }
    catch (e) {
        res.status(400).json({ error: e.message });
    }
};

const Gettask = async(req,res)=>{
    try{
        const gettask = await Taskmodel.find({})
        res.status(200).json(gettask)
    }
    catch(error){
        console.log(error)
    }
}

const GetbyId = async(req,res)=>{
    const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(400).json({message:"invalid id"})
    }
    try{
        const getfindbyid = await Taskmodel.findById(id);
        res.status(200).json(getfindbyid)
    }
    catch(error){
        res.status(400).json({message:"invalid id"})
    }
}


// patch 

const UpdateData = async (req,res)=>{
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
         return res.status(400).json({message:"invalid id"})
    }
    try{
       const task = await Taskmodel.findByIdAndUpdate(
    {
        _id: id,
    },
    {
        ...req.body,
    }
);
res.status(200).json(task)
}
    catch(error){
        res.status(400).json(error)
    }
}

const Deletetask = async (req,res)=>{
    const {id} = req.params
    if(!mongoose.Types.ObjectId.isValid(id)){
         return res.status(400).json({message:"invalid id"})
    }
    try{
        const deletedata = await Taskmodel.findByIdAndDelete(id)
        res.status(200).json(deletedata)
    }
    catch(error){
        res.status(400).json(error)
    }
}
module.exports = { createTask,Gettask,GetbyId,UpdateData,Deletetask};


