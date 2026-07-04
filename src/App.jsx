import { useState, useEffect } from "react";
import NavBar from "./components/NavBar.jsx"
import Filter from "./components/Filter.jsx"
import Cards from "./components/Cards.jsx"
import { filterData, apiUrl } from "./data.jsx";
import Spinner from "./components/Spinner.jsx";
import {toast} from "react-toastify";


const App = () => {

  const [courses, setCourses] = useState(null);
  const [loading, setloading] = useState(true);
  const [category, setCategory] = useState(filterData[0].title);



  async function fetchData () {
    try {
      const response = await fetch(apiUrl);

      if(!response.ok){
        throw new Error("Error Occurs while fetching data");
      }

      const output = await response.json();
      setCourses(output.data);

    } catch (error) {

      toast.error("Something went wrong while fetching data");
      console.log(error);

    }finally{
      setloading(false);
    }
  }

  useEffect(()=>{
    (async () => await fetchData())();
  },[])


  return (
    <div className="min-h-screen flex flex-col bg-gray-700">

      <div>
        <NavBar></NavBar>
      </div>

      <div>

        <div>
          <Filter 
            filterData={filterData}
            category={category}
            setCategory={setCategory}
          />
        </div>

        <div className="w-11/12 max-w-300 mx-auto flex flex-wrap justify-center items-center min-h[50vh]">
          {
            loading ? (<Spinner/>) : (<Cards courses={courses} category={category}/>)
          }
          
        </div>
      </div>

    </div>
  );
}

export default App
