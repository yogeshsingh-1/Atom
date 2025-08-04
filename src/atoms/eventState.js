import { selector } from "recoil";
import { countState } from "./count";
export const evenState = selector({
    key : "evenState",
    get : ({get})=>{
        
        if(get(countState) % 2 === 0 ) return "Even";
    }
})