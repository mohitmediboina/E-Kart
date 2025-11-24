export default function Filters({ setCategory , products}) {

  console.log(products);
  const categories = Array.from(
    new Set(products.map((p)=>p.category?.name))
  )
  console.log("categoriy",categories);
  return (
    <div style={{ padding: "10px 20px" }}>
      <select
        onChange={(e) => setCategory(e.target.value)}
        style={{ padding: "8px", borderRadius: "5px" }}
      >
        <option value="">All Categories</option>
        {categories.map((cat)=>(
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
    </div>
  );
}
