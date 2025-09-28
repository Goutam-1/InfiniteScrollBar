import React, { useCallback, useState } from 'react'
import './App.css'


function App() {
  const [data,setData]=useState([...new Array(50)])

  function handleScroll(e){
      let eleH=e.target.clientHeight      
      let  scrolHeight =e.target.scrollHeight
      console.log(scrolHeight);
      
      let scrolTop =Math.round(e.target.scrollTop)
      let tr=scrolHeight-(eleH+scrolTop)
    if(tr<20)
{
  setData([...new Array(data.length+10)])
}

  }


  return (<>

             <div className='main' onScroll={handleScroll}>
                 { data.map((_,index)=>{
                     return <div className="page" key={index}> {index+1}</div>

                  })}
             </div>
      
    
    </>)
}

export default App
