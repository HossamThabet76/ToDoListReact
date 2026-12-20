import '../Task/Task.css'
import Ubdate from '../Ubdate/Ubdate'
import Delete from '../Delete/Delete'
import {useState} from 'react'
export default function Task({id,title,d,ub,f,fin}){

    const [check,setCheck]=useState(false)
    const [checkDel,setCheckDel]=useState(false)

    function finish(){
        return f(id)
    }
    
    function cancel(){
        setCheck(false)
    }

    function cancel2(){
        setCheckDel(false)
    }

    return(
        <div className="task">
            <Ubdate check={check} cancel={cancel} title={title} ub={ub} id={id}/>
            <Delete checkDel={checkDel} d={d} id={id} cancel={cancel2}/>
            <p>{title}</p>
            <div className="taskButtons">
                <button onClick={()=>{setCheckDel(true)}}>حذف</button>
                <button onClick={()=>setCheck(true)}>تعديل</button>
                <button onClick={()=>{finish()}} style={{background:fin?'green':'white',color:fin?'white':'green'}}>تم</button>
            </div>
        </div>
    )
}