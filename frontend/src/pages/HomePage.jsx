import { useEffect, useState } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import ProductCategory from "../components/ProductCategory";
import ImageSlider from "../components/ImageSlider";
import showcategory from "../../public/showcategory.jpg";
import Footer from "../components/Footer";
import { BACKEND_URL } from "../config/config.js";

export default function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${BACKEND_URL}/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="category">
      <Header />

      <ImageSlider products={products} />
      {/* <Hero /> */}

      <div className="shadow-amber-100 shadow-md">
        <img src={showcategory} className="w-full h-full" alt="" />
      </div>

      {["clothes", "electronics", "shoes", "furniture", "miscellaneous"]
        .map((c) => (
          <ProductCategory key={c} category={c} products={products} />
      ))}
      <Footer/>
    </div>
  );
}
