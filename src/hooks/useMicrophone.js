import { useState, useRef } from "react";

function useMicrophone(){

    const [micActive, setMicActive] = useState(false);
    const [isBlowing, setIsBlowing] = useState(false);

    const animationRef = useRef(null);
    const streamRef = useRef(null);



    const stopMicrophone = ()=>{

        if(streamRef.current){

            streamRef.current
            .getTracks()
            .forEach(track => track.stop());

        }


        if(animationRef.current){

            cancelAnimationFrame(animationRef.current);

        }


        setMicActive(false);

    };



    const startMicrophone = async()=>{

        try{

            const stream =
            await navigator.mediaDevices.getUserMedia({
                audio:true
            });


            streamRef.current = stream;


            setMicActive(true);



            const audioContext =
            new AudioContext();



            const microphone =
            audioContext.createMediaStreamSource(stream);



            const analyser =
            audioContext.createAnalyser();


            analyser.fftSize = 256;


            microphone.connect(analyser);



            const dataArray =
            new Uint8Array(
                analyser.frequencyBinCount
            );



            const checkVolume = ()=>{


                analyser.getByteFrequencyData(dataArray);


                let volume = 0;


                for(let i=0;i<dataArray.length;i++){

                    volume += dataArray[i];

                }


                volume =
                volume / dataArray.length;



                console.log("Volume:",volume);



                if(volume > 35){

                    setIsBlowing(true);

                    stopMicrophone();

                    return;

                }



                animationRef.current =
                requestAnimationFrame(checkVolume);


            }



            checkVolume();



        }catch(error){

            console.log(
                "Microphone error:",
                error
            );

        }

    }



    return {

        micActive,

        isBlowing,

        startMicrophone,

        stopMicrophone

    }

}


export default useMicrophone;