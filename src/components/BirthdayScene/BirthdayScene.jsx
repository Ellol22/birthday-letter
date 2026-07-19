import "./BirthdayScene.css";
import Cake from "../Cake/Cake";


function BirthdayScene(){

    return(

        <div className="birthday-scene">


            <div className="hearts">
                ❤️ 💕 ❤️ 💗
            </div>



            <h1 className="english-text">

                Happy Birthday Shamshomty ❤️

            </h1>




            <div className="cake-area">

                <Cake />

            </div>



        </div>

    )

}


export default BirthdayScene;