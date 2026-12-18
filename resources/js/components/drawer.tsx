
import { Link, usePage } from "@inertiajs/react";
import { HomeIcon, InfoIcon, LeafIcon, LogIn, MapIcon, MenuIcon, Newspaper, TrainFront } from "lucide-react";
import { useState } from "react";

const DrawerContent = [
    {
        name: "Home",
        href: "/",
        icon: HomeIcon
    },
    {
        name: "Explore Map",
        href: "/explore",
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

export default function Drawer() {
    const [isOpen, setIsOpen] = useState(false);
    const { url } = usePage();

    return (
        <>
            <header className="h-20 w-full flex items-center justify-between">
                {/* Logo */}
                <div className='flex-1 text-firstcolor py-4 ml-4'>
                    <Link className="flex items-center" href={"/"}>
                        <TrainFront className="size-10"/>
                        <h1 className="text-2xl font-bold md:text-4xl">Transitspot</h1>
                    </Link>
                </div>

                {/* Desktop navigation */}
                <div className="hidden md:flex flex-1 items-center justify-around py-4">
                    {DrawerContent.map((item) => {
                        const active = item.href === "/"
                            ? url === "/"
                            : url === item.href ||
                              url.startsWith(`${item.href}/`);

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={active
                                    ? "text-white font-extrabold"
                                    : "py-3 px-2 font-extrabold rounded-full transition duration-200 ease-in hover:bg-white hover:text-black"
                                }
                            >
                                {item.name}
                            </Link>
                        );
                    })}
                </div>

                {/* Mobile menu button */}
                <div className="flex text-firstcolor justify-end items-center flex-1 md:hidden">
                    <button className='mr-3' onClick={() => setIsOpen(true)}>
                        <MenuIcon size={30} strokeWidth={3}/>
                    </button>
                </div>
                
                    

            </header>

            {/* Mobile drawer */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 md:hidden"
                    
                />
            )}
                    {/* Drawer content */}
                    <div className={`
                                    fixed left-0 top-0 z-50
                                    h-screen w-full bg-white text-black font-bold
                                    flex flex-col
                                    border-r border-base-300
                                    transition-transform duration-300
                                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                                    `}>
                                    
                        <div className="flex h-20 justify-between items-center border-b border-base-300 px-6">
                            <Link href="/" className="flex items-center text-2xl font-bold">
                                <TrainFront className="size-7"/>
                                Transitspot
                            </Link>
                            <button onClick={() => setIsOpen(false)}>
                                ✕
                            </button>
                        </div>

                        <div className="flex-1 space-y-2 p-4">
                            {DrawerContent.map((item)=>{
                                const active = item.href === "/"
                                ? url === "/"
                                : url === item.href ||
                                  url.startsWith(`${item.href}/`);

                                return(
                                    <Link key={item.name} href={item.href} onClick={()=>setIsOpen(false)} 
                                          className={`flex items-center rounded-lg 
                                                      gap-3 px-4 py-3 
                                                      transition-colors
                                                      ${active  ? "bg-sky-500 text-primary-content"
                                                                : "text-black hover:bg-base-200"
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
                            <Link href="/login" className="flex bg-sky-500 items-center gap-3 rounded-lg px-4 py-3">
                            <LogIn/>
                            Login
                            </Link>
                        </div>
                    </div>
                </>
    );
}