import  express from "express";
import crudSchemas from "../Models/crudSchemas.js";



const createUser = async(req, res) => {
   try {
    const { name, city, age, fees } = req.body;
    const user = new crudSchemas({ 
        name : name, 
        city : city, 
        age : age, 
        fees : fees 
    });
    const data = await user.save();
    if (data) {
        res.status(201).json({ message: "User created successfully", user: data });
    } else {
        res.status(400).json({ error: "Failed to create user" });
    }   

   } catch (error) {
    console.error("Error creating user:", error);
    if (error.code === 11000) {
        res.status(400).json({ error: "Name must be unique" });
    } else {
        res.status(500).json({ error: error.message });
    }
   }   

    // Logic to create a new user
    res.send("User created successfully");
};

const getAllRecords = async(req, res) => {
    try {
        const records = await crudSchemas.find();
        console.log(records);
        res.status(200).json({ records });
    } catch (error) {
        console.error("Error fetching records:", error);
        res.status(500).json({ error: error.message });
    }
};

const updateRecord = async(req, res) => {
    try {
        const { id } = req.params;
        const { name, city, age, fees } = req.body;
        const record = await crudSchemas.findByIdAndUpdate(id, { name, city, age, fees }, { new: true });
        if (!record) {
            return res.status(404).json({ error: "Record not found" });
        }
        res.status(200).json({ message: "Record updated successfully", record });
    } catch (error) {
        console.error("Error updating record:", error);
        res.status(500).json({ error: error.message });
    }
};

const deleteRecord = async(req, res) => {
    try {
        const { id } = req.params;
        const record = await crudSchemas.findByIdAndDelete(id);
        if (!record) {
            return res.status(404).json({ error: "Record not found" });
        }
        res.status(200).json({ message: "Record deleted successfully", record });
    } catch (error) {
        console.error("Error deleting record:", error);
        res.status(500).json({ error: error.message });
    }
};

export { getAllRecords, createUser, updateRecord, deleteRecord };