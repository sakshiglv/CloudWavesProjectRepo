
import { createSlice , createAsyncThunk } from "@reduxjs/toolkit";

export const fetchTodos = createAsyncThunk("fetchTodos", async()=>{

const response = await fetch("https://jsonplaceholder.typicode.com/todos");
return response.json();
}) 

const name:string = "todo"
 
const todoSlice = createSlice({
    name:"todo",
    initialState : {
      isLoading : false,
      data : null,
      isError : false,
    },
    reducers :{},

    extraReducers:(builder)=>{
        builder.addCase(fetchTodos.pending , (state , action)=>{
            state.isLoading = true;
        });
        builder.addCase(fetchTodos.fulfilled , (state , action)=>{
            state.isLoading = false;
            state.data = action.payload;
            console.log(action.payload)
        });

        builder.addCase(fetchTodos.rejected , (state ,action)=>{
            console.log("Eror", action.payload);
            state.isError = true;
        })
    }
})

export default todoSlice.reducer;