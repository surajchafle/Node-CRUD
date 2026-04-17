import mongoose from "mongoose";

const connectdb = async (DATABASE_URL) => {
  try {
    const DB_OPTION = {
      dbName: 'crud',
    };

    const data = await mongoose.connect(DATABASE_URL, DB_OPTION);
    if (data) {
        console.log("MongoDB connected successfully");
    } else {
        console.log("Failed to connect to MongoDB");
    }   
    
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};

export default connectdb;