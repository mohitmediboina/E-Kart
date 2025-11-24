import express from "express"
import cors from "cors"
import productRoutes from "./routes/ProductRoutes.js"
import mongoose from "mongoose";

const app = express();

app.use(cors())
app.use(express.json())

app.use("/", productRoutes)


try {
    await mongoose.connect("mongodb://127.0.0.1:27017/ecommerce_app")
    console.log("DataBase Connected");
} catch (error) {
    console.log("Connection Failed");
}

app.listen(8000, ()=>{
    console.log("Server Started http://localhost:8000");
})
