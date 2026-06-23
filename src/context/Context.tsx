import { createContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";

interface ContextType {
    token:string | null,
    setToken:Dispatch<SetStateAction<string | null>>
    // animals:AnimalsType[],
    // setAnimals:Dispatch<SetStateAction<AnimalsType>>
}

export const Context = createContext({} as ContextType)

export const GlobalContext= ({children} :{children:ReactNode}) => {
    const [token , setToken] = useState<string | null>("")
    // const [animals, setAnimals]= useState<AnimalsType[]>([
    //     {
    //         id:1,
    //         name:"Mia",
    //         breed:"Shotlandcha lo'mboq",
    //         age:"2 oylik",
    //         price:"$250",
    //         image:"https://xabar.uz/static/crop/4/0/920__95_4016448664.jpg",
    //         category:"Mushuklar"
    //     },
    //     {
    //         id:2,
    //         name:"Milo",
    //         breed:"Zoti: Oltin Retrieve",
    //         age:"3 oylik",
    //         price:"$400",
    //         image:"https://www.savol-javob.com/wp-content/uploads/2020/05/1529356022_it.jpg",
    //         category:"Kuchuklar"
    //     },
    //     {
    //         id:2,
    //         name:"Lola",
    //         breed:"Zoti: Angora quyoni",
    //         age:"4 oylik",
    //         price:"$80",
    //         image:"https://suret.pics/uploads/posts/2023-09/1695313335_002.jpg",
    //         category:"Quyonlar"
    //     },
    // ])
    return <Context.Provider value={{token , setToken,}}>{children}</Context.Provider>
}