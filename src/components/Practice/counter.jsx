import { useState, useEffect } from "react";

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


export const api = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: '' }),
    endpoints: (builder) => ({
        getUSers: builder.query({
            query: () => 'users'
        })
    })
});


export const { useGetUsersQuery } = api;


function HandleCount() {
    // const [count, setCount] = useState(0)


    // useEffect(() => {
    //     setCount(prev => prev + 1);
    // }, []);


    // const handleInc = () => {
    //     setCount(prev => prev + 1);
    // };

    // const handkeDec = () => {
    //     setCount(prev => prev - 1);
    // }


    // return (
    //     <div>
    //         <h5>{count}</h5>
    //         <button disabled={count >= 5} onClick={handleInc}>INC </button>
    //         <button onClick={handkeDec}>DEC</button>
    //         <button onClick={() => setCount(0)}>Reset</button>
    //     </div>
    // )

    // function Greeting({ name }) {
    //     return (
    //         <h4>
    //             {name ? `Hello ${name}` : 'guest user'}
    //         </h4>
    //     )
    // }

    // return <Greeting name='varun' />


    const initialProducts = [
        { id: 1, name: "Phone", price: 20000 },
        { id: 2, name: "Laptop", price: 50000 },
        { id: 3, name: "Watch", price: 3000 }
    ]

    function ProductLists() {
        const [products, setProducts] = useState(initialProducts);

        const handleDelete = (id) => {
            setProducts(prev => prev.filter(product => product.id !== id))
        };

        return (
            <div>
                <h5>{products}</h5>
                <ul>
                    {products.map((pro) => (
                        <li key={pro.id}>
                            {pro.name} - {pro.price}
                            <button onClick={() => handleDelete(pro.id)}>Delete</button>
                        </li>

                    ))}
                </ul>
            </div>
        )
    }

    return <ProductLists />

    const ADD_ITEM = 'ADD_ITEM';
    function addItem(item) {
        return {
            type: ADD_ITEM,
            payload: item
        }
    }

    function cardReducer(state = [], action) {
        switch (action, type) {
            case ADD_ITEM:
                return [...state, action.payload];
            default:
                return state;
        }
    }
}


export default HandleCount;