
const filter = ({filterData, category, setCategory}) => {

    function catogryHandler(title){
        setCategory(title);
    }

  return (
    <div className="w-11/12 flex flex-wrap max-w-max space-x-4 gap-y-4 mx-auto py-4 justify-center">
      {
        filterData.map((ele)=>{
            return <button 
                    className={`text-lg px-2 py-1 rounded-md font-medium text-white bg-black hover:bg-black/50 hover:cursor-pointer border-2 transition-all duration-300
                        ${category === ele.title ? "bg-black/60 border-white" : "bg-black/40 border-transparent" }
                    `}
                    key={ele.id}
                    onClick={()=> catogryHandler(ele.title)}
                >
                {ele.title}
            </button>
        })
      }
    </div>
  )
}

export default filter
