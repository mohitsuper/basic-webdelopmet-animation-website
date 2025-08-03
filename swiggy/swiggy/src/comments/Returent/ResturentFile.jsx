import React, { useState } from 'react'
import Heading from '../../minicommntes/Heading'
import Button from '../../minicommntes/Button'
import { Resturentdata } from '../../../public/asstes/data/restaurantChains'
import "../Returent/resturent.css"
import Line from '../../minicommntes/Line'

export default function ResturentFile() {

  let [Moving,setMoving] = useState(0);
    
  let increment=()=>{
      if(!(Moving == 800)){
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
      <div className="heading flex justify-between items-center pb-[2vw]">
        <Heading data={"top resturent in chinis food"}/>
        <Button increment={increment} decrement={decrement} Moving={Moving} val={"800"}/>
      </div>

      <div style={{
        whiteSpace:"nowrap",
        wordBreak:"nowrap",
      }}
       className="r-container w-full overflow-x-scroll">
      {
        Resturentdata.map((v,i)=>{
          return(
            <div style={{
              transform: `translateX(-${Moving}%)`,
            }}  className="itmes w-[23%] inline-block mr-[2vw] duration-[0.5s]">
              <div className="itmes-left w-full h-[23vh]  rounded-xl overflow-hidden relative ">
                <img src={`/asstes/images/${v.image}`} className='w-full h-full object-cover' alt="" />
                <h1>{v.offer}</h1>
              </div>
              <div className="r-text px-1">
                <h1 className='py-0 text-xl font-bold capitialize'>{v.name}</h1>
                <p className='flex text-xl font-[500] gap-1 items-center '><span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" role="img" aria-hidden="true" strokeColor="rgba(2, 6, 12, 0.92)" fillColor="rgba(2, 6, 12, 0.92)"><circle cx="10" cy="10" r="9" fill="url(#StoreRating20_svg__paint0_linear_32982_71567)"></circle><path d="M10.0816 12.865C10.0312 12.8353 9.96876 12.8353 9.91839 12.865L7.31647 14.3968C6.93482 14.6214 6.47106 14.2757 6.57745 13.8458L7.27568 11.0245C7.29055 10.9644 7.26965 10.9012 7.22195 10.8618L4.95521 8.99028C4.60833 8.70388 4.78653 8.14085 5.23502 8.10619L8.23448 7.87442C8.29403 7.86982 8.34612 7.83261 8.36979 7.77777L9.54092 5.06385C9.71462 4.66132 10.2854 4.66132 10.4591 5.06385L11.6302 7.77777C11.6539 7.83261 11.706 7.86982 11.7655 7.87442L14.765 8.10619C15.2135 8.14085 15.3917 8.70388 15.0448 8.99028L12.7781 10.8618C12.7303 10.9012 12.7095 10.9644 12.7243 11.0245L13.4225 13.8458C13.5289 14.2757 13.0652 14.6214 12.6835 14.3968L10.0816 12.865Z" fill="white"></path><defs><linearGradient id="StoreRating20_svg__paint0_linear_32982_71567" x1="10" y1="1" x2="10" y2="19" gradientUnits="userSpaceOnUse"><stop stop-color="#21973B"></stop><stop offset="1" stop-color="#128540"></stop></linearGradient></defs></svg></span>{v.rating} . {v.maxTime } - {v.minTime}mins</p>

                <p style={{
                  lineHeight:1.1,
                }} className='text-lg text-[#00000089] py-1'>{v.title} <br />{v.place}</p>
              </div>
            </div>
          )
        })
      }
      </div>      

       <Line/>
    </div>
  )
}
