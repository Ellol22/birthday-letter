import "./Envelope.css";
import { useApp } from "../../context/AppContext";


function Envelope() {

    const { setStep } = useApp();


    return (

        <div className="envelope-page">


            <div

                className="envelope"

                onClick={() => setStep("letter")}

            >


                <div className="cover"></div>


                <div className="letter">

                    💌

                </div>


            </div>




            <h2 className="arabic-text">

                اضغطي على الجواب ❤️

            </h2>



        </div>

    );

}


export default Envelope;