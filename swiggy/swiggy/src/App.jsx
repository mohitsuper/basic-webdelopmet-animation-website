import React from 'react'
import "./App.css"
import Layout from './comments/Layout/Layout'
import Category from './comments/category.jsx/category'
import ResturentFile from './comments/Returent/ResturentFile'
import Products from './comments/products/Products'
import City from './comments/city/City'

export default function App() {
  return (
    <Layout>
        <Category/>
        <ResturentFile/>
        <Products/>
        <City/>
    </Layout>
  )
}
