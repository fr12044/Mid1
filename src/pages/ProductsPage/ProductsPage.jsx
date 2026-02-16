import React, { useEffect, useState } from "react";
import ProductList from "../../components/ProductList/ProductList.jsx";

function ProductsPage() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        const q = query.trim()
        const url = q
        ? `https://dummyjson.com/products/search?q=${encodeURIComponent(q)}`
        : "https://dummyjson.com/products"

        fetch(url)
        .then((res) => res.json())
        .then((data) => {
            const list = Array.isArray(data.products) ? data.products : []
            setProducts(list)
            setNotFound(list.length == 0)
        })
        .catch(() => {setProducts([]); setNotFound(true)})
    }, [query])

    return (
        <div className="products-page">
            <div className="products-page__header">
            <h1 className="products-page__title">Каталог товаров</h1>
            <input className="products-page__input" value={query} onChange={(e) => setQuery(e.target.value)}placeholder="Поиск..."/>
            </div>
            {notFound ? (<div className="products-page__empty">Товары не найдены</div>) : (<ProductList products={products} />)}
        </div>
    )
}

export default ProductsPage;