import '../main/Main.css'
import Task from '../Task/Task'
import {useState} from 'react'
export default function Main(){

    const [active,setActive]=useState(3)

    if(localStorage.taskReact==null){ 
        localStorage.setItem('taskReact',JSON.stringify([]));
    }
    if(localStorage.countReact==null){ 
        localStorage.setItem('countReact',JSON.stringify(0));
    }

    const [arr,setArr]=useState(JSON.parse(localStorage.taskReact))
    localStorage.setItem('taskReact',JSON.stringify(arr))
    const [count,setCount]=useState(JSON.parse(localStorage.countReact))
    localStorage.setItem('countReact',JSON.stringify(count))

    function del(id){
        let c=0
        arr.map(el => {
            if(el.id==id){
                arr.splice(c,1)
                localStorage.taskReact=JSON.stringify(arr)
            }
            c++
        });
        setArr([...arr])
    }

    function ubdate(id,input){
        arr.map(el => {
            if(el.id==id){
                el.title=input
            }
        });
        setArr([...arr])
    }

    function finish(id){
        arr.map(el => {
            if(el.id==id){
                el.finish=true
            }
        });
        setArr([...arr])
    }

    let taskArr
    if(active==3){
        taskArr=arr.map(task=>{
            return(
                <Task key={task.id} id={task.id} title={task.title} d={del} ub={ubdate} f={finish} fin={task.finish}/>
            )
        })
    }
    else if(active==1){
        taskArr=arr.map(task=>{
            if(task.finish==false){
                return(
                    <Task key={task.id} id={task.id} title={task.title} d={del} ub={ubdate} f={finish} fin={task.finish}/>
                )
            }
        })
    }
    else{
        taskArr=arr.map(task=>{
            if(task.finish==true){
                return(
                    <Task key={task.id} id={task.id} title={task.title} d={del} ub={ubdate} f={finish} fin={task.finish}/>
                )
            }
        })
    }

    function add(){
        if(document.querySelector('input').value!=''){
            setArr([...arr,{id:count,title:document.querySelector('input').value,finish:false}])
            setCount(count+1)
            document.querySelector('input').value=''
        }
    }

    return(
        <div className="project">
            <div className="title">
                <h1>مهامي</h1>
            </div>
            <div className="boxs">
                <button onClick={()=>setActive(1)} className={active==1?'active':''}>غير منجز</button>
                <button onClick={()=>setActive(2)} className={active==2?'active':''}>منجز</button>
                <button onClick={()=>setActive(3)} className={active==3?'active':''}>الكل</button>
            </div>
            <div className="content">
                {taskArr}
                <div className="buttonsAdd">
                    <button onClick={add}>اضافه</button>
                    <input type="text" placeholder='عنوان المهمه'/>
                </div>
            </div>
        </div>
    )
}