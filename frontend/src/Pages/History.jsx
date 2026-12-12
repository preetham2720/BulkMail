import Dashboardleft from "../components/Dashboardleft"
import Historyright from "../components/Historyright"
import { NavLink } from "react-router-dom"

function History(){
    return(
        <div className="h-dvh md:h-auto md:min-h-screen flex flex-col md:flex-row bg-[#F4F5F8]">
            <Dashboardleft />
            <Historyright />
            <div className="pt-5 bg-[#f4f5f8] flex-1 flex justify-between sidebar md:hidden sticky bottom-0">
                <NavLink to="/compose" className="text-gray-500 p-2 hover:cursor-pointer hover:text-white flex-1 text-center border-t border-gray-400">Compose</NavLink>
                <NavLink to="/history" className="text-gray-500 p-2 hover:cursor-pointer hover:text-white flex-1 text-center border-t border-gray-400">History</NavLink>
            </div>
        </div>
    )
}

export default History