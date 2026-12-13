import {Link, usePage} from "@inertiajs/react"
import { HomeIcon, InfoIcon, LeafIcon, LogIn, MapIcon, Newspaper } from "lucide-react";

interface ModalProps {
    isOpen:boolean;
    isClose?: () => void;
}


const Modal = ({isOpen = true, isClose,}:ModalProps) => {
    const {url} = usePage();

    return(
        <>
            {isOpen && (
                <div className="fixed inset-0 z-40 bg-black/40" onClick={isClose}/>
            )}

            <div className={`
                            fixed left-0 top-0 z-50
                            h-screen w-64 bg-base-100
                            flex flex-col
                            border-r border-base-300
                            transition-transform duration-300
                            ${isOpen ? "translate-x-0" : "-translate-x-full"}
                            `}>

            </div>
        </>    
    )
}
export default Modal