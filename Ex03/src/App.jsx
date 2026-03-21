import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [userId, setUserId] = useState("");
  const [inputId, setInputId] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect( () =>{
    async function fetchData() {
      try {
        setError(null);
        setLoading(true);
        if(!userId) return;
        const id = parseInt(userId);
        if (id < 1 || id > 10) {
          setError("User not found");
          setUser(null);
          return;
        }
        const url = `https://jsonplaceholder.typicode.com/users/${id}`;
        var res = await fetch(url);
        if (!res.ok) throw new Error("User not found");
        var data = await res.json();
        setUser(data);
      } catch (error) {
        setError(error.message);
      }finally{
        setLoading(false);
      }
    }
    fetchData();

  },[userId])
  
  function searchHandle(){
    setUserId(inputId);
    console.log(inputId);
  }
  return (
    <>
    <div>
      <input type="text" value={inputId} onChange={(e) => {setInputId(e.target.value)}}/>
      <button onClick={searchHandle}>Search</button>
    </div>
  
    {loading && <p>Loading...</p>}
    {error && <p>{error}</p>}
    {
      
      user && (
        <div>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      )
    }
    </>
  )
}

export default App
