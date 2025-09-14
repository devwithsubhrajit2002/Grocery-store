import React from 'react';

const ProductItem = ({ product }) => {
    return (
        <div>
            <h3>{product.name}</h3>
            <p>{product.price}</p>
        </div>
    );
};

export default ProductItem;
