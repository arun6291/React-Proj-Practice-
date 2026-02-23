import React, { Suspense, use } from "react";
import { useState, useEffect, useReducer } from "react";
import Child from "./child";
import { useRef, forwardRef, useImperativeHandle } from "react";



function CounterData() {
    // const [count, setCount] = useState(0);

    // return (
    //     <div>
    //         <p>Count: {count}</p>
    //         <button onClick={() => setCount(count + 1)}>INC</button>
    //         <button onClick={() => setCount(count - 1)}>DEC</button>
    //     </div>
    // )

    // const [isLoggedIn, setLoggedIn] = useState(true);


    // if (isLoggedIn) {
    //     useEffect(() => {
    //         console.log('user loged in');
    //     }, [isLoggedIn]);

    // }

    // return (
    //     <div>
    //         <button onClick={() => setLoggedIn(true)}>Login</button>
    //     </div>
    // )



    // const [count, setCount] = useState(0);

    // return (
    //     <div>

    //         {count > 10 && <h4>More than 10</h4>}
    //         <h5>{count}</h5>
    //         <button onClick={() => setCount(prev => prev + 1)}>INC</button>
    //         <button disabled={count <= 0} onClick={() => setCount(prev => prev - 1)}>DEC</button>
    //         <button onClick={() => setCount(0)}>Reset</button>
    //     </div>
    // )


    // const [name, setName] = useState('');

    // return (
    //     <div>
    //         <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />
    //         {name.trim() === '' ? (
    //             <h4>Please enter you name</h4>
    //         ) : (
    //             <h4>Hello {name}</h4>
    //         )}
    //     </div>
    // )



    // const [isVisible, setVisble] = useState(false);

    // con
    // const [count, setCount] = useState(0);
    // const [name, setName] = useState('')

    // const increaseCount = () => {
    //     setCount(prev => prev + 1);
    // };

    // const decreaseCount = () => {
    //     setCount(p => p - 1);
    // };

    // const changeName = (newName) => {
    //     setName(newName);
    // }

    // return (
    //     <div>
    //         <h3>{name}</h3>
    //         <h2>Parent Count: {count}</h2>
    //         <Child onIncrease={increaseCount} onChange={changeName} onDecrease={decreaseCount} />

    //     </div>
    // )st handleChange = () => {
    //     setVisble(prev => !prev);
    // };

    // return (
    //     <div>
    //         <button onClick={handleChange}>
    //             {isVisible ? 'Hide Details' : 'show Details'}
    //         </button>

    //         {isVisible && (
    //             <p>This is hidden text now you can see</p>
    //         )}
    //     </div>
    // )




    // const [task, setTask] = useState('');
    // const [value, setValue] = useState([]);


    // const handleAdd = () => {
    //     if (task.trim() === '') return;

    //     setValue(p => [...p, task.trim()]);
    //     setTask('');
    // }


    // const handleDelete = (index) => {
    //     setValue(p => p.filter((_, i) => i !== index));
    // }

    // return (
    //     <div>
    //         <input type="text" placeholder="enter task" value={task} onChange={(e) => setTask(e.target.value)} />
    //         <button onClick={handleAdd}>Add Task</button>

    //         {value.length === 0 && <p>no task added</p>}

    //         <ul>
    //             {value.map((item, index) => {
    //                 return (
    //                     <li key={index}>{item}
    //                         <button onClick={() => handleDelete(index)}>Delete</button>
    //                     </li>
    //                 )
    //             })}
    //         </ul>
    //     </div>
    // )



    // const [loggedIn, setLoggedIn] = useState(false);
    // const [role, setRole] = useState('user');

    // const handleLog = () => {
    //     setLoggedIn(prev => !prev);
    // };


    // const toggleRole = () => {
    //     setRole(prev => (prev === 'user' ? 'admin' : 'user'));
    // };


    // return (
    //     <div>
    //         <button onClick={handleLog}>
    //             {setLoggedIn ? 'logout' : 'login'}
    //         </button>

    //         {!loggedIn ? (
    //             <h3>please login</h3>
    //         ) : (
    //             <div>
    //                 {role === 'admin' ? (
    //                     <div>
    //                         <p>admin panel</p>
    //                     </div>
    //                 ) : (
    //                     <div>
    //                         <p>user panel</p>
    //                     </div>
    //                 )
    //                 }
    //             </div>
    //         )
    //         }
    //     </div>
    // )



    // const [count, setCount] = useState(0);

    // const handleIncrese = () => {
    //     setCount(prev => prev + 2);
    // }

    // const handleDec = () => {
    //     if (count > 0) {
    //         setCount(prev => prev - 1);
    //     }
    // }

    // return (
    //     <div>
    //         <h4>{count}</h4>
    //         <button disabled={count <= 0} onClick={handleDec}>-1</button>
    //         <button onClick={handleIncrese}>+2</button>
    //         <button onClick={() => setCount(0)}>Reset</button>
    //     </div>
    // )


    // const [count, setCount] = useState(0);

    // const increaseCount = () => {
    //     setTimeout(() => {
    //         setCount(prev => prev + 1);
    //     }, 3000);
    // }


    // return (
    //     <div>
    //         <h5>{count}</h5>
    //         <button onClick={increaseCount}>INC aftr 3 sec</button>
    //     </div>
    // )


    // const [isOn, setIsOn] = useState(false);

    // const handleData = () => {
    //     setIsOn(isOn => !isOn);
    // }

    // useEffect(() => {
    //     document.body.style.backgroundColor = isOn ? 'black' : 'white';
    //     return () => {
    //         document.body.style.backgroundColor = 'white';
    //     }    
    // }, [isOn]);

    // return (
    //     <div>
    //         <button onClick={handleData} style={{ backgroundColor: 'white' }}>
    //             {isOn ? 'Off' : 'On'}
    //         </button>
    //     </div>
    // )


    // const [toggle, setToggle] = useState(false)

    // const handleText = () => {
    //     setToggle(prev => !prev);
    // }

    // return (
    //     <div>
    //         <button onClick={handleText}>
    //             {toggle ? 'Hide Message' : 'show Message'}
    //         </button>
    //         {toggle && <p>This is text to show</p>}
    //     </div>
    // )


    // const [login, setLogin] = useState(false);


    // const handleLogin = () => {
    //     setLogin(true);
    // }

    // const handleLogout = () => {
    //     setLogin(false);
    // }

    // return (
    //     <div>
    //         {!login ? (
    //             <button onClick={handleLogin}>Log In</button>
    //         ) : (
    //             <div>
    //                 <h2>User Profile</h2>
    //                 <p>Welcome back</p>
    //                 <button onClick={handleLogout}>Log Out</button>
    //             </div>
    //         )}
    //     </div>
    // )



    // const CustomInput = forwardRef((props, ref) => {
    //     const internalRef = useRef();

    //     useImperativeHandle(ref, () => ({
    //         focus: () => {
    //             internalRef.current.focus();
    //         },
    //         clear: () => {
    //             internalRef.current.value = "";
    //         }
    //     }));

    //     return <input ref={internalRef} />;
    // });

    // function Parent() {
    //     const inputRef = useRef();

    //     return (
    //         <>
    //             <CustomInput ref={inputRef} />
    //             <button onClick={() => inputRef.current.focus()}>
    //                 Focus
    //             </button>
    //             <button onClick={() => inputRef.current.clear()}>
    //                 Clear
    //             </button>
    //         </>
    //     );
    // }


    // function HandleApp() {
    //     const user = 'arun';

    //     return <Parent user={user} />
    // }

    // function Parent({ user }) {
    //     return <Child user={user} />
    // }

    // function Child({ user }) {
    //     return <GrandChild user={user} />
    // }

    // function GrandChild({ user }) {
    //     return <h2>{user}</h2>
    // }


    // return <HandleApp />

    // const user = 'arun';

    // return (
    //     <UserContext.Provider value={user}>
    //         <Parent />
    //     </UserContext.Provider>
    // )


    // const Child = React.memo(function ({ name }) {
    //     console.log('child is not re-render now');
    //     return <h4>{name}</h4>
    // })

    // function Parent() {
    //     const [count, setCount] = useState(0);

    //     return (
    //         <div>
    //             <button onClick={() => setCount(count + 1)}>INC</button>
    //             <Child name='Arun' />
    //         </div>
    //     )
    // }const Checkout = React.lazy(() => import(''))

    // return <Parent />


    // const Profile = React.lazy(() => import('./Profile'));

    // return (
    //     <Suspense fallback={<div>Loading Profile</div>}>
    //         <Profile />
    //     </Suspense>
    // )
}




export default CounterData;

