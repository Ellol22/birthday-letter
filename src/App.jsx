import Loading from "./components/Loading/Loading";
import Hero from "./components/Hero/Hero";
import Password from "./components/Password/Password";
import LoveQuestion from "./components/LoveQuestion/LoveQuestion";
import Envelope from "./components/Envelope/Envelope";
import Letter from "./components/Letter/Letter";
import Gallery from "./components/Gallery/Gallery";
import Birthday from "./components/Birthday/Birthday";
import Final from "./components/Final/Final";
import Music from "./components/Music/Music";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "./context/AppContext";


function App() {

    const { step } = useApp();


    let page;



    switch (step) {


        case "loading":

            page = <Loading />;

            break;



        case "hero":

            page = <Hero />;

            break;



        case "password":

            page = <Password />;

            break;



        case "question":

            page = <LoveQuestion />;

            break;



        case "envelope":

            page = <Envelope />;

            break;



        case "letter":

            page = <Letter />;

            break;



        case "gallery":

            page = <Gallery />;

            break;



        case "birthday":

            page = <Birthday />;

            break;



        case "final":

            page = <Final />;

            break;



        default:

            page = <Loading />;

    }



    return (

        <>

            <Music />


            <AnimatePresence mode="wait">


                <motion.div

                    key={step}

                    initial={{
                        opacity:0
                    }}

                    animate={{
                        opacity:1
                    }}

                    exit={{
                        opacity:0
                    }}

                    transition={{
                        duration:0.8
                    }}

                >

                    {page}

                </motion.div>


            </AnimatePresence>


        </>

    );

}


export default App;