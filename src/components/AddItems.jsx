import React from "react";
import { useState } from "react";

function HandleFormData() {

    // const [FormData, setFormData] = useState({
    //     name: '',
    //     email: ''
    // });
    // const [message, setMessage] = useState('');
    // const [error, setError] = useState(false)

    // const handleData = (e) => {
    //     const { name, value } = e.target;

    //     setFormData(prev => ({
    //         ...prev,
    //         [name]: value
    //     }));
    // };

    // const handleSubmit = (e) => {
    //     e.preventDefault();

    //     if (!FormData.name.trim() || !FormData.email.trim()) {
    //         setError(true);
    //         setMessage('all fields are required');
    //         return;
    //     }

    //     setError(false);
    //     setMessage('Form submitted succ');

    // };

    // return (
    //     <div>
    //         <form action="" onSubmit={handleSubmit}>
    //             <input type="text" name="name" value={FormData.name} onChange={handleData} placeholder="Enter NAme" />
    //             <input type="text" name="email" value={FormData.email} onChange={handleData} placeholder="Enter Email" />

    //             <button type="submit"> Submit</button>
    //         </form>

    //         {message && (
    //             <p style={{ color: error ? 'red' : 'green' }}>{message}</p>
    //         )}
    //     </div>
    // )

    function ProductList() {
        const [products, setProducts] = useState([
            { id: 1, fruitName: 'mange', count: 10 },
            { id: 2, fruitName: 'apple', count: 20 },
            { id: 3, fruitName: 'banana', count: 30 },
            { id: 4, fruitName: 'orange', count: 34 },
            { id: 5, fruitName: 'kiwi', count: 56 }
        ]);


        const [newProduct, setNewProduct] = useState('');

        const handleAdd = () => {
            if (!newProduct.trim()) return;

            const product = {
                id: Date.now(),
                fruitName: newProduct.trim()
            }

            setProducts(prev => [...prev, product]);
            setNewProduct('');
        }

        const handleRemove = (id) => {
            setProducts(prev => prev.filter(product => product.id !== id));
        };

        return (
            <div>
                <h3>Priduct Lists</h3>

                <input type="text" value={newProduct} onChange={(e) => setNewProduct(e.target.value)} placeholder="Enter Product" />
                <button onClick={handleAdd}> Add Products</button>
                {products.length === 0 && <p>no products acailable</p>}

                <ul>
                    {products.map(pro => (
                        <li key={pro.id}>{pro.fruitName}
                            <button onClick={() => handleRemove(pro.id)}>Remove</button>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    return (
        <div>
            <ProductList />
        </div>
    )
}


export default HandleFormData;