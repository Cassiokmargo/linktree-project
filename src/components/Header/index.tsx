import { BiLogOut } from "react-icons/bi"
import { Link } from "react-router-dom"
import { signOut } from "firebase/auth"
import { auth } from "../../services/firebaseConnection"


const Header = () => {
  
  async function handleLogout() {
    await signOut(auth);
  }

  return (
    <header className="w-full max-w-2xl mt-4 px-1">
        <nav className="w-full bg-white h-12 flex items-center justify-between rounded-md px-3">
          <div className="flex gap-4 font-medium ">
            <Link className="hover:bg-blue-500 px-2 py-2 rounded-md transition-all" to="/">
              Home
            </Link>
            <Link className="hover:bg-blue-500 px-2 py-2 rounded-md transition-all" to="/admin">
              Links
            </Link>
            <Link className="hover:bg-blue-500 px-2 py-2 rounded-md transition-all" to="/admin/social">
              Redes sociais
            </Link>
          </div>

          <button onClick={handleLogout} className="cursor-pointer hover:scale-110 px-2 py-2 rounded-md transition-all">
            <BiLogOut size={28} color="#DB2629"/> 
          </button>
        </nav>
    </header>
  )
}

export default Header