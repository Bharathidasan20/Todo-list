import /* React, */ {useState, /* useEffect, useMemo */} from 'react';
import './todo.css';

function Todo(){

    const [todos, setTodos] = useState([]);

    const [status, setStatus] = useState("All")

    const [taskTotal, setTaskTotal] = useState(0)

    const [inputValue, setInputValue] = useState('')

    function handleChange(e){
        setInputValue(e.target.value)
    }

    function handleSubmit(e){
        if(inputValue.trim() === ''){
            alert('Please enter a valid task');
            return;
        }

        e.preventDefault();

        const todoData = {
            id: Date.now(),
            status : "pending",
            data:inputValue
        }
        setTodos([...todos, todoData])
        setInputValue('')

    }

    function handleDelete(index){
        console.log(index);
        const newTodos = [...todos]
        newTodos.splice(index, 1);
        setTodos(newTodos);
        todos[index].status === "completed" ? setTaskTotal(taskTotal - 1): null;
        
    }

    function RedioButton(index){
        console.log(index)
        const newTodos = [...todos]
        if(todos[index].status === "pending"){
            setTaskTotal(taskTotal + 1) 
            newTodos[index].status = "completed"
        }else{
            newTodos[index].status = "pending";
            setTaskTotal(taskTotal - 1)
        }
        // newTodos[index].status = "completed"
        setTodos(newTodos)
        console.log(newTodos)
    }

    function candleStatus(status){
      console.log({status})
      console.log({todos})
        setStatus(status)  
    }

    return (<div>
        <form action="submit" onClick={handleSubmit} /* onChange={handleChange} */>
            <input /* name='Enter Your Todo' */ placeholder='enter your Task' value={inputValue} onChange={handleChange}></input>
            <button className="button" /* type='submit' onClick={handleSubmit} */>add Todo</button>
        </form>
        <section className='row'>
            <div className='circle'>{taskTotal}/{todos.length}</div>
        </section>  
        {/* <ul><li>bharathidasan</li></ul> */}

        <button className="pendingButton" name="Pending" onClick={()=>candleStatus("pending")}>pending</button>
        <button className="completedButton" name='Completed' onClick={()=>candleStatus("completed")}>completed</button>
        <button className="allButton" name='All' onClick={()=>candleStatus("All")}>All</button>
        <ul>{todos.map((todo, index)=>{
            if(status === "All" || todo.status== status){
                return (
            <li /* id={index} */ key={index}><input type="checkbox" checked ={todo.status === "completed"} /* name='gender' value={"male"} */ /* className='RedioButton' */ onClick={()=>RedioButton(index)}>
                </input>{todo.status==="completed" ? (<del>{todo.data}</del>) : (<span>{todo.data}</span>)}{/* <del><tap>{todo.data }</tap> </del> */} <button onClick={()=>handleDelete(index)} className='button'>Delete  </button></li>
        )
        //     }else{
        //         return ( <li /* id={index} */ key={index}><input type="radio" /* name='gender' value={"male"} */ /* className='RedioButton' */ onClick={()=>RedioButton(index)}>
        //         </input><tap>{todo.data }</tap> <button onClick={()=>handleDelete(index)} className='button'>Delete  </button></li>
        // )
                
            }
        })}</ul>
        
    </div>)

    /* 
    function addTask(e){
        e.preventDefault();
        const task = e.target.task.value;
        setTasks([...tasks, task]);
        e.target.task.value = '';
    }

    useMemo(() =>{
        console.log(tasks);

        setTaskList(tasks.map((task, index) => <li key={index}>{task}</li>));

        



    },[tasks])


    return (
        <div>
            <form action='submit' onSubmit={addTask}>
                <input type="text" name="task"/>
                <button type="submit">Add Task</button>
                <br />
                <ul>{taskList}</ul>
            </form>
        </div>
    ) */
}

export default Todo;


// import { useState } from "react";

// function Todo() {
//   const [accepted, setAccepted] = useState(false); 
//   const [country, setCountry] = useState(''); 

//   return (
//     <>

// <select
//   value={country}
//   onChange={(e) =>
//     setCountry(e.target.value)
//   }
// >
//   <option value="">
//     Select Country
//   </option>

//   <option value="india">
//     India
//   </option>

//   <option value="usa">
//     USA
//   </option>
// </select>

//       <input
//         type="checkbox"
//         checked={accepted}
//         onChange={(e) =>
//           setAccepted(e.target.checked)
//         }
//       />

//       <p>{accepted ? "Accepted" : "Not Accepted"}</p>
//     </>
//   );
// }

// export default Todo