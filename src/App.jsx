import { useState } from "react";
import Information from "./components/information.jsx";
import Experience from "./components/experience.jsx";
import Education from "./components/education.jsx";

const emptyInformation = {
	name: "",
	email: "",
	phone: "",
	website: "",
	portfolio: "",
};

export default  function App(){
    const [information, setInformation] = useState(emptyInformation)

    return (
        <div>
            <Information info={information} setInfo={setInformation}> </Information>
        </div>
    )
}