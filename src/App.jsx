import { useState } from "react";
import Education from "./components/education.jsx";
import Experience from "./components/experience.jsx";
import Information from "./components/information.jsx";

import "./components/styles/App.css";

const emptyInformation = {
	name: "",
	email: "",
	phone: "",
	linkedin: "",
	website: "",
};

const emptyEducation = {
	school: "",
	location: "",
	major: "",
	minor: "",
	start: "",
	end: "",
};

const emptyExperience = {
	position: "",
	company: "",
	location: "",
	start: "",
	end: "",
	description: "",
};

export default function App() {
	const [information, setInformation] = useState(emptyInformation);
	const [education, setEducation] = useState(emptyEducation);
	const [experience, setExperience] = useState(emptyExperience);

	return (
		<div className="app">
			<div className="input-area">
				<Information info={information} setInfo={setInformation}></Information>
				<Education edu={education} setEdu={setEducation}></Education>
				<Experience exp={experience} setExp={setExperience}></Experience>
			</div>
		</div>
	);
}
