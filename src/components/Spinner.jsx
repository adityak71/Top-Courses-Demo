import "./Spinner.css"
const Spiner = () => {
  return (
    <div className="flex flex-col items-center space-y-2 my-20">
      <div className="loader"></div>
      <p className="text-lg text-black font-semibold">Loading....</p>
    </div>
  )
}

export default Spiner
