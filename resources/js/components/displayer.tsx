import {Station} from '@/types'
interface select{
    data: Station;
    onclose : ()=>void
}
const Displayer = ({data, onclose}:select) =>{
    console.log(onclose)
    return(
        <>
            {/*desktop*/}
            <div className="hidden md:block fixed inset-0 z-40 bg-black/40" onClick={onclose}> 
                <div className={`fixed right-0 top-0 z-50 
                    h-screen w-20 bg-firstcolor`}>
                    <p>{data.name}</p>
                </div>
            </div>

            {/*mobile*/}
            <div className="md:hidden fixed z-50 left-0 bottom-0 w-full h-20 bg-red-400">
                <p>
                {data.name}
                </p>
                <button onClick={onclose}>X</button>
            </div>
        </>
    )
}

export default Displayer;