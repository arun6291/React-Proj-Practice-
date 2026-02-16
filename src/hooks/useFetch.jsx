import React from "react";
import axios from 'react'
import { useEffect, useState } from "react";


function userFetch() {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('url')
                if (!res.ok) throw new Error('failed to fetch');
                const json = await res.json();
                setData(json);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [url]);

    return { data, error, loading };
}

export default userFetch;


const AppContext = createContent();

function AppProvider({ children }) {
    const [state, dispatch] = useReducer(useReducer, { count: 0 })


    return (
        <AppContext.Provider value={{ state, displath }}>
            {children}
        </AppContext.Provider>
    )
}
