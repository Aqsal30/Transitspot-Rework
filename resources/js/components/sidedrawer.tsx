const SideDrawer = () => {
    return(
        <>
        
        {/*Desktop */}
        <div className="hidden md:block h-screen w-50 bg-firstcolor fixed z-40">
            
        </div>
        
        {/*Mobile */}
        <div className="md:hidden w-full h-25 bg-secondcolor fixed bottom-0 z-10">

        </div>
        
        </>
    )
}
export default SideDrawer