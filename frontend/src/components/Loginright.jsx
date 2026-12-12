import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Loginright(){
    const navigate = useNavigate();
    const [email,setemail] = useState("")
    const [pass,setpass] = useState("")
    const [isemail,setisemail] = useState(false)
    const [ispass,setispass] = useState(false)

    function handlelogin(){
        let emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let ismailval = emailregex.test(email);
        let ispassval = pass.trim().length < 5;

        if(!ismailval){
            setisemail(true)
        }

        if(ispassval){
            setispass(true)
        }

        if(ismailval && !ispassval){
            localStorage.setItem("isLoggedin","true")
            navigate("/compose");
        }

    }

    return(
        <div className="flex-1 md:bg-[#f4f5f8] flex justify-center items-center">
            <div className="bg-white px-5 py-8 w-10/12 md:w-1/2 h-fit md:rounded-md md:drop-shadow-md">
                <h2 className="text-black font-medium text-xl">Admin login</h2>

                <div className="text-black mt-10 min-h-20">
                    <label className="block text-sm font-normal">Email</label>
                    <input onChange={(e) => {setemail(e.target.value); setisemail(false)}} className={`w-full px-2 py-1 rounded-md outline-none border text-sm ${isemail ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-blue-500" }`} type="email" placeholder="admin@example.com" />
                    {isemail && <span className="text-red-500 text-xs mt-1 block">
                        <i className="fa-solid fa-circle-exclamation mr-1"></i>
                        Please enter a valid email address
                    </span>}
                </div>
                <div className="text-black min-h-20">
                    <label className="block text-sm font-normal">Password</label>
                    <input onChange={(e) => {setpass(e.target.value); setispass(false)}}  className={`w-full px-2 py-1 rounded-md outline-none border text-sm ${ispass ? "border-red-500 focus:border-red-500": "border-gray-300 focus:border-blue-500"}`} type="password" placeholder="Enter password" />
                    {ispass && <span className="text-red-500 text-xs mt-1 block">
                        <i className="fa-solid fa-circle-exclamation mr-1"></i>
                        Password must be at least 5 characters
                    </span>}
                </div>

                <button onClick={handlelogin} className="bg-blue-500 mt-8 w-full rounded-md p-2 hover:bg-[#131a2e] hover:cursor-pointer">Log in</button>
                <p className="w-full text-center text-gray-400 mt-5 text-xs">Access is for the administrator only.</p>
                <div className="mt-4 rounded-md bg-blue-50 border border-blue-200 p-3 text-xs text-gray-700">
                    <p className="font-medium text-blue-700 mb-1">Demo credentials</p>
                    <p>Email: <span>test@gmail.com</span></p>
                    <p>Password: <span>12345</span></p>
                </div>
            </div>
        </div>
    )
}

export default Loginright