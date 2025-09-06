
import './CSS/Todoitem.css'
import tick from './assests/tick.png'
import not_tick from './assests/not_tick.png'
import close from './assests/close.png'

const Todoitems=({no,display,text,setTodos})=> {

  const deleteTodo =(no)=>{
    let data = JSON.parse(localStorage.getItem("todos"));
    data = data.filter((todo)=> todo.no!==no);
    setTodos(data);

  }
  const toggle =(no)=>{
    let data = JSON.parse(localStorage.getItem("todos"));
    for(let i=0;i<data.length;i++)
    {
      if(data[i].no===no){
        if(data[i].display===""){
          data[i].display="line-through";
        }  
        else{
          data[i].display ="";
        }
        break;
      }
    }
    setTodos(data);
  }
  return (
    <div className='todoitems'>
    <div className={`todoitems-left ${display}`} onClick={()=>{toggle(no)}}>
      {display===""?<img className='icon' src={not_tick} alt="not_tick icon" height={100} width={100} />:<img  className='icon' src={tick} alt="tick icon" height={100} width={100}/>}
      <p className='todoitems-text'>{text}</p>.  
    </div>
    <img className='todoitems-cross-icon icon' onClick={()=>{deleteTodo(no)}} src={close} alt="close icon" height={100} width={100} />
    </div>
  )
}

export default Todoitems