import '../Ubdate/Ubdate.css'
import { useState } from 'react'
export default function Ubdate({check,cancel,title,ub,id}){

    const [input,setInput]=useState(title)

    function ubdate(){
        return ub(id,input)
    }

    function ubdateInput(){
        ubdate()
        cancel()
    }
    
    if(check){
        return(
            <div className="container">
                <div className="box">
                    <div className="titleUb">تعديل المهمه</div>
                    <div className="inputs">
                        <input type="text" value={input} onChange={(e)=>setInput(e.target.value)}/>
                    </div>
                    <div className="buttonsUb">
                        <button onClick={ubdateInput}>تعديل</button>
                        <button onClick={cancel}>الغاء</button>
                    </div>
                </div>
            </div>
        )
    }
}