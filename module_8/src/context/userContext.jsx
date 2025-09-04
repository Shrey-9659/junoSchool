import { createContext, useState } from "react";

export const userContext = createContext();   //Store created here

export const UserProvider = ({children}) => {
    const [name, setName] = useState("")
    return (
        <userContext.Provider value={{name, setName}}>
            {children}
        </userContext.Provider>
    )
}