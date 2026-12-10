const express = require('express');
const VerifyUser = require('../helper')
const router = express.Router();


const{createTask,Gettask,GetbyId,UpdateData,Deletetask}= require('../Controller/TaskController')



// Task API
router.post("/task",createTask);
router.get('/fetchtask',VerifyUser,Gettask)
router.get('/fetchtask/:id',GetbyId)
router.patch('/updatetask/:id',UpdateData);
router.delete('/deletedataval/:id',Deletetask)
module.exports = router;