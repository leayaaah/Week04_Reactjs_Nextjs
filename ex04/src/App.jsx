import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'


function App() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect( () =>{
    async function fetchData() {
      try {
        setError(null);
        setLoading(true);
        const url = 'https://jsonplaceholder.typicode.com/todos';
        var res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch data");
        var data = await res.json();
        setData(data);
      } catch (error) {
        setError(error.message);
      }finally{
        setLoading(false);
      }
    }
    fetchData();

  },[])
  
  function searchHandle(){
    setUserId(inputId);
    console.log(inputId);
  }
  return (
    <>
    <div> 
      <option value="complete">Complete</option>
      <select name="" id=""></select>

    </div>
  
    {loading && <p>Loading...</p>}
    {error && <p>{error}</p>}
    {
      data.map((item) => {
        return (
          <div key = {item.id}>
            <h2>Title: {item.title}</h2>
          </div>
        )
      })
    }
    </>
  )
}

export default App
