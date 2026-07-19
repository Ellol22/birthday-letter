import { useEffect, useRef, useState } from "react";
import { useApp } from "../../context/AppContext";
import "./Music.css";


function Music(){

    const audioRef = useRef(null);

    const [playing,setPlaying] = useState(false);

    const { step } = useApp();



    useEffect(()=>{


        if(step === "letter"){


            const startMusic = async ()=>{

                try{

                    await audioRef.current.play();

                    setPlaying(true);

                }

                catch(error){

                    console.log("Waiting for user interaction");

                }

            };


            startMusic();


        }


    },[step]);





    function toggleMusic(){


        if(!audioRef.current) return;



        if(playing){

            audioRef.current.pause();

            setPlaying(false);

        }

        else{

            audioRef.current.play();

            setPlaying(true);

        }


    }




    return(

        <>


        <audio

            ref={audioRef}

            src="/music/kol-sana.mp3"

            loop

        />



        {step === "gallery" || step === "birthday" || step === "final" ? (

            <button

                className="music-button"

                onClick={toggleMusic}

            >

                {playing ? "🔊" : "🎵"}

            </button>

        ):null}



        </>

    )


}


export default Music;