import React from "react";
import { useState } from "react";

function FormControlled() {
    const [name, setName] = useState('');

    const handleForm = (e) => {
        setName(e.target.value);
    }

    return (
        <div>
            <h3>{name}</h3>
            <form action="">
                <input type="text" value={name} onChange={handleForm} placeholder="Enter name" />
            </form>
        </div>
    )
}

export default FormControlled;