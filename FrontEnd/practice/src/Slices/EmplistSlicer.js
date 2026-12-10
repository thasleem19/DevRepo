
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const API = "http://localhost:8000/api/tasks";
export const addEmployeedata = createAsyncThunk(
    'storingdatatomongodb', async(employeedata,{rejectWithValue})=>{
        try{
               const response = await axios.post(`${API}/task`, employeedata);
            console.log(response.data)
            return response.data
        }
      catch (error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const fetchdatafromdb = createAsyncThunk(
    'fetchdata', async(_,{rejectWithValue})=>{
        try{
            const responce = await axios.get(`${API}/fetchtask`)
            return responce.data
        }
        catch(error){
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
)

export const deteletedatafromdb = createAsyncThunk(
   'deletedata', async(id,{rejectWithValue}) =>{
    try{
        const responce = await axios.delete(`${API}/deletedataval/${id}`)
        return id;
    }
    catch(error){
           return rejectWithValue(error.response?.data?.message || error.message);
    }
   }
)
 
const initialState ={
     Employeelist :[],
     isLoading:false,
     error:null

}
const EmplistSlicer = createSlice({
    name:'EmplistSlicer',
    initialState,
    reducers:{},
     extraReducers: (builder) => {
        builder

         
            // ADD STUDENT
            .addCase(addEmployeedata.pending, (state) => {
                state.isLoading  = true;
            })
            .addCase(addEmployeedata.fulfilled, (state, action) => {
                state.isLoading  = false;
                state.Employeelist.push(action.payload);
            })
            .addCase(addEmployeedata.rejected, (state, action) => {
                state.isLoading  = false;
                state.error = action.payload;
            })


          .addCase(fetchdatafromdb.pending,(state)=>{
            state.isLoading = true;
          })
          .addCase(fetchdatafromdb.fulfilled,(state,action)=>{
            state.isLoading = false;
            state.Employeelist = action.payload
          })
          .addCase(fetchdatafromdb.rejected,(state,action)=>{
            state.isLoading = false;
            state.error = action.payload
          })


          .addCase(deteletedatafromdb.pending,(state)=>{
            state.isLoading = true
          })
          .addCase(deteletedatafromdb.fulfilled, (state,action)=>{
            state.isLoading = false;
            state.Employeelist = state.Employeelist.filter((val)=>{
                return val._id !==action.payload
            })
          })
          .addCase(deteletedatafromdb.rejected,(state,action)=>{
            state.isLoading =false;
            state.error = action.payload
          })
           
    }
})

export default EmplistSlicer.reducer;