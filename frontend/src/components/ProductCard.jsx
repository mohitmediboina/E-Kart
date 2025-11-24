import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {

  const navigate = useNavigate();
  return (
    <div
       onClick={() => navigate(`/product/${product._id}`)}
      className="
        w-[50%]
        sm:w-fit
        md:w-fit
        relative 
        sm:h-[300px]
        rounded p-1
        transition-colors duration-300 overflow-hidden  bg-white
      "
    >
      {/* IMAGE WRAPPER */}
      <div className="relative h-[60%] w-full cursor-pointer overflow-hidden">
        <img
          className="h-full w-full object-cover rounded-t cursor-pointer"
          src={product.images}
          alt={product.title}
        />

        {/* FLOATING ADD BUTTON */}
        <button
          className="absolute bottom-2 right-2 z-10 cursor-pointer
                     w-[36px] h-[36px] sm:w-[40px] sm:h-[40px]
                     rounded-full flex items-center justify-center
                     bg-amber-300 hover:bg-amber-400 shadow-md
                     text-xl active:scale-95 cursor-pointer"
        >
          +
        </button>
      </div>

      <div className="p-2">
        <h3 className="text-sm font-semibold cursor-pointer hover:text-orange-700">
          {product.title.length > 20
            ? product.title.substring(0, 20) + "..."
            : product.title}
        </h3>

        <p className="hidden md:block text-xs cursor-pointer font-extralight">
          {product.description.length > 25
            ? product.description.substring(0, 25) + "..."
            : product.description}
        </p>

        <div className="flex items-center  justify-between mt-1">
          <p className="text-xl">₹{product.price}</p>

          {product.price > 50 && (
            <button className="bg-red-600 hover:bg-red-700 text-white text-[12px] rounded px-2 py-0.5">
              Limited
            </button>
          )}
        </div>

        <p className="text-sm mt-1">
          {product.rating} {"⭐".repeat(Math.round(product.rating))}
        </p>
      </div>
    </div>
  );
}
