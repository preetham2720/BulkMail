import Loginleft from "../components/Loginleft"
import Loginright from "../components/Loginright"

function Login(){
    return(
        <div className="w-screen h-screen flex flex-col md:flex-row text-white">
            <Loginleft />
            <Loginright />
        </div>
    )
}

export default Login