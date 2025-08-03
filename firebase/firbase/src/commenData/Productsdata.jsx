import React, { useEffect } from 'react'

useEffect(()=>{
    fetch('https://dummyjson.com/products')
     .then(res => res.json())
      .then(console.log);
})
export default function Productsdata() {
   
  return (
    <div>Productsdata</div>
  )
}
