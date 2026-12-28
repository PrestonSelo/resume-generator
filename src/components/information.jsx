import "./styles/information.css";

export default function Information({ info, setInfo }) {
	const handleInformation = (e) => {
		const { name, value } = e.target;

		setInfo({ ...info, [name]: value });
	};

	return (
		<div className="information-inputs">
			<h1>Personal Information</h1>
			<label>
				Full Name:{" "}
				<input name="name" value={info.name} onChange={handleInformation} />
			</label>
			<label>
				Email:{" "}
				<input
					type="email"
					name="email"
					value={info.email}
					onChange={handleInformation}
				/>
			</label>
			<label>
				Phone:{" "}
				<input name="phone" value={info.phone} onChange={handleInformation} />
			</label>
			<label>
				LinkedIn:{" "}
				<input
					name="linkedin"
					value={info.linkedin}
					onChange={handleInformation}
				/>
			</label>
			<label>
				Personal Website:{" "}
				<input name="name" value={info.website} onChange={handleInformation} />
			</label>
		</div>
	);
}
