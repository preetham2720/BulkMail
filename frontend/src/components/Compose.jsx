import Composeleft from "./Composeleft";
import Composeright from "./Composeright";
import { useState } from "react";

function Compose(){
    const [mailbody,setmailbody] = useState(false);
    return(
        <div className="flex-1 bg-[#f4f5f8] p-5 md:p-10 flex flex-col">
            <h2 className="text-lg md:text-2xl font-semibold">Compose bulk mail</h2>
            <p className="text-gray-500 text-sm hidden md:block">Each recipient gets a separate email.</p>
            <div className="flex flex-col md:flex-row md:gap-10 mt-5 md:mt-10">
                <Composeleft mailbody={mailbody} setmailbody={setmailbody}/>
                <Composeright setmailbody={setmailbody}/>
            </div>
        </div>
    )
}

export default Compose