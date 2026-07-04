import { FaRegSadCry } from "react-icons/fa";
import Card from "./Card.jsx"
import { useState } from "react";

const Cards = ({courses,category}) => {
    const [likedCourses, setLikedCourses] = useState([]);
    
    
    if(courses === null || Object.keys(courses).length === 0){
        return (
            <div className="my-20 flex justify-center items-center flex-col">
                <FaRegSadCry fontSize="8rem"/>
                <h1 className="my-3.5 text-4xl text-center py-3.5 font-semibold">
                    No Data Found <br /> 
                    Please Try Again Later
                </h1>
            </div>
        )
    }
    


    let allCourses = Object.values(courses).flat();

    function categoryHandle(){
        if(category === "All"){
            return allCourses;
        }else{
            return courses[category];
        }
    }





  return (
    <div className="flex flex-wrap justify-center gap-4 mb-4">
      {
        categoryHandle().map((card)=>{
            return <Card 
                key={card.id} 
                cardData={{...card}} 
                likedCourses={likedCourses} 
                setLikedCourses={setLikedCourses}
            />
        })
      }
    </div>
  )
}

export default Cards;
