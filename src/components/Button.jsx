import React from 'react'
import {countState} from '../store/atoms/count'
import { useSetRecoilState } from 'recoil'

const Button = () => {
    const setCount = useSetRecoilState(countState);
    console.log("Button Re-render");
  return (
    
<div>
    <button onClick={()=>setCount((prev)=>prev + 2)}>Increase Count</button>
    <button onClick={()=>setCount((prev)=>prev - 1)}>Decrease Count</button>
</div>
  )
}

export default Button