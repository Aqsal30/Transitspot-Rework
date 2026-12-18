import {Station} from '@/types'
interface select{
    data: Station | null;
    onclose : ()=>void
}
const Displayer = ({data, onclose}:select) =>{
    console.log(data)
    return(
        <>
            {/*desktop*/}
            {data && (
                <div className='fixed inset-0 w-50 z-40 hidden md:block' />
            )}  
            <div className={`hidden md:flex fixed left-0 top-0 z-50
                            h-screen w-80 bg-firstcolor 
                            transition-transform duration-300
                            ${data ? "translate-x-0" : "-translate-x-full"}`}>
                {data && (
                    <div className='flex justify-around items-center w-full h-15 '>
                        <p>{data.name}</p>
                        <button className='btn rounded-full size-10' onClick={onclose}>X</button>
                    </div>
                )}
            </div>
            

            {/*mobile*/}
            {data && (
                <div className='fixed inset-0 z-40 md:hidden'/>
            )}
            <div className={`md:hidden fixed z-50 left-0 bottom-0 rounded-t-lg w-full h-60 bg-red-400 transition-transform duration-300 ${data ? "translate-y-0" : "translate-y-full"}`}>
                {data&&(
                    <div className='w-full h-10 flex justify-around items-center'>
                        <p>{data.name}</p>
                        <button className='btn' onClick={onclose}>X</button>
                    </div>
                )}
            </div>
        </>
    )
}

export default Displayer;