import React, { useContext, useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { Context } from '../commenData/Context';

const Descriped = () => {
  let  Location = useLocation()
  let productData = useContext(Context)
  let id = Location.pathname.split('/')[2];
  
  // const [item, setItme] = useState(null);
  console.log(productData.product.find((v,i)=>v.id== id));
  let item = productData.product.find((v,i)=>v.id== id)
  
  return (
    <div className="p-4  rounded shadow-md h-screen bg-white">
      <h1 className="text-2xl font-bold py-10 text-center">{item.title}</h1>
      <div className='flex  xl:flex-row flex-col '>
      
      <img src={item.images[0]} alt={item.title} className="w-full h-80 mb-10 object-cover mt-4 " />
      <div>

      <p className="mt-2">{item.description}</p>
      <span className="text-lg font-bold text-orange-500">${item.price}</span>
      <div className="mt-4">
        <button className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded">
          Add to Cart
        </button>
      </div>
      </div>
      </div>
    </div>
  );
};

export default Descriped;