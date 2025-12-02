import axios from 'axios';
import { useState} from 'react'
import {useEffect} from 'react'
import Card from './components/Card';
const App = () => {
  const [userdata, setUserData] = useState([])
  const [index, setIndex] = useState(1)
  const Getdata = async () =>{
    const logic = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(logic.data)
    console.log(logic.data);
    
    
  }
  useEffect(() => {
    Getdata()
  }, [index])
  
  let printUserData = <div className='text-gray-500 absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 font-semibold'>Loading..</div>
  if(userdata.length>0){
    printUserData = userdata.map((elem,idx)=>{
      return <div key={idx}>
        <Card elem={elem} />
      </div>
    })
      }
  return (
    <div className='bg-black overflow-auto p-4 h-screen text-white'>
      
        <div className='flex h-[82%] flex-wrap text-white  gap-4 p-2'>
          {printUserData}
        </div>
        <div className=' flex justify-center item-center gap-6 p-4'>
          <button 
          style={{opacity:index==1?0.5:1}}
          
          className='bg-amber-300 text-black rounded px-4 py-2 font-semibold text-sm cursor-pointer active:scale-95' 
          onClick={()=>{
            console.log("prev button click");
            if(index>1){
              setIndex(index-1)
              setUserData([])
              printUserData='Loading...'
            }
            

          }}>
            Prev
            </button>
            <h4 className='font-semibold text-gray-500'>Page: {index}</h4>
          <button className='bg-amber-300 text-black rounded px-4 py-2 font-semibold text-sm cursor-pointer active:scale-95' 
          onClick={()=>{
            console.log("next button click");
            setIndex(index+1)
            setUserData([])
            printUserData = 'Loading..'

          }}>
            Next
            </button>
        </div>
      
    </div>
  )
}

export default App
