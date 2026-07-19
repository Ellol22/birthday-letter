import "./Gallery.css";
import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import galleryData from "../../data/galleryData";


function Gallery() {

    const { setStep } = useApp();

    const [index, setIndex] = useState(0);



    useEffect(() => {


        if (index >= galleryData.length - 1) {


            const timeout = setTimeout(() => {

                setStep("birthday");

            }, 5000);



            return () => clearTimeout(timeout);


        }



        const timer = setTimeout(() => {


            setIndex(index + 1);


        }, 5000);



        return () => clearTimeout(timer);



    }, [index]);




    return (


        <div className="gallery-page">



            <div

                key={index}

                className="story-card"

            >



                <img

                    src={galleryData[index].image}

                    alt="memory"

                />




                <p className="arabic-text">

                    {galleryData[index].text}

                </p>




            </div>



        </div>


    )

}


export default Gallery;