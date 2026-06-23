import { Route, Routes } from "react-router-dom"
import { AdminHome } from "../../pages"
import { PATH } from "../../components"


const AdminRoute = () => {
  return(
    <>
    <Routes>
        <Route path={PATH.home} element={<AdminHome/>}/>
    </Routes>
    </>
  )
}

export default AdminRoute