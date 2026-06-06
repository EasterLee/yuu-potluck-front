import type { CardParam } from "../types";

export default function Card({
	id,
	name,
	email,
	foodItem,
	foodType,
	servings,
	allergies,
	notes,
}: CardParam) {
	return (
		<>
			<div className="card" id={id}>
				<div className="card-body">
					<h5 className="card-title">{foodItem}</h5>
					<h6 className="card-subtitle mb-2 text-body-secondary">
						{servings}
					</h6>
					<p className="card-text">{notes}</p>
				</div>
			</div>
		</>
	);
}
