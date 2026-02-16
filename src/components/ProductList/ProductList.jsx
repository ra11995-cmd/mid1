import ProductCard from "../ProductCard/ProductCard";

function ProductList({ products }) {
  if (!products?.length) return <p>Товары не найдены</p>;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;
