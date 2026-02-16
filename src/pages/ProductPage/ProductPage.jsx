import { useState, useEffect } from "react";
import ProductList from "../../components/ProductList/ProductList";

function ProductPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const url = search
      ? `https://dummyjson.com/products/search?q=${search}`
      : "https://dummyjson.com/products";

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(() => {
        setError("Ошибка");
        setLoading(false);
      });
  }, [search]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Каталог товаров</h1>

      <input
        type="text"
        placeholder="Поиск..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "10px", width: "300px", marginBottom: "20px" }}
      />

      {loading && <p>загрузка</p>}
      {error && <p>{error}</p>}

      <ProductList products={products} />
    </div>
  );
}

export default ProductPage;
