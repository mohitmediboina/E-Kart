import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { BACKEND_URL } from "../config/config.js";

export default function SearchPage() {
  const [params] = useSearchParams();
  const q = params.get("q") || "";

  const [products, setProducts] = useState([]);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(false);

  // Filters
  const [categoryFilter, setCategoryFilter] = useState("");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");

  // Fetch search results
  useEffect(() => {
    if (!q.trim()) return;

    // setLoading(true);
    fetch(`${BACKEND_URL}/s/results?q=${encodeURIComponent(q)}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);

        // Reset all filters when search changes
        setCategoryFilter("");
        setPriceMin("");
        setPriceMax("");
        setRatingFilter("");
      })
      .finally(() => setLoading(false));
  }, [q]);

  // Derived filtered products (no state, no effect)
  const filteredProducts = useMemo(() => {
    let temp = [...products];

    if (categoryFilter) {
      temp = temp.filter(
        (p) =>
          String(p.category?.name || "").toLowerCase() ===
          categoryFilter.toLowerCase()
      );
    }

    if (priceMin) {
      const min = Number(priceMin);
      if (!isNaN(min)) temp = temp.filter((p) => p.price >= min);
    }

    if (priceMax) {
      const max = Number(priceMax);
      if (!isNaN(max)) temp = temp.filter((p) => p.price <= max);
    }

    if (ratingFilter) {
      temp = temp.filter(
        (p) => Math.round(Number(p.rating || 0)) >= Number(ratingFilter)
      );
    }

    return temp;
  }, [products, categoryFilter, priceMin, priceMax, ratingFilter]);

  // Fetch related products
  useEffect(() => {
    const cat = products?.[0]?.category?.slug;
    if (!cat) return;

    fetch(`${BACKEND_URL}/products/category/${encodeURIComponent(cat)}`)
      .then((res) => res.json())
      .then((data) => {
        const ids = new Set(products.map((p) => p._id));
        setRelated(Array.isArray(data) ? data.filter((p) => !ids.has(p._id)) : []);
      });
  }, [products]);

  const clearFilters = () => {
    setCategoryFilter("");
    setPriceMin("");
    setPriceMax("");
    setRatingFilter("");
  };

  const categoryOptions = Array.from(
    new Set(products.map((p) => p.category?.name).filter(Boolean))
  );

  return (
    <>
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* FILTER SIDEBAR */}
          <aside className="md:w-64 bg-white border rounded-lg p-4 shadow-sm h-fit">
            <div className="flex justify-between mb-4">
              <h2 className="text-lg font-semibold">Filters</h2>
              <button
                onClick={clearFilters}
                className="text-sm text-amber-600 hover:underline"
              >
                Clear
              </button>
            </div>

            {/* Category */}
            <div className="mb-4">
              <label className="font-medium text-sm">Category</label>
              <select
                className="w-full border px-3 py-2 rounded mt-1"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="">All</option>
                {categoryOptions.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div className="mb-4">
              <label className="font-medium text-sm">Price Range</label>
              <div className="flex gap-2 mt-1">
                <input
                  type="number"
                  value={priceMin}
                  placeholder="Min"
                  className="w-full border px-2 py-1 rounded"
                  onChange={(e) => setPriceMin(e.target.value)}
                />
                <input
                  type="number"
                  value={priceMax}
                  placeholder="Max"
                  className="w-full border px-2 py-1 rounded"
                  onChange={(e) => setPriceMax(e.target.value)}
                />
              </div>
            </div>

            {/* Rating */}
            <div>
              <label className="font-medium text-sm">Rating</label>
              <select
                className="w-full border px-3 py-2 rounded mt-1"
                value={ratingFilter}
                onChange={(e) => setRatingFilter(e.target.value)}
              >
                <option value="">All Ratings</option>
                <option value="4">4★ & above</option>
                <option value="3">3★ & above</option>
                <option value="2">2★ & above</option>
                <option value="1">1★ & above</option>
              </select>
            </div>
          </aside>

          {/* RESULTS SECTION */}
          <main className="flex-1">
            <h1 className="text-2xl font-bold mb-4">
              Results for <span className="text-amber-600">{q}</span>
            </h1>

            {loading ? (
              <p className="text-center py-12">Loading...</p>
            ) : filteredProducts.length === 0 ? (
              <p className="text-gray-600">No results found.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredProducts.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
            )}

            {/* Recommended */}
            <h2 className="mt-10 text-xl font-semibold">Recommended</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
              {related.length ? (
                related.map((p) => <ProductCard key={p._id} product={p} />)
              ) : (
                <p>No recommended products</p>
              )}
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </>
  );
}
