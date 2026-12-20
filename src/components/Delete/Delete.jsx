import '../Delete/Delete.css'
export default function Delete({checkDel,d,id,cancel}){

    function del(){
        return d(id)
    }

    if(checkDel){
        return(
            <div className="containerDelete">
                <h1>هل انت متأكد من رغبتك في حذف هذه المهمه ؟</h1>
                <p>لا يمكنك التراجع عن الحذف</p>
                <div className="buttonsDelete">
                    <button onClick={del}>نعم قم بالحذف</button>
                    <button onClick={cancel}>الغاء</button>
                </div>
            </div>
        )
    }
}