import { useState } from "react"
import Historytable from "./Historytable"

function Historyright(){
    const [search,setsearch] = useState("");
    return(
        <div className="flex-1 bg-[#F4F5F8] p-5 md:p-10">
            <h2 className="text-lg md:text-2xl font-semibold">Email History</h2>

            <div className="text-right mt-5">
                <input onChange={(e) => setsearch(e.target.value)} className="bg-white px-2 py-1 rounded-md w-1/2 md:w-1/5 border border-gray-300 outline-blue-500 text-sm" type="text" placeholder="Search by subject"/>
            </div>

            <Historytable search={search} />
        </div>
    )
}

export default Historyright