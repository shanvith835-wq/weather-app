"use client"
import { useContext } from "react";
import { UserContext } from "../app/context/UserContext";
export default function Navbar() {
    const {name} = useContext(UserContext);
    return (
        <>
            <h2>Welcome, {name}!</h2>
        </>
    )}





// import UserDetails from './UserDetails';
// export default function Navbar({name}) {
//   return (
//     <nav>
//         <h1>welcome to the navbar</h1>
//         <UserDetails name={name} />
//     </nav>
//   )}
//Create usestate inside home component and you can pass it to the userdetails