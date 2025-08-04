import React from 'react'
import { evenState } from '../store/atoms/eventState'
import { useRecoilValue } from 'recoil'
const Event = () => {
    const even = useRecoilValue(evenState);
    console.log("even component re-render");
   return (
    <div>
        {even === "Even" && <h4>It is {even}</h4>}
    </div>
  )
}

export default Event