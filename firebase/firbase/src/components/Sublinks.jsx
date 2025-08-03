import React from 'react'
import { Link } from 'react-router-dom'

export default function Sublinks({data}) {
  

  return (
        <div className="flex flex-col space-y-4 px-4 py-5">
            {
            data.map((v, i) => (
                <div
                    key={i}
                    className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow-md transition duration-200 ease-in-out"
                    style={{
                        borderBottom: "1px solid #333",
                        padding: "1rem",
                    }}
                >
                    <Link to={v.link} className="block text-center font-semibold">
                        {v.name}
                    </Link>
                </div>
            ))}
        </div>
  )
}
