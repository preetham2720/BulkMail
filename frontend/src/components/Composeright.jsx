import { useState } from "react"
import { useSelector,useDispatch } from "react-redux"
import { setclear } from "../Store/mailslice";
import axios from "axios";

function Composeright(props){
    const [popup,setpopup] = useState(false)
    const [button,setbutton] = useState(false)
    const [mailstatus,setmailstatus] = useState(true)
    const Recipientbody = useSelector((state) => { return state.mailslice })
    const subject = Recipientbody.subject;
    const recipientval = Recipientbody.recipientlist;
    const body = Recipientbody.body;
    const dispatch = useDispatch();
    const validmail = (mail) => {
        let mailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return mailregex.test(mail)
    }

    let recval = recipientval.filter((mail) => { return validmail(mail) }).length;
    let recinval = recipientval.filter((mail) => { return !validmail(mail) }).length;

    function handleclear(){
        dispatch(setclear())
    }

    function handlesend(){
        if(!body || body.trim() === ""){
            props.setmailbody(true)
            return;
        }

        props.setmailbody(false)
        setbutton(true)
        setpopup(false)
        axios.post("https://bulk-mail-nine-kappa.vercel.app/send",{subject:subject,recipient:recipientval,body:body}).
        then((data) => {
            if(data.data){
                setmailstatus(true)
                setpopup(true)
                setTimeout(() => {
                    setpopup(false)
                }, 2000)
            }else{
                setmailstatus(false)
                setpopup(true)
                setTimeout(() => {
                    setpopup(false)
                }, 2000)
            }
        }).catch((error) => {
            setmailstatus(false)
            setpopup(true)

            setTimeout(() => {
                setpopup(false)
            }, 2000)
        }).finally((error) => {
            setbutton(false)
        })
    }

    return(
        <>
            <div className="md:bg-white rounded-md drop-shadow-sm p-2 basis-2xs md:h-fit">
                <h3 className="text-black text-lg hidden md:block">Summary</h3>
                <div className="mt-5 flex-col gap-3 hidden md:flex">
                    <div className="flex justify-between items-center text-sm">
                        <p className="text-gray-500">Valid recipients</p>
                        <p>{recval}</p>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <p className="text-gray-500">Invalid</p>
                        <p>{recinval}</p>
                    </div>
                    {recinval > 0 && (<p className="flex-1 bg-[#fdecea] text-[#a11d12] text-wrap p-2 rounded-md text-sm">Fix or remove {recinval} invalid address to send.</p>)}
                    <button onClick={handlesend} className="p-3 text-center bg-[#2b50d8] text-white rounded-md hover:cursor-pointer hover:bg-[#131A2E] text-sm transition-all duration-100 ease-in disabled:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed" disabled={recinval > 0 || recval === 0 || button}>{button ? "Sending..." : `Send to ${recval} recipients`}</button>
                    <button onClick={handleclear} className="p-2 text-center bg-transparent text-black rounded-md hover:cursor-pointer hover:bg-black border hover:text-white border-gray-400 text-sm transition-all duration-100 ease-in">Clear form</button>
                </div>
                <div className="mt-5 flex flex-col gap-3 md:hidden">
                    {recinval > 0 && (<p className="flex-1 bg-[#fdecea] text-[#a11d12] text-wrap p-2 rounded-md text-sm">Fix or remove {recinval} invalid address to send.</p>)}
                    <button onClick={handlesend} className="p-3 text-center bg-[#2b50d8] text-white rounded-md hover:cursor-pointer hover:bg-[#131A2E] text-sm transition-all duration-100 ease-in disabled:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed" disabled={recinval > 0 || recval === 0 || button}>{button ? "Sending..." : `Send to ${recval} recipients`}</button>
                    <button onClick={handleclear} className="p-2 text-center bg-transparent text-black rounded-md hover:cursor-pointer hover:bg-black border hover:text-white border-gray-400 text-sm transition-all duration-100 ease-in">Clear form</button>
                </div>
            </div>
            <div className={`popup ${popup? "show":"hide"} py-2 px-4 fixed top-2.5 ${mailstatus?"bg-green-500":"bg-red-500"} md:w-1/5 rounded-lg right-1/12 flex justify-between`}>
                <p className={`${mailstatus?"text-green-100":"text-red-100"} text-sm`}>{mailstatus ? "Email sent successfully!" : "Failed to send email!"}</p>
                <button onClick={() => setpopup(false)} className={`${mailstatus?"text-green-100":"text-red-100"} hover:cursor-pointer hover:opacity-50 text-sm`}>x</button>
            </div>
        </>
    )
}

export default Composeright