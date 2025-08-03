import React from 'react'
import Heading from '../../minicommntes/Heading'
import ProductsData from '../../minicommntes/Products'
import Line from '../../minicommntes/Line'


export default function Products() {

 let filters = {name:["filter","sort by","fast delvery","New on swiggy","reting 4.0+","pure vag","offers","rs 300-rs. 600","lass than rs. 300"],}

  return (
    <div className='px-[10vw] py-[1vw] '>
        <Heading data={"Restaurants with online food delivery in Delhi"}/>
        <div className="filters flex gap-5 py-5">
            {
                filters.name.map((v,i)=>{
                    return(
                    <div style={{
                       wordBreak:"nowrap",
                       whileSpace:"nowrap",
                    }}
                    className="filter border  rounded-[100px] px-[15px] py-[5px]">
                        <span className=''>{v}</span>
                    </div>
                    )
                })
            }
        </div>

        <div className="products grid grid-cols-4 gap-[2vw]">
          <ProductsData/>
        </div>
        <Line val={"p-0"}/>
    </div>
  )
}
