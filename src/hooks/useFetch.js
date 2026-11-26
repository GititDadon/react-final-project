import { useState, useEffect } from 'react'
/**
 * @param {string} url - the address to fetch
 * @returns {{ data: any, loading: boolean }}
 *   data    - the JSON that the url returned (null until it arrives)
 *   loading - true while waiting for the answer
 */
export default  function useFetch(url) {
   const [data,setData]=useState(null);
   const [loading,setLoading]=useState(true);
  useEffect(() => {
    const fetchData=async ()=>{
      try{
        const cachedData=localStorage.getItem(url);
        if(cachedData!==null){ // אם המידע כבר שמור
          setData(JSON.parse(cachedData));
          return;
        }
        const response=await fetch(url);
        if(!response.ok){
          throw new Error('Failed to fetch data');
        }
        const result=await response.json();
        setData(result);
        localStorage.setItem(url,JSON.stringify(result));
      }catch(error){
        console.error(error)
      }finally{
        setLoading(false)
      }
    }
          fetchData();

     
  
}, [])

  return { data, loading }
}
