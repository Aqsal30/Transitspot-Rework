import { Link, usePage } from "@inertiajs/react";
import { HomeIcon, InfoIcon, LeafIcon, MapIcon, Menu, Newspaper, X } from "lucide-react"
import { useState } from "react";

const DrawerContent = [
    {
        name: "Home",
        nickname:"Home",
        href: "/",
        icon: HomeIcon
    },
    {
        name: "Explore Map",
        nickname: "Explore",
        href: "/explore",
        icon: MapIcon
    },
    {
        name: "Articles",
        nickname: "Articles",
        href: "/articles",
        icon: Newspaper
    },
    {
        name: "About Transitspot",
        nickname:"About",
        href: "/about",
        icon: InfoIcon
    },
    {
        name: "Our SDG Impact",
        nickname:"SDG's",
        href: "/sdg",
        icon: LeafIcon
    }
]
const SideDrawer = () => {
    const { url } = usePage();
    const [isOpen, setIsOpen] = useState(false)
    return(
        <>
        
        {/*Desktop */}
        <div className={`hidden md:flex flex-col h-screen bg-thirdcolor fixed left-0 z-40 items-end ${isOpen ?"w-60":"w-20"}`}>
            <button className="btn relative border-0 outline-none ring-0 bg-transparent w-20 " onClick={() => setIsOpen(!isOpen)}>
                <Menu className={`transition-all duration-200 absolute ${isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"}`}/>
                <X className={`transition-all duration-200 absolute ${isOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"}`}/>
            </button>
            {DrawerContent.map((res)=>{
                const active =res.href ==="/"
                ? url === "/"
                : url === res.href || 
                  url.startsWith(`${res.href}/`)
                return(
                    <>
                    {isOpen?(
                        <Link href={res.href} className={`btn w-full justify-start border-0 outline-none ring-0 ${active ? "bg-firstcolor text-black" : "bg-transparent"}`}> <res.icon/> {res.name} </Link>
                    ):(
                        <Link href={res.href} className={`btn w-full border-0 outline-none ring-0 ${active ? "bg-firstcolor text-black" : "bg-transparent"}`} ><res.icon/></Link>
                    )
                }
                    </>
                )
            })}
        </div>


        {/*Mobile */}
        <div className="md:hidden w-full flex justify-around items-center h-15 bg-thirdcolor fixed bottom-0 z-10">
            {DrawerContent.map((data)=>{
                const active = data.href === "/"
                ? url === "/"
                : url === data.href ||
                  url.startsWith(`${data.href}/`);

                return(
                    <Link key={data.name} href={data.href} className={`btn flex flex-col h-full border-0 outline-none ring-0 ${active ? "bg-firstcolor text-black":"bg-transparent"}`}>
                        <data.icon/>
                        {data.nickname}
                    </Link>
                )
                })}
        </div>
        
        </>
    )
}
export default SideDrawer