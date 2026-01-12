import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup(props) {

     const navigate = useNavigate()


    const [eusername, seteusername] = useState()

    const [epassword, setepassword] = useState()

    const users = props.users
    const setusers = props.setusers


    function handleUinput(event) {
        seteusername(event.target.value)

    }

    function handlePinput(event) {
        setepassword(event.target.value)

    }

    function addUser() {

        setusers([...users, { username: eusername, password: epassword }])
        navigate("/")
    }


    return (
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 border rounded-md">
                <h1 className="text-3xl font-medium">Hey Hi </h1>
                <p>Signup here :) </p>
                <div className="flex flex-col gap-2 my-2">
                    <input type="text"
                        className="w-52 border-black p-1 bg-transparent border rounded-md"
                        placeholder="Username"
                        onChange={handleUinput}
                    ></input>

                    <input type="text"
                        className="w-52 border-black p-1 bg-transparent border rounded-md"
                        placeholder="Password"
                        onChange={handlePinput}
                    ></input>

                    <input type="text"
                        className="w-52 border-black p-1 bg-transparent border rounded-md"
                        placeholder="Confirm Password"></input>

                    <button className="bg-[#F6A000] w-24 p-1" onClick={addUser}>
                        Signup
                    </button>

                    <p>Already have an account? <Link to={"/"} className="underline">Login</Link> </p>
                </div>

            </div>
        </div>
    )
}
export default Signup;