import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    fees: {
        type: mongoose.Decimal128,
        required: true,
        validate: (value) => {
            const num = Number(value);
            if (isNaN(num) || num <= 1110) {
                throw new Error("Fees must be a positive number");
            }
        },
    },
});

export default mongoose.model("Student", studentSchema);