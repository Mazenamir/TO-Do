// Install dependencies: In the root folder, run npm init -y then npm install express mongoose nodemon.
const express = require('express');
//use mongoose to connect to MongoDB
const mongoose = require('mongoose');

const app = express();
const port = 5000;


async function dbconnect() { 
    try {
        await mongoose.connect('mongodb://localhost:27017/ecommerce');
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    } }
    
    dbconnect();
    
    
    //create schema
    //Concept: Using default values in Mongoose schemas
    const taskSchema = new mongoose.Schema({
        title: {
            type: String,
            required: true,
            default: 'Default Title'  //===> This is the default value
        },
        description: {
            type: String,
            required: true,
            default: 'Default Description'  //===> This is the default value
        },
        isCompleted: {
            type: Boolean,
            default: false //===> This is the default value
        }, {
            timestamps: true });
        

        //export the model
        module.exports = mongoose.model('Task', taskSchema);
        //use the model Task.js
        const Task = require('./models/Task');

// routes post
app.post("/tasks", async (req, res) => {
  try {
        const {title, description, isCompleted} = req.body;
        if (!title || !description || !isCompleted) return res.status(400).json({ message: 'All fields are required' });

        const task = await Task.create({
            title  ,
            description,
            isCompleted
        });
        res.status(201).json({ message: 'Task created successfully', data : task });

        } catch (error) {
            res.status(500).json({ message: 'Error creating task', error });
        }
    });


    // Routes Get  
    app.get("/tasks", async (req, res) => {
        try {
            const tasks = await Task.find();
            res.status(200).json({ message: ' successfully', data: tasks });
        } catch (error) {
            res.status(500).json({ message: 'Error tasks', error });
        }
    });



    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });