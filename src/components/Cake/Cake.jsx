import "./Cake.css";
import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import useMicrophone from "../../hooks/useMicrophone";
import { useApp } from "../../context/AppContext";


function Cake() {

    const [flame,setFlame] = useState(true);
    const [smoke,setSmoke] = useState(false);

    const { setStep } = useApp();


    const {
        micActive,
        isBlowing,
        startMicrophone
    } = useMicrophone();



    useEffect(()=>{

        if(isBlowing && flame){

            setFlame(false);

            setSmoke(true);


            confetti({

                particleCount:150,
                spread:90,
                origin:{
                    y:0.6
                }

            });



            setTimeout(()=>{

                setStep("final");

            },3000);


        }


    },[isBlowing]);




    return (

        <div className="cake-container">


            <img
                src="/images/cake.png"
                className="cake-image"
                alt="birthday cake"
            />



            <div className="number-candles">


                <div className="number-candle">

                    <span className="english-text">
                        2
                    </span>


                    {flame && (
                        <div className="flame"></div>
                    )}


                    {smoke && (
                        <div className="smoke"></div>
                    )}

                </div>





                <div className="number-candle">

                    <span className="english-text">
                        3
                    </span>


                    {flame && (
                        <div className="flame"></div>
                    )}


                    {smoke && (
                        <div className="smoke"></div>
                    )}

                </div>


            </div>





            {!micActive && (

                <button

                    className="blow-button english-text"

                    onClick={startMicrophone}

                >

                    🎤 Allow Microphone

                </button>

            )}






            {micActive && flame && (

                <p className="blow-hint arabic-text">

                    انفخي الشمع 🎤💨

                </p>

            )}






            {!flame && (

                <h2 className="wish-text english-text">

                    🎉 Happy Birthday Shamshomty ❤️

                </h2>

            )}



        </div>

    );

}


export default Cake;