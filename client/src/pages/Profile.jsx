import { useContext } from "react"
import AuthContext from "../context/AuthContext"
import Sidebar from "../components/layout/Sidebar"
import { useNavigate } from "react-router-dom"

const Profile = () => {

    const navigate = useNavigate()
    const { user, logout } = useContext(AuthContext)

    const handleLogout = async () => {
        await logout()
        navigate("/")
    }


    return (
        <div className="min-h-screen bg-slate-900  text-red-400 flex">
            <Sidebar />
            <div className="w-150 h-50 bg-slate-950 ml-100 mt-20">
                <div className="flex-1 p-4 md:p-8 lg:p-10">
                    <div className="max-w-md mx-auto lg:mx-0 ">
                        <h1 className="text-2xl font-bold">
                            Username: {user?.username}
                        </h1>

                        <p className=" mt-2">
                            Email: {user?.email}
                        </p>
                    </div>
                </div>
                <div>
                    <button onClick={handleLogout} className="ml-5 bg-blue-400 w-20 text-white rounded cursor-pointer">Logout</button>
                </div>
            </div>

        </div>
    )
}

export default Profile