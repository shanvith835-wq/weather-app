"use client"
import { createContext, useState } from "react";

export const UserContext = createContext();
export default function UserProvider({children}) {
    const [name, setName] = useState("Shanvith");
    return(
        <UserContext.Provider value={{name, setName}}>
            {children}
        </UserContext.Provider>
    );
}