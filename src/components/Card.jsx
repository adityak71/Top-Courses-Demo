import {FcLike, FcLikePlaceholder} from 'react-icons/fc'
import { toast } from 'react-toastify';


const Card = ({cardData, likedCourses, setLikedCourses}) => {
    
    function likedClickHandler(){
        if(likedCourses.includes(cardData.id)){
            //liked already
            setLikedCourses((prev)=> prev.filter((cid)=> (cid !== cardData.id)));
            toast.warning("Liked Removed");
        }else{
            //if already liked
            if(likedCourses.length === 0){
                // empty array
                setLikedCourses([cardData.id]);
            }
            else{
                //if already any like
                setLikedCourses((prev)=>[...prev,cardData.id]);
            }
            toast.success("Liked Successfully");
        }
    }

    
  return (
    <div className='w-75 bg-gray-800 rounded-b-md overflow-hidden relative'>
      <div className=''>
        <img src={cardData.image.url} alt={cardData.image.alt} />

        <div className=' absolute bg-white rounded-full h-11 w-11 grid place-items-center right-2 top-36'>
            <button onClick={likedClickHandler}>
                {
                    likedCourses.includes(cardData.id) ? (<FcLike fontSize="1.75rem"/>) : (<FcLikePlaceholder fontSize="1.4rem" />)
                }
            </button>
        </div>
      </div>
      <div className='p-4'>
        <h3 className='text-white font-semibold text-lg leading-6'>{cardData.title}</h3>
        <p className='text-white mt-2'>
            {
                cardData.description.length > 100 ? (cardData.description.substring(0,100) + "....") : (cardData.description)
            }
        </p>
      </div>
    </div>
  )
}

export default Card

