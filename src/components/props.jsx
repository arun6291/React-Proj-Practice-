// function Greeting() {
//     return <h3>Hello</h3>
// }


// <Greeting name='varun' />

import { useContext } from "react";
import { UserContext } from "./test";


function GrandChild() {
    const user = useContext(UserContext);

    return <h3>Hello {user}</h3>
}