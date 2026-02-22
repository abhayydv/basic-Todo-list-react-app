import { useState } from 'react';
import './TodoList.css'

function TodoList() {
    const [text,setText] = useState("");
    const [todos,setTodos] = useState([]);

    function add(){
        if(text === ""){
            return;
        }
        setTodos([...todos,text]);
        setText("");
    }
    function Delete(index){
        const newTodos = todos.filter((_,i) => i !== index);
        setTodos(newTodos);
    }


  return (
    <>
        <div id='box'> 
            <input type="text" value={text} onChange={(e) => setText(e.target.value)}/>
            &nbsp;&nbsp;&nbsp;&nbsp;
            <button id='btn' onClick={add}>Add</button>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <button id='btn' onClick={add}>Delete</button>
            <br />
            <ul id='list'>
                {
                    todos.map((todo,index) => {
                       return <li key={index}>{todo}&nbsp;&nbsp;&nbsp;&nbsp;
                        <button onClick={() => Delete(index)}>Delete</button>
                       </li>
                    })
                }
            </ul>
        </div>
      

    </>
  )
}

export default TodoList;
