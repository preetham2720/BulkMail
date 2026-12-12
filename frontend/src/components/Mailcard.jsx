import { useSelector,useDispatch} from "react-redux"
import { setrecipient } from "../Store/mailslice";

function Mailcard(prop){
    const recipientval = useSelector((state) => { return state.mailslice.recipientlist });
    const dispatch = useDispatch();
    const validmail = (mail) => {
        let mailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return mailregex.test(mail)
    }

    function handledelete(mailid){
        const updatemaillist = recipientval.filter((mail) => {return mail !== mailid})
        dispatch(setrecipient(updatemaillist));
    }

    return(
        <span className={`inline-flex items-center gap-6 max-w-full px-1.5 py-0 rounded-full ${validmail(prop.mail)?"bg-[#e8edfd] text-[#1d3aa8]":"bg-[#fdecea] text-[#a11d12]"} text-xs break-all`}>{prop.mail} 
            <button onClick={() => handledelete(prop.mail)} className="border-none bg-none text-inherit py-0.5 hover:cursor-pointer text-xs">x</button>
        </span>
    )
}

export default Mailcard