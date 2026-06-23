import { Route, Routes } from "react-router-dom"
import { Animals, AnimalsMore, ContactUs, UserHome } from "../../pages"
import {PATH} from "../../components"
import { Header } from "../../modules"


const UserRoute = () => {
  return(
    <>
    <Header/>
    <Routes>
        <Route index element={<UserHome/>}/>
        <Route path={PATH.animals} element={<Animals/>}/>
        <Route path={PATH.animalsMore} element={<AnimalsMore/>}/>        
        <Route path={PATH.contactUs} element={<ContactUs/>}/>
    </Routes>
    </>
  )
}

export default UserRoute