import Header from "./Header"
import Card from "./Card"
import TodoContainer from "./Todocontainer"
import { Link, useLocation } from "react-router-dom"

function Landing()
{
    const data = useLocation()

    return(
        <div className="bg-black p-16">
      <div className="bg-[#EFEFEF] p-10 border rounded-md">
        {/* Header */}
        <Header username={data.state.user}/>
        {/*Card*/}
        <div className="flex justify-between gap-7 my-5 flex-wrap">
          <Card bgcolor={"#8272DA"} title={"23"} subtitle={"Chennai"} />
          <Card bgcolor={"#FD6663"} title={"December"} subtitle={"14:03:34"} />
          <Card bgcolor={"#FCA201"} title={"Built Using"} subtitle={"React"} />
        </div>
        <TodoContainer/>
        <div className="text-center m-5"><Link to={"/"} className="underline"><button className="bg-[#8272DA] w-24 p-1 rounded-md">Logout</button></Link>
        </div>
          
      </div>

    </div>
    )
}

export default Landing 