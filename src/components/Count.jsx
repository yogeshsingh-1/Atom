import React from 'react'
import { useRecoilValue } from 'recoil'
import {countState} from '../store/atoms/count'

const Count = () => {
    const count = useRecoilValue(countState); 
    console.log("count re-render");
  return (
    <div>
        <h3>Count : {count}</h3>
        
    </div>
  )
}

export default Count;