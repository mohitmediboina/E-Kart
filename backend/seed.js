import mongoose from "mongoose";
import Product from "./models/Product.js";
import productsData from "./sampleData/productsData.js";

try {
    await mongoose.connect("mongodb://127.0.0.1:27017/ecommerce_app")
    console.log("Database connected");
} catch (error) {
    console.log("Database Error");
}


(async () => {
    try {
        console.log("deleting ");
        await Product.deleteMany();
        console.log("deleted staring insertion ");
        await Product.insertMany(productsData);
        console.log("insertion Done ");


    } catch (error) {
        console.log("Failed to Seed Data", error);
    }
    finally {
        process.exit()
    }
})()



