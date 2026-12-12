import { Navigate } from "react-router-dom"

function ProtectedRoute({ children }){
    const isLoggedin = localStorage.getItem("isLoggedin");

    if(!isLoggedin){
        return <Navigate to="/" replace />
    }
    return children
}

export default ProtectedRoute