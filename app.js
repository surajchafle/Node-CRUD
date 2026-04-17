import express from "express";
import connectdb from "./DB/connectdb.js";
import router from "./routes/routes.js";

const app = express();
const port = 3000; 
const DATABASE_URL = process.env.DATABASE_URL||"mongodb://localhost:27017";

connectdb(DATABASE_URL);

// Middleware to parse JSON bodies
app.use(express.json());

//routes
app.use("/", router);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
