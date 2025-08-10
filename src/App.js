
 import React from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';

function App() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Product Details</h1>
      <div className="card shadow rounded p-4">
        <Image />
        <Name />
        <Price />
        <Description />
      </div>
      {/* Optional: Add a CTA or footer here */}
    </div>
  );
}

export default App;







    
