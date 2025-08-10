import React from 'react';
import product from './product';

function Description() {
  return (
    <p className="text-center">
      <strong>Description:</strong> {product.description}
    </p>
  );
}

export default Description;
