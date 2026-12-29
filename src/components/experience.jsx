import "./styles/experience.css";

export default function Experience({ exp, setExp }) {
	const handleExperience = (e) => {
		const { name, value } = e.target;

		setEdu({ ...exp, [name]: value });
	};

	return (
		<div className="experience-inputs">
			<h1>Experience</h1>
			<label>
				Position:{" "}
				<input
					name="position"
					value={exp.position}
					onChange={handleExperience}
				/>
			</label>
			<label>
				Company:{" "}
				<input name="company" value={exp.company} onChange={handleExperience} />
			</label>
			<label>
				Location:{" "}
				<input
					name="location"
					value={exp.location}
					onChange={handleExperience}
				/>
			</label>
			<label>
				Start:{" "}
				<input name="start" value={exp.start} onChange={handleExperience} />
			</label>
			<label>
				End: <input name="end" value={exp.end} onChange={handleExperience} />
			</label>
			<label>
				Description:{" "}
				<input
					name="description"
					value={exp.description}
					onChange={handleExperience}
				/>
			</label>
		</div>
	);
}
