import React from "react";
import { RiArrowRightLine } from "react-icons/ri";
import { RiArrowLeftLine } from "react-icons/ri";


export default function Button({decrement,increment,Moving,val}) {
  return (
    <div className="button flex gap-3">
      <div
        className={`left ${(Moving ==0)?"bg-[#ccc]":"bg-[#eee]"}  h-[2vw] w-[2vw] rounded-full  flex justify-center items-center`}
        onClick={decrement}
      >
        <RiArrowLeftLine />
      </div>
      <div
        className={`right bg-[#eee] h-[2vw] w-[2vw] rounded-full  flex justify-center items-center ${(Moving ==val)?"bg-[#ccc]":"bg-[#eee]"}`}
        onClick={increment}
      >
        <RiArrowRightLine />
      </div>
    </div>
  );
}
