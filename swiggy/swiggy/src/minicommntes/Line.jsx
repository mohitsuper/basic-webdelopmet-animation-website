import React from 'react'

export default function Line({val}) {
  return (
    <div className={`line w-full h-[2px] bg-[#00000010] mt-[4vw] rounded-full ${val}`}></div>
  )
}
