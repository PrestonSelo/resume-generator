export default function Information({info, setInfo}) {

	const handleInformation = (e) => {
		infoType = e.target.name;
		infoValue = e.target.value;

		setInformation({ ...information, infoType: infoValue });
	};

	return (
		<div class="information-input">
			<label>
				Full Name:{" "}
				<input
					name="name"
					value={info.name}
					onChange={handleInformation}
				/>
			</label>
		</div>
	);
}
