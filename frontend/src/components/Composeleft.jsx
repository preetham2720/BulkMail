import { useRef } from "react";
import * as XLSX from "xlsx";
import Mailcard from "./Mailcard";
import { useSelector,useDispatch } from "react-redux";
import { setrecipient,setsubject,setbody } from "../Store/mailslice";

function Composeleft(props){
    const Recipientbody = useSelector((state) => { return state.mailslice })
    const subject = Recipientbody.subject;
    const recipientval = Recipientbody.recipientlist;
    const body = Recipientbody.body;
    const fileRef = useRef(null);

    const dispatch = useDispatch();

    function handlesubject(e){
        dispatch(setsubject(e.target.value))
    }

    function handleemail(event){
        let file = event.target.files[0];
        let read = new FileReader();
        read.onload = (e) => {
            let data = e.target.result;
            let workbook = XLSX.read(data,{type:"binary"});
            let sheetsName = workbook.SheetNames[0];
            let sheets = workbook.Sheets[sheetsName];
            let emaillist = XLSX.utils.sheet_to_json(sheets,{header: "A"});
            let totalmails = emaillist.map((mail) => {return mail.A})
            dispatch(setrecipient(totalmails));
            fileRef.current.value = ""
        }
        read.readAsBinaryString(file)

    }

    function handlebody(e) {
        props.setmailbody(false);
        dispatch(setbody(e.target.value));
    }

    return(
        <div className="md:bg-white rounded-md drop-shadow-sm p-2 md:flex-1">
            <div>
                <label className="text-black text-sm">Subject</label>
                <input value={subject} onChange={handlesubject} className="bg-white w-full px-2 py-1 rounded-md outline-none focus-within:border-blue-500 border border-gray-300 text-sm" type="text" placeholder="Subject" />
            </div>
            <div className="mt-3">
                <label className="text-black text-sm">Recipients</label>
                <div className="p-2 border border-[#b9c0cf] rounded-md bg-white flex flex-wrap items-start gap-4 max-h-24 overflow-y-auto">
                    {recipientval.length === 0?
                    <p className="text-gray-400 text-sm">No emails...</p>:
                    recipientval.map((mail,index) => {
                        return <Mailcard key={index} mail={mail}/>
                    })} 
                </div>
                <div className="flex justify-center items-center">
                    <input ref={fileRef} onChange={handleemail} type="file" accept=".xlsx,.xls,.csv" className="mt-3 text-sm text-gray-600 border border-gray-300 rounded-md file:mr-4 file:py-2 file:px-4
                    file:border-0 file:bg-indigo-50 file:text-indigo-600 file:font-medium file:cursor-pointer hover:file:bg-indigo-100"/>
                </div>
            </div>
            <div className="mt-3">
                <label className="text-black text-sm">Email body</label>
                <textarea value={body} onChange={handlebody} className={`bg-white w-full p-1 text-sm border ${props.mailbody ? "border-red-500 focus:border-red-500":"border-gray-300 focus:border-blue-500"} rounded-md outline-none min-h-56 md:min-h-72 overflow-y-auto`}/>
                {props.mailbody && <p className="text-red-500 text-xs">Message body is required.</p>}
            </div>
        </div>
    )
}

export default Composeleft