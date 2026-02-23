import React from "react";
import { useState, useEffect, useMemo } from "react";

function HandleApi() {
    const [data, setData] = useState([]);
    const [Loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetch('https://dummyjson.com/carts')
                .then(res => {
                    if (!res.ok) {
                        throw new Error('failed to fetch data');
                    }
                    return res.json();
                })

                .then(result => {
                    setData(result.carts);
                    setLoading(false);
                })

                .catch(err => {
                    setError(err.message);
                    setLoading(false);
                });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    if (Loading) return <h4>Loading...</h4>;
    if (error) return <h5>Errors: {error}</h5>

    return (
        <div>
            {data.map(item => (
                <p key={item.title}>Cart ID: {item.id}</p>
            ))}
        </div>
    );
}

export default HandleApi;



