import React, { useEffect, useState } from 'react'
import axios from 'axios'
const App = () => {

   const [UserData, setUserData] = useState([]);
   const [index, setindex] = useState(1)
    async function getdata(){
       const res=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
       
       setUserData(res.data);
     }
     useEffect(function(){
       getdata();
     },[index])

     let printData= <h3 className='text-gray-600 text-7xl flex items-center justify-center absolute top-1/2 left-1/2 text-sm'>loading.....</h3>
     if(UserData.length>0){
        printData=UserData.map((ele,idx)=>{
          
          return <div key={idx}>
            <a href={ele.url} target='_blank'/>
            <div className='h-40 w-44 overflow-hidden rounded-xl'>
                <img className='h-full object-cover w-full' src={ele.download_url} alt="" />
          </div>
          <h2>{ele.author}</h2>
          </div>
        })
     }
  return (
    <div className='bg-black h-screen text-white p-4 overflow-auto'>
       
        <div className='flex flex-wrap gap-5 mt-5'>
          {printData}
        </div>
        <div className='flex items-center justify-center gap-6 mt-4 absolute bottom-2 left-1/2'>
        <div className='bg-amber-600 px-4 py-2  rounded text-sm text-black active:scale-95 cursor-pointer' onClick={()=>{
          if(index==0) setindex(30)
          else setindex(index-1)
        setUserData([])
        }} >Prev</div>
        <h4>Page {index}</h4>
        <div className='bg-amber-600 px-4 py-2  rounded text-sm text-black active:scale-95 cursor-pointer' onClick={()=>{
          if(index==30) setindex(1);
          else setindex(index+1)
          setUserData([])
          }}>Next</div>
        </div>
    </div>
    
  )
}

export default App
