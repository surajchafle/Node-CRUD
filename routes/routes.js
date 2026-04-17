import express from "express";
import { createUser, getAllRecords, updateRecord, deleteRecord } from "../Controllers/crudController.js";   


const router = express.Router();

// Define routes for user operations

router.get("/", getAllRecords);

router.post("/create", createUser);

router.put("/update/:id", updateRecord);

router.delete("/delete/:id", deleteRecord);

export default router;