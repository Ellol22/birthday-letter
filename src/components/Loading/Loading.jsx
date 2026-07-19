import "./Loading.css";
import { useEffect } from "react";
import { useApp } from "../../context/AppContext";


function Loading() {

    const { setStep } = useApp();


    useEffect(() => {

        const timer = setTimeout(() => {

            setStep("hero");

        },3000);


        return ()=>clearTimeout(timer);


    },[]);



    return (


        <div className="loading-screen">


            <h1 className="loading-title english-text">


                A little surprise

                <br />

                for my

                <span> Shamshomty ❤️</span>


            </h1>




            <p className="loading-text english-text">


                Preparing something special...


            </p>




            <div className="loading-bar">


                <div className="loading-progress"></div>


            </div>



        </div>


    );

}


export default Loading;