import Compose from "../components/Compose"
import Dashboardleft from "../components/Dashboardleft"
import { NavLink } from "react-router-dom"
import { useDispatch } from "react-redux"
import { setclear } from "../Store/mailslice"
import { useEffect } from "react"

function Dashboard(){
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(setclear())
    },[])
    return(
        <>
            <div className="h-dvh md:h-auto md:min-h-screen min-w-0 flex flex-col md:flex-row overflow-y-auto md:overflow-visible">
                <Dashboardleft />
                <Compose />
            </div>
            <div className="bg-[#f4f5f8] pt-1 flex-1 flex justify-between sidebar md:hidden sticky bottom-0">
                <NavLink to="/compose" className="text-gray-500 p-2 hover:cursor-pointer hover:text-white flex-1 text-center border-t border-gray-400">Compose</NavLink>
                <NavLink to="/history" className="text-gray-500 p-2 hover:cursor-pointer hover:text-white flex-1 text-center border-t border-gray-400">History</NavLink>
            </div>
        </>
    )
}

export default Dashboard