import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetailsPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);

    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Ошибка загрузки товара");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Загрузка</p>;
  if (error) return <p>{error}</p>;
  if (!product) return null;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{product.title}</h2>
      <img src={product.thumbnail} alt={product.title} width="300" />

      <p><strong>Описание:</strong> {product.description}</p>
      <p><strong>Цена:</strong> ${product.price}</p>
      <p><strong>Скидка:</strong> {product.discountPercentage}%</p>
      <p><strong>Рейтинг:</strong> {product.rating}</p>
      <p><strong>Сток:</strong> {product.stock}</p>
      <p><strong>Бренд:</strong> {product.brand}</p>
      <p><strong>Категория:</strong> {product.category}</p>
      <p><strong>Вес:</strong> {product.weight}</p>
      <p><strong>Статус:</strong> {product.availabilityStatus}</p>
    </div>
  );
}

export default ProductDetailsPage;
