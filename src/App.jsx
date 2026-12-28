import { useState } from "react";
import Information from "./components/information.jsx";
// import Experience from "./components/experience.jsx";
// import Education from "./components/education.jsx";
import "./App.css";

const emptyInformation = {
	name: "",
	email: "",
	phone: "",
	linkedin: "",
	website: "",
};

export default function App() {
	const [information, setInformation] = useState(emptyInformation);

	return (
		<div className="app">
			<Information info={information} setInfo={setInformation}>
				{" "}
			</Information>
		</div>
	);
}
