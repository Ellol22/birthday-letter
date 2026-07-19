import "./Password.css";
import { useState } from "react";
import { useApp } from "../../context/AppContext";


function Password() {


    const { setStep } = useApp();


    const [password, setPassword] = useState("");

    const [error, setError] = useState("");



    function checkPassword(){


        if(password === "15/10/2024"){


            setStep("question");


        }else{


            setError("Wrong password ❤️");


        }


    }




    return(


        <div className="password-page">


            <div className="password-card english-text">



                <h1>

                    🔒

                </h1>



                <h2>

                    Only for Shamshomty ❤️

                </h2>




                <p>

                    Enter our special date...

                </p>





                <input

                    type="password"

                    placeholder="Password"

                    value={password}

                    onChange={(e)=>setPassword(e.target.value)}

                />





                <button

                    onClick={checkPassword}

                >

                    Continue ❤️

                </button>





                <span>

                    {error}

                </span>



            </div>


        </div>


    )


}


export default Password;