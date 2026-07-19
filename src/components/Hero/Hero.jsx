import "./Hero.css";
import { useApp } from "../../context/AppContext";


function Hero(){

    const { setStep } = useApp();


    return(

        <div className="hero">


            <div className="hero-card english-text">


                <h3>

                    🎂 Happy Birthday 🎂

                </h3>



                <h1>

                    Shamshomty ❤️

                </h1>




                <p>

                    I made something special just for you.

                </p>




                <button

                onClick={()=>setStep("password")}

                >

                    Open My Heart ❤️

                </button>



            </div>


        </div>

    )

}


export default Hero;