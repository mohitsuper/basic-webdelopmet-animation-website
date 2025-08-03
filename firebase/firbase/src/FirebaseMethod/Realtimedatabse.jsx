// import React from 'react'
// import {getDatabase,set,ref} from 'firebase/database'
// import {app} from './firebase/Firebse'

// export default function Realtimedatabase() {
//   let Senddata =(username,name,phoneno)=>{
//       console.log(username,name,phoneno) 
//       const db = getDatabase(app);
//       set(ref(db,'student/'+username),{
//         name:name,
//         phoneno:phoneno,
//       })
//   }
//   return (
//     <div>
     
//       <h1>Send a data</h1>
//       <button onClick={()=>Senddata("13","ramesh","23344455")}>ok</button>
//     </div>
//   )
// }
