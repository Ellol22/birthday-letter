import Loading from "./components/Loading/Loading";
import Hero from "./components/Hero/Hero";
import Password from "./components/Password/Password";
import LoveQuestion from "./components/LoveQuestion/LoveQuestion";
import Envelope from "./components/Envelope/Envelope";

import { useApp } from "./context/AppContext";

function App() {

    const { step } = useApp();

    switch(step){

        case "loading":
            return <Loading/>

        case "hero":
            return <Hero/>

        case "password":
            return <Password />;

        case "question":
            return <LoveQuestion />;
        case "envelope":
            return <Envelope />;

        default:
            return <Loading/>

    }

}

export default App;