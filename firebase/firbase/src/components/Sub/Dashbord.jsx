import React, { useContext, useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { Context } from '../../commenData/Context';
export default function Dashboard() {
  const [products, setProducts] = useState([]);

   // Initialize as an empty array
  let navigate =useNavigate();
  let localtion = useLocation();
  let conLocation = useContext(Context)
  conLocation.setProduct(products)
  conLocation.setCount(localtion.state)
  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(data => setProducts(data.products)) // Access the products array
      .catch(error => console.error('Error fetching products:', error)); // Handle any errors
  }, []);

  return (
    <div className='bg-gray-100 h-full w-full'>
      <div className="banner">
        <img
          src="./images/Untitled design.png"
          className='w-full h-64 object-cover'
          alt="Banner"
        />
      </div>

      <div className="items flex flex-wrap justify-center p-4">
        {products.length > 0 ? (
          products.map((product) => {
            const { images, id, price, rating, title, description } = product; // Ensure description is included
            
            return (
              <div key={id} className="max-w-sm rounded overflow-hidden shadow-lg m-4">
                <img src={images[0]} alt={title} className="w-full h-48 object-cover" /> {/* Access the first image */}
                <div className="px-6 py-4">
                  <h2 className="font-bold text-lg mb-2">{title}</h2>
                  <p className="text-gray-700 text-base">{description}</p>
                  <span className="text-lg font-bold text-orange-500">${price}</span>
                  <button className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded" >
                  <Link to={`/descriped/${id}`}>
                    Buy Now
                  </Link>
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center">Loading products...</p>
        )}
      </div>
    </div>
  );
}