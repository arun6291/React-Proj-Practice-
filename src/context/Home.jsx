import React, { useState } from "react";
import { useUser } from "./useContext";

function Home() {
    const { user, setUser } = useUser();

    return (
        <div>
            <h3>
                User: {user}
            </h3>

            <button onClick={() => setUser('kumar')}>
                Change User
            </button>
        </div>
    )
}

export default Home;