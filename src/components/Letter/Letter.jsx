import "./Letter.css";
import { TypeAnimation } from "react-type-animation";
import { useApp } from "../../context/AppContext";


function Letter() {

    const { setStep } = useApp();


    return (

        <section className="letter-page">


            <div className="paper">


                <h1 className="english-text">

                    To my Shamshomty ❤️

                </h1>




                <div className="letter-text arabic-text">


                    <TypeAnimation

                        sequence={[
`
كل سنة وانتي طيبة يا أجمل حاجة حصلتلي ❤️

أنا عارف إن الفترة اللي فاتت كانت صعبة
وحصل بينا حاجات كسرت قلبك
وأنا متأكد إني غلطت وقصرت ف حقك كتير
بسبب الظروف و بسببي مش هتفرق 
حقك عليا يا نور عيني

يمكن الكلام ميصلحش كل حاجة
بس كان لازم تعرفي إن ولا يوم
بطلتي تكوني أغلى واحدة عندي

أنا بوعدك
إني أفضل أشتغل على نفسي
وأبقى الشخص اللي تستحقيه

وأتمنى من كل قلبي إن الأيام تكتب لنا النهاية اللي نفسنا فيها
لما نبقى إحنا الاتنين جاهزين

معلش لو طولت كلام عن اللي فات

النهارده يوم لازم نفرح فيه
علشان اتولدت اجمل بنوته ف الكون

كل سنة وانتي طيبة يا Shamshomty

وأتمنى تكوني أسعد إنسانة في الدنيا
و تكون سنه كلها فرحه وحاجات حلوة ❤️
`,
                            1
                        ]}


                        speed={80}

                        cursor={true}

                        repeat={0}

                    />


                </div>





                <button

                    className="english-text"

                    onClick={() => setStep("gallery")}

                >

                    Open Our Memories 📸


                </button>



            </div>


        </section>

    );

}


export default Letter;