import { configureStore } from "@reduxjs/toolkit";
import EmplistSlicer from './Slices/EmplistSlicer'

export const store = configureStore({
    reducer:{
        tsnm :EmplistSlicer
    }
})