import {Link, usePage} from "@inertiajs/react"
import { HomeIcon, InfoIcon, LeafIcon, LogIn, MapIcon, Newspaper } from "lucide-react";

interface DrawerProps {
    isOpen:boolean;
    isClose?: () => void;
}

const DrawerContent = [
    {
        name: "Home",
        href: "/",
        icon: HomeIcon
    },
    {
        name: "Explore Map",
        href: "/map",
        icon: MapIcon
    },
    {
        name: "Articles",
        href: "/articles",
        icon: Newspaper
    },
    {
        name: "About Transitspot",
        href: "/about",
        icon: InfoIcon
    },
    {
        name: "Our SDG Impact",
        href: "/sdg",
        icon: LeafIcon
    }
]

const Drawer = ({isOpen = true, isClose,}:DrawerProps) => {
    const {url} = usePage();

    return(
        <>
            {isOpen && (
                <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={isClose}/>
            )}

            <div className={`
                            fixed left-0 top-0 z-50
                            h-screen w-64 bg-base-100
                            flex flex-col
                            border-r border-base-300
                            transition-transform duration-300
                            ${isOpen ? "translate-x-0" : "-translate-x-full"}
                            lg:translate-x-0`}>

                <div className="flex h-20 items-center border-b border-base-300 px-6">
                    <Link href="/" className="text-2xl font-bold">
                        Transitspot
                    </Link>
                </div>
                
                <div className="flex-1 space-y-2 p-4">
                    {DrawerContent.map((item)=>{
                        const active = url === item.href || url.startsWith(`${item.href}`);

                        return(
                            <Link key={item.name} href={item.href} onClick={isClose} 
                                  className={`flex items-center rounded-lg 
                                              gap-3 px-4 py-3 
                                              text-sm font-medium
                                              transition-colors
                                              ${active  ? "bg-primary text-primary-content"
                                                        : "text-base-content hover:bg-base-200"
                                              }
                                              
                                  `}
                            >
                            <item.icon/>
                            {item.name}
                            </Link>
                        )
                    })}

                </div>

                <div className="border-t border-base-300 p-4">
                    <Link href="/login" className="flex bg-secondary items-center gap-3 rounded-lg px-4 py-3 text-sm hover:bg-base-200">
                    <LogIn/>
                    Login
                    </Link>
                </div>
            </div>
        </>    
    )
}
export default Drawer