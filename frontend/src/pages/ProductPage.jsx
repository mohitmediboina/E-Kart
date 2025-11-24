import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { BACKEND_URL } from "../config/config.js";

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);

  // Fetch product details
  useEffect(() => {
    fetch(`${BACKEND_URL}/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
      });
  }, [id]);

  // Fetch related products when category is available
  useEffect(() => {
    if (!product || !product.category?.slug) return;

    fetch(`${BACKEND_URL}/products/category/${product.category.slug}`)
      .then((res) => res.json())
      .then((data) => {
        // remove same product from list
        setRelated(data.filter((p) => p._id !== product._id));
      });
  }, [product?.category?.slug]); // 🚀 correct dependency

  if (!product) return <p>Loading...</p>;

  return (
    <>
      <Header />
      <div className="p-4 mx-20">
        <div className="overflow-x-auto category flex gap-2">
          {product.images.map((p) => {
            return (
              <img src={p} className="w-full mb-4 max-w-[320px] rounded" />
            );
          })}
        </div>

        <div className="flex gap-6">
          <h1 className="font-bold text-2xl mb-2">{product.title}</h1>
          {product.price > 50 && (
            <button className="bg-red-600 hover:bg-red-700 mb-2 text-white text-[12px] rounded px-2 ">
              Limited
            </button>
          )}
        </div>

        <p className="mb-4 max-w-5/6">{product.description}</p>
        <div className="flex gap-5 items-center ">
          <p className="text-4xl mb-4 font-semibold ">₹{product.price}</p>
          <div className="flex items-center justify-center  justify-between mt-1"></div>
        </div>

        <div className="flex w-1/2 gap-3 ">
          <button className="min-w-[100px] bg-yellow-100 border p-2 text-md  rounded-xs rounded border-amber-500">
            Add to Cart
          </button>
          <button className="min-w-[100px] bg-yellow-400 font-semibold border p-2 text-xl rounded-xs rounded border-yellow-200">
            Buy
          </button>
        </div>

        <p className="text-md m-2">
          {product.rating} {"⭐".repeat(Math.round(product.rating))}
        </p>

        {/* Related Products */}
        <h2 className="mt-10 font-bold text-lg">Related Products</h2>

        <div className="flex flex-wrap">
          {related.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
