import React, { useEffect, useState } from "react";

function Users() {
    const [carts, setCarts] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch('https://dummyjson.com/carts');

                if (!res.ok) {
                    throw new Error('failed to load data');
                }

                const data = await res.json();
                setCarts(data.carts);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    if (loading) return <p>Loading....</p>
    if (error) return <p style={{ color: 'red' }}>{error}</p>

    return (
        <div>
            {carts.map(cart => (
                <div key={cart.id}>
                    <h3>cart Id: {cart.id}</h3>
                    {cart.products.map(pro => (
                        <h5 key={pro.id}>Product Title: {pro.title} - QTY: {pro.quantity}</h5>
                    ))}
                </div>
            ))}
        </div>
    )
}

export default Users;