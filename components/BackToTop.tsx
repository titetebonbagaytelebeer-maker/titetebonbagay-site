import { useEffect, useState } from 'react'

export default function BackToTop(){
  const [show,setShow] = useState(false)
  useEffect(()=>{
    const onScroll = ()=> setShow(window.scrollY>300)
    window.addEventListener('scroll',onScroll)
    return ()=>window.removeEventListener('scroll',onScroll)
  },[])
  if(!show) return null
  return (
    <button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} className="toTop">
      <div className="w-10 h-10 rounded-full bg-botecoCard flex items-center justify-center text-gray-200">↑</div>
    </button>
  )
}
