import { NavLink,useNavigate } from "react-router-dom"

function Dashboardleft(){
    const navigate = useNavigate();
    function handlelogout(){
        localStorage.removeItem("isLoggedin")
        navigate("/", { replace: true })
    }
    return(
        <div className="sticky top-0 md:h-screen bg-[#131a2e] p-5 text-white md:flex-none flex items-center md:flex-col md:items-stretch z-50">
            <h3 className="text-xl md:pr-28 flex-1 md:flex-none">BulkMail</h3>
            <div className="flex-1 flex-col justify-between hidden md:flex">
                <div className="pt-16 flex-1 flex flex-col gap-5 sidebar">
                    <NavLink to="/compose" className="text-gray-500 p-2 rounded-md hover:cursor-pointer hover:text-white">Compose</NavLink>
                    <NavLink to="/history" className="text-gray-500 p-2 rounded-md hover:cursor-pointer hover:text-white">History</NavLink>
                </div>
                <div className="pb-10">
                    <hr className="text-gray-500"></hr>
                    <p className="text-gray-500 text-sm p-2">test@gmail.com</p>
                    <button onClick={handlelogout} className="text-gray-500 text-sm p-2 hover:cursor-pointer hover:text-white hover:underline">Log out</button>
                </div>
            </div>
            <button onClick={handlelogout} className="text-gray-500 text-sm p-2 hover:cursor-pointer hover:text-white hover:underline md:hidden">Log out</button>
        </div>
    )
}

export default Dashboardleft