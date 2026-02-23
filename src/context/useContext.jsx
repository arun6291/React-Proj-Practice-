import React, { createContext, useContext, useState } from "react";

//context created
const UserContext = createContext(null);

//provider domp
export function UserProvider({ children }) {
    const [user, setUser] = useState('arun');

    return (
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    )
}


export function useUser() {
    const context = useContext(UserContext);

    if (!context) {
        throw new Error('useUser must be used inside user procider')
    }

    return context;
}