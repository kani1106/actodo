import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function Login(props) {

    const navigate = useNavigate()

    const [eusername, seteusername] = useState()

    const [epassword, setepassword] = useState()

    const [ruser, setRuser] = useState()

    const users = props.users




    function checkUser() {

        var userfond = false

        users.forEach(function (item) {
            if (item.username === eusername && item.password === epassword) {
                console.log("Login Successful")
                userfond = true
                navigate ("/landing",{state:{user:eusername}})
            }

            if (userfond === false) {
                console.log("Login Failed")
                setRuser(false)
            }

        })


    }

    function handleUinput(event) {
        seteusername(event.target.value)

    }

    function handlePinput(event) {
        setepassword(event.target.value)

    }

    return (
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 border rounded-md">
                <h1 className="text-3xl font-medium">Hey Hi </h1>
                {ruser ? <p>I help you manage your activites after you login :) </p> : <p className="text-red-500">"Please Signup before your Login"</p>}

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

                    <button className="bg-[#8272DA] w-24 p-1" onClick={checkUser}>
                        Login
                    </button>

                    <p>Don't have an account? <Link to={"/signup"} className="underline" onClick={checkUser}>Signup</Link> </p>
                </div>

            </div>
        </div>
    )
}
export default Login;