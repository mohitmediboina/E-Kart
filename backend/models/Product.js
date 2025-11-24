import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  id: Number,
  name: String,
  slug: String,
  image: String,
  creationAt: Date,
  updatedAt: Date
}, { _id: false });

const productSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  title: String,
  slug: String,
  price: Number,
  description: String,
  rating:Number,

  category: categorySchema,

  images: [String],

  creationAt: Date,
  updatedAt: Date
});

export default mongoose.model("Product", productSchema);
