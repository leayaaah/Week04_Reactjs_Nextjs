import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [data, setData] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  var url = "https://jsonplaceholder.typicode.com/users"

  useEffect( () => {
    async function fetchData() {
      try {
        var res = await fetch(url);
        var data = await res.json();
        if (!res.ok){
          throw new Error('Sorry have error with your url')
        }
        setData(data);
      } catch (er) {
        console.log(er.message);
        setError(er.message)
      }finally{
        setTimeout(() => {
          setLoading(false)
        }, 3000);
      }
    }
    fetchData();
  },[]);

  if (loading) {
    return <h1>Loading...</h1>
  }
  if (error) {
    return <h1>{error}</h1>
  }
  return (
    <>
      {
        data.map((item) => {
            return (
              <div key = {item.id}>
              <h2>{item.name}</h2>
              </div>
            )        
        })
      }
    </>
  )
}

export default App
