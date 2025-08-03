import React, { useState } from 'react'
import "../category.jsx/category.css"
import { categoryData } from '../../../public/asstes/data/categoryData';
import Heading from '../../minicommntes/Heading';
import { RiTranslate } from 'react-icons/ri';
import Button from '../../minicommntes/Button';
import Line from '../../minicommntes/Line';


export default function Category() {

    let [Moving,setMoving] = useState(0);
    
    let increment=()=>{
        if(!(Moving == 1800)){
            setMoving(Moving +100)
        }
        console.log(Moving)
    }

    let decrement=()=>{
        if(!(Moving == 0)){
            setMoving(Moving -100)
        }
        console.log(Moving)
    }
  return (
    <div className='px-[10vw] py-[1vw]'>
       <div className='category-container flex justify-between py-[2vw]'>
        <Heading data={"What's your mind?"}/>
        <Button decrement={decrement} increment={increment} Moving={Moving} val={"1800"}/>
       </div>
      <div className="category-container  ">
        {
            categoryData.map((v,i)=>{
                return(
                    <div 
                    style={{
                         transform:`translateX(-${Moving}%)`,
                         transition:"ease all 0.5s"
                     }}
                    className="c-item w-[10vw] h-10vw] mr-[2vw]  inline-block" key={i}>
                        <img src={`/asstes/images/${v.image}`} className="h-full w-full object-cover" alt="" />
                    </div>
                )
            })
        }
      </div>
      <Line/>
    </div>

  )
}
