import Header from "../components/Header";
import Card from "../components/Card";
import TodoContainer from "../components/TodoContainer";

import { useLocation } from "react-router-dom";


function Landing(){

    const data = useLocation()
    console.log(data.state.user)

    return(
         <div className="bg-black p-16">

      <div className="bg-[#EFEFEFEF] p-10 border rounded-md">

      {/*Header*/}

        <Header username={data.state.user}/>

        {/*Card*/}

        <div className="flex justify-between flex-wrap my-5 gap-7">

          <Card bgcolor={"#8272DA"} title={"23"} subtitle={"Chennai"} />
          <Card bgcolor={"#EC605C"} title={"January"} subtitle={"01"} />
          <Card bgcolor={"#D18701"} title={"Built Using"} subtitle={"React"} />

        </div>

        {/*Todo*/}

        <div>

          <TodoContainer/>

        </div>


      </div>

    </div>

    )
}

export default Landing ;