import React from 'react';
import product from './product';

function Price() {
  return (
    <p className="text-center">
      <strong>Price:</strong> {product.price}
    </p>
  );
}

export default Price;
