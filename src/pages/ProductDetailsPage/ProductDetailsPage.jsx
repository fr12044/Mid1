import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetailsPage() {
    const { id } = useParams()

    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        setLoading(true)
        setError(null)
        setProduct(null)

        fetch(`https://dummyjson.com/products/${id}`)
        .then((r) => {
            if (!r.ok) throw new Error("Ошибка загрузки товара")
            return r.json()
        })
        .then((d) => {setProduct(d); setLoading(false)})
        .catch((e) => {setError(e.message || "Ошибка"); setLoading(false)})
    }, [id]);

    if (loading) {
        return <div className="product-details product-details--state">Loading...</div>
    }

    if (error) {
        return <div className="product-details product-details--state">{error}</div>
    }

    if (!product) {
        return <div className="product-details product-details--state">Нет данных о продукте</div>
    }

    return (
        <div className="product-details">
            <div className="product-details__top">
                <Link className="product-details__back" to="/">Назад</Link>
                <h1 className="product-details__title">{product.title}</h1>
            </div>

            <div className="product-details__content">
                <div className="product-details__media">
                <img className="product-details__img" src={product.thumbnail} alt={product.title}/>
                </div>

                <div className="product-details__card">
                <div className="product-details__row">
                    <span className="product-details__label">title:</span>
                    <span className="product-details__value">{product.title}</span>
                </div>

                <div className="product-details__row">
                    <span className="product-details__label">description:</span>
                    <span className="product-details__value">{product.description}</span>
                </div>

                <div className="product-details__row">
                    <span className="product-details__label">price:</span>
                    <span className="product-details__value">${product.price}</span>
                </div>

                <div className="product-details__row">
                    <span className="product-details__label">discountPercentage:</span>
                    <span className="product-details__value">{product.discountPercentage}</span>
                </div>

                <div className="product-details__row">
                    <span className="product-details__label">rating:</span>
                    <span className="product-details__value">{product.rating}</span>
                </div>

                <div className="product-details__row">
                    <span className="product-details__label">stock:</span>
                    <span className="product-details__value">{product.stock}</span>
                </div>

                <div className="product-details__row">
                    <span className="product-details__label">brand:</span>
                    <span className="product-details__value">{product.brand}</span>
                </div>

                <div className="product-details__row">
                    <span className="product-details__label">category:</span>
                    <span className="product-details__value">{product.category}</span>
                </div>

                <div className="product-details__row">
                    <span className="product-details__label">weight:</span>
                    <span className="product-details__value">{product.weight}</span>
                </div>

                <div className="product-details__row">
                    <span className="product-details__label">availabilityStatus:</span>
                    <span className="product-details__value">{product.availabilityStatus}</span>
                </div>
                </div>
            </div>
        </div>
    )
    }

export default ProductDetailsPage;