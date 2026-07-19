import "./LoveQuestion.css";
import { useState } from "react";
import { useApp } from "../../context/AppContext";


const messages = [

  "متأكدة؟ 🥺",

  "فكري تاني ❤️",

  "حتى شوية؟ 🤏",

  "طب كملي الرسالة الأول... 🌸",

  "مهما كانت إجابتك... كنت حابب أفرحك النهارده ❤️"

];



function LoveQuestion() {


  const { setStep } = useApp();


  const [text, setText] = useState("لسه بتحبيني؟ ❤️");

  const [count, setCount] = useState(0);




  function handleNo() {


    if (count < messages.length) {


      setText(messages[count]);

      setCount(count + 1);


    } else {


      setStep("envelope");


    }


  }




  function handleYes() {


    setStep("envelope");


  }




  return (


    <div className="question-page">


      <div className="question-card arabic-text">



        <h1>

          {text}

        </h1>



        <div className="buttons">



          <button onClick={handleYes}>

            ❤️ آه

          </button>




          <button

            className="no-btn"

            onClick={handleNo}

          >

            💔 لا

          </button>



        </div>



      </div>



    </div>


  );


}


export default LoveQuestion;