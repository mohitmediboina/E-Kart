import React from "react";
import ProductCard from "./ProductCard.jsx";

const ProductCategory = ({ products, category }) => {
  console.log(products);
  function capitalizeFirstLetterAndLowercaseRest(str) {
    if (typeof str !== "string" || str.length === 0) {
      return ""; // Handle empty or non-string input
    }
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  return (
    <div className="border border-t-[2px] border-stone-200 mx-auto">
      <div className="">
        <h2 className="font-semibold text-xl p-2">
          {capitalizeFirstLetterAndLowercaseRest(category)}
        </h2>
      </div>

      <div className="flex items-center justify-center w-full p-[3%]">
        <div className="flex flex-wrap items-center justify-center  category  overflow-auto w-full flex-row h-[30%]">
          {products
            .filter((p) => {
              return p.category.slug === category;
            })
            .map((p) => {
              return <ProductCard key={p._id} product={p} />;
            })}
        </div>
      </div>
    </div>
  );
};

export default ProductCategory;
