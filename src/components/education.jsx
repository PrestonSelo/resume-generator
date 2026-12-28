import "./styles/education.css";

export default function Education({ edu, setEdu }) {
	const handleEducation = (e) => {
		const { name, value } = e.target;

		setEdu({ ...edu, [name]: value });
	};

	return (
		<div className="education-inputs">
			<h1>Education</h1>
			<label>
				School:{" "}
				<input name="school" value={edu.school} onChange={handleEducation} />
			</label>
			<label>
				Major:{" "}
				<input name="major" value={edu.major} onChange={handleEducation} />
			</label>
			<label>
				Minor:{" "}
				<input name="minor" value={edu.minor} onChange={handleEducation} />
			</label>
			<label>
				Start:{" "}
				<input name="start" value={edu.start} onChange={handleEducation} />
			</label>
			<label>
				End: <input name="end" value={edu.end} onChange={handleEducation} />
			</label>
			<label>
				City: <input name="city" value={edu.city} onChange={handleEducation} />
			</label>
			<label>
				Province:{" "}
				<input
					name="province"
					value={edu.province}
					onChange={handleEducation}
				/>
			</label>
		</div>
	);
}
