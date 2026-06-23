import { useContext } from "react"
import { AdminRoute, UserRoute } from "./routes"
import { Context } from "./context/Context"

const App = () => {
  const {token} = useContext(Context)
  return token ? <AdminRoute/> : <UserRoute/>
}

export default App