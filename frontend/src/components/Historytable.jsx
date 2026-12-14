import axios from "axios";
import { useState,useEffect } from "react"

function Historytable(Prop){
    const [recipient,setrecipient] = useState([]);
    const [currentpage,setcurrentpage] = useState(1);
    const [loading,setloading] = useState(true);

    useEffect(() => {
        axios.get("https://bulk-mail-nine-kappa.vercel.app/get/maillist").
        then((data) => {
            setrecipient(data.data)
        }).catch((err) => {
            console.log(err)
        }).finally(() => {
            setloading(false);
        })
    },[])

    useEffect(() => {
        setcurrentpage(1)
    },[Prop.search])

    let recipient0 = recipient.filter((data) => {
        return data.subject.toLowerCase().includes(Prop.search.toLowerCase());
    })

    let lastindex = currentpage * 5
    let firstindex = lastindex - 5

    let record = recipient0.slice(firstindex,lastindex);
    let mobilerecord = recipient0;

    let totalpages = Math.ceil(recipient0.length/5);

    
    return(
        <>
            {loading ? ( 
                <div className="flex justify-center items-center mt-20">
                    <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
                    <p className="ml-3 text-sm text-gray-500">Loading history...</p>
                </div>
            ) :
            (<> 
                <div className="hidden md:block">
                    <div className="mt-10 border border-gray-300 rounded-md max-h-96 overflow-y-auto">
                        <table className="bg-white w-full">
                            <thead className="text-center bg-gray-50 border-b border-gray-200 sticky top-0">
                                <tr>
                                    <th className="p-3 text-sm font-semibold text-gray-600">Subject</th>
                                    <th className="p-3 text-sm font-semibold text-gray-600">Recipients</th>
                                    <th className="p-3 text-sm font-semibold text-gray-600">Status</th>
                                    <th className="p-3 text-sm font-semibold text-gray-600">Sent on</th>
                                </tr>
                            </thead>
                            <tbody className="text-center">
                                {record.map((mail) => {
                                    return (
                                        <tr key={mail._id} className="border-b border-gray-100 hover:bg-gray-50">
                                            <td className="p-3 text-sm text-gray-700">{mail.subject}</td>
                                            <td className="p-3 text-sm text-gray-700">{mail.recipient.length}</td>
                                            <td className="p-3">
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                mail.status? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                                                {mail.status ? "Success" : "Failed"}
                                                </span>
                                            </td>
                                            <td className="p-3 text-sm text-gray-700">{new Date(mail.date).toLocaleString("en-IN")}</td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-1 flex justify-between">
                        <p className="text-sm text-gray-500">Showing {record.length} of {recipient0.length}</p>
                        <div>
                            <button disabled={currentpage == 1} onClick={() => setcurrentpage(currentpage-1)} className="bg-white px-2 py-1 mr-1 text-sm text-gray-500 hover:bg-black hover:text-white hover:cursor-pointer rounded-md disabled:bg-white disabled:cursor-not-allowed disabled:text-gray-500">Prev</button>
                            <span className="mx-2 text-sm">{totalpages === 0 ? 0 : currentpage} / {totalpages}</span>
                            <button disabled={totalpages == currentpage} onClick={() => setcurrentpage(currentpage+1)} className="bg-white px-2 py-1 text-sm text-gray-500 hover:bg-black hover:text-white hover:cursor-pointer rounded-md disabled:bg-white disabled:cursor-not-allowed disabled:text-gray-500">Next</button>
                        </div>
                    </div>
                </div>
                <div className="mt-10 max-h-[calc(100vh-150px)] overflow-y-auto md:hidden">
                    {mobilerecord.map((mail) => {
                        return (
                            <div key={mail._id} className="bg-white border border-gray-100 hover:bg-gray-50 p-3 flex flex-col gap-2 mb-5">
                                <div className="flex justify-between">
                                    <h2 className="text-sm font-black text-gray-700">{mail.subject}</h2>
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                    mail.status? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                                    {mail.status ? "Success" : "Failed"}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-700">recipients - {mail.recipient.length}</p>
                                <p className="text-sm text-gray-700">{new Date(mail.date).toLocaleString("en-IN")}</p>
                            </div>
                        )
                    })}
                </div> 
            </>)}
        </>
    )
}

export default Historytable