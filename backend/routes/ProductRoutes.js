import express from "express";
import Product from "../models/Product.js";

const router = express.Router();


router.get("/", (req, res) => {

    res.send("product routes")

})


router.get("/products", async (req, res) => {
    try {

        const data = await Product.find({});
        res.status(200).json(data)

    } catch (error) {
        res.status(400).json({
            error: error
        })
    }
})


router.get("/products/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id)
            .populate("category", "name description");

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(product);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


router.get("/products/category/:name", async (req, res) => {
    try {
        const categoryName = req.params.name;

        // find the category
       

        // find products in this category
        let products = await Product.find({ })
        
        products = products.filter((p)=>{
            return p.category.slug === categoryName;
        })

        res.json(products);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});



router.get("/search", async (req, res) => {
    try {

        const q = req.query.q || "";
        console.log(q);

        if (!q.trim()) {
            return res.status(200).json([]);
        }

        const results = await Product.find({ title: { $regex: q, $options: "i" } }).limit(10).select("title")
        res.status(200).json(results)
    } catch (error) {
        res.status(400).json({
            error: error
        })
    }
})

router.get("/s/results", async (req, res) => {
    try {

        const q = req.query.q || "";
        console.log(q);

        if (!q.trim()) {
            return res.status(200).json([]);
        }

        const results = await Product.find({ title: { $regex: q, $options: "i" } }).limit(10)
        res.status(200).json(results)
    } catch (error) {
        res.status(400).json({
            error: error
        })
    }
})


export default router;