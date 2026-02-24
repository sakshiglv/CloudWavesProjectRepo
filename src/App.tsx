
import { useSelector } from 'react-redux';
import './App.css'
import { useAppSelector, useAppDispatch } from "./hooks/idex";
import { increment, decrement } from "./slice/counter/index";
import { fetchTodos } from './slice/todo';





function App() {
  const count = useAppSelector((state) => state.counter); 
  const state = useSelector((state) => state);
  const dispatch = useAppDispatch()
console.log(state)

  return (
    <div  style={{display:"flex",
      flexDirection:"column",
      justifyContent:"centre",
      alignItems:"centre",
      backgroundColor:"pink"
    }}>
      
      <h1>Count is {count}</h1>
      <button  className='button' onClick={()=>dispatch(increment())}>Increment</button>
       <button  className='button' onClick={()=>dispatch(decrement())}>Decrement</button>
       <button className='button' onClick={()=>dispatch(fetchTodos())}>Fetch button</button>
        
       
       
    </div> 
  )
}

export default App
