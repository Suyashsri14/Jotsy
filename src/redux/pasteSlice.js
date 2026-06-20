/* eslint-disable no-unused-vars */
import { createSlice } from '@reduxjs/toolkit'
import {  toast } from 'react-toastify';
 

export const pasteSlice = createSlice({
  name: 'paste',
  initialState: {
    pastes: localStorage.getItem('pastes') 
     ?JSON.parse(localStorage.getItem('pastes'))
     :[] 
  },
  reducers: {
    addToPastes: (state, action) => {
     const paste = action.payload;
     const existPaste = state.pastes.some((item)=> item.title.trim().toLowerCase() === paste.title.trim().toLowerCase());
     if (existPaste){
      toast.error("Paste already present with the Title name!!!")
     }
     else{
     state.pastes.push(paste);
     localStorage.setItem("pastes", JSON.stringify(state.pastes));
     toast.success("Created Successfully");
     }
    },
    updateToPastes: (state, action) => {
      const paste = action.payload;
      const index = state.pastes.findIndex((item) => item._id === paste._id);

      if(index >= 0){
        state.pastes[index] = paste;
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("Paste Updated !!");
      }
    
    },
    resetAllPastes: (state, action) => {
      state.pastes[''];
      localStorage.removeItem("pastes")

   
    },
    removeFromPastes: (state, action) =>{
      const pasteId = action.payload;
      console.log(pasteId);

      const index = state.pastes.findIndex((item) => item._id === pasteId)
      if (index >= 0){
        state.pastes.splice(index, 1)
        localStorage.setItem('pastes', JSON.stringify(state.pastes));
        toast.success('Paste Deleted !!')
      }

    }

  }
})

// Action creators are generated for each case reducer function
export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes } = pasteSlice.actions

export default pasteSlice.reducer