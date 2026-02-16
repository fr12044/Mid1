import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
    return (
        <Link to={`/products/${product.id}`} className="product-card">
            <div className="product-card__thumb">
                <img className="product-card__img" src={product.thumbnail} alt={product.title}/>
            </div>

            <div className="product-card__body">
                <div className="product-card__title">{product.title}</div>

                <div className="product-card__row">
                <span className="product-card__label">Price:</span>
                <span className="product-card__value">${product.price}</span>
                </div>

                <div className="product-card__row">
                <span className="product-card__label">Category:</span>
                <span className="product-card__value">{product.category}</span>
                </div>

                <div className="product-card__row">
                <span className="product-card__label">Rating:</span>
                <span className="product-card__value">{product.rating}</span>
                </div>

                <div className="product-card__row">
                <span className="product-card__label">Brand:</span>
                <span className="product-card__value">{product.brand}</span>
                </div>
            </div>

            <div className="product-card__footer">
                <button className="product-card__more">Подробнее</button>
            </div>
        </Link>
    )
}

export default ProductCard;