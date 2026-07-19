import "./Final.css";
import { useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";


function Final() {

    const [opened, setOpened] = useState(false);



    function openGift(){

        setOpened(true);


        confetti({

            particleCount:300,

            spread:180,

            origin:{y:.6}

        });

    }



    return(

        <div className="final-page">


            <div className="floating-hearts">

                ❤️ 💕 💗 ❤️ 💖

            </div>




            {!opened ? (

                <motion.div

                className="gift-section"

                initial={{
                    opacity:0,
                    y:100,
                    scale:.7
                }}

                animate={{
                    opacity:1,
                    y:0,
                    scale:1
                }}

                transition={{
                    duration:1,
                    ease:"easeOut"
                }}

                >


                    <h1 className="english-text">

                        Your Last Gift 🎁

                    </h1>




                    <motion.div

                    className="gift-box"

                    onClick={openGift}

                    whileHover={{
                        scale:1.15,
                        rotate:8
                    }}

                    whileTap={{
                        scale:.9
                    }}

                    >

                        🎁

                    </motion.div>




                    <p className="english-text">

                        Click the gift ❤️

                    </p>



                </motion.div>



            ) : (



                <motion.div

                className="final-message"

                initial={{
                    opacity:0,
                    y:120,
                    scale:.8
                }}

                animate={{
                    opacity:1,
                    y:0,
                    scale:1
                }}

                transition={{
                    duration:1,
                    ease:"easeOut"
                }}

                >



                    <div className="heart">

                        ❤️

                    </div>




                    <h1 className="english-text">

                        Happy Birthday

                    </h1>




                    <h2 className="english-text">

                        My Everything 🌸

                    </h2>

                    <img
                        src="/images/final.jpg"
                        alt="Us Together"
                        className="final-photo"
                    />



                    <p className="arabic-text">


                        Thank you for existing.

                        <br/>

                        Thank you for every beautiful memory.

                        <br/><br/>


                        مهما حصل...

                        <br/>

                        هتفضلي واحدة من أغلى الناس في قلبي.

                        <br/><br/>


                        أتمنى أشوفك دايمًا مبسوطة...

                        <br/>

                        وربنا يحققلك كل اللي نفسك فيه.


                    </p>




                    <h3 className="english-text">

                        With all my love ❤️

                    </h3>




                    <span className="english-text">

                        — Ali

                    </span>



                </motion.div>


            )}



        </div>

    )

}


export default Final;