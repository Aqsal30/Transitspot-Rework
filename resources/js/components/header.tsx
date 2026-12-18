import { Search } from "lucide-react"

const Header = () => {
    return(
        <div className="w-full h-15 flex justify-center items-center fixed top-0 rounded-full z-40">
        
        {/*Desktop*/}
            <div className="hidden md:flex justify-center items-center w-40 h-10 rounded-full bg-firstcolor font-bold text-thirdcolor">    
                TransitSpot
            </div>
        
        {/*Mobile*/}
            <div className="md:hidden w-[90%] flex justify-around items-center text-firstcolor h-10 bg-thirdcolor rounded-lg">
                <Search/>
                <input className="w-[90%] h-full focus:ring-0 outline-none" placeholder="Cari Stasiun disini"/>
            </div>
            
        </div>
    )
}

export default Header