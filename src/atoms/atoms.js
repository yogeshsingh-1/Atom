import {atomFamily} from 'recoil';
import { atom } from 'recoil';
export const todoItemAtom = atomFamily({
    key : 'todoItemAtom',
    default : (id)=>({
        id,
        title  : `Todo Item ${id}`,
        completed : false
    })
})
// atoms/userAtom.js


export const userAtom = atom({
  key: 'userAtom',        // unique ID
  default: 'Guest',       // default value
});
