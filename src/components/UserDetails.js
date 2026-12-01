"use client";
import { useContext } from "react";
import { UserContext } from "../app/context/UserContext";
export default function UserDetails() {
    const {name} = useContext(UserContext);
    return(
        <div>
            <h2>profile</h2>
            <p>Student name: {name}</p>
            <button onClick={() => setName("Rahul")}>
                Change name
            </button>
        </div>
    )
}

// export default function UserDetails({name}) {
//     return(
//         <div>
//             <h1>Welcome to the UserDetails page</h1>
//             <p>UserName: {name}</p>
//         </div>
//     )}