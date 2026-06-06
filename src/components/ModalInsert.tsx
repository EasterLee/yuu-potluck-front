import { useState } from "react";
import type { SectionParam } from "../types";

function AllergyEntry({
	allergy,
	onDelete,
}: {
	allergy: string;
	onDelete: () => void;
}) {
	return (
		<>
			<li className="list-group-item">
				<div className="input-group ">
					<input
						type="text"
						defaultValue={allergy}
						style={{ border: "none" }}
						className="form-control list-group-item-action text-black"
					/>
					<button className="btn btn-danger m-0" onClick={onDelete}>
						&times;
					</button>
				</div>
			</li>
		</>
	);
}

let nextId = 0;

export function ModalInsert({
	foodCatergory,
}: {
	foodCatergory: Array<SectionParam>;
}) {
	const [allergyInput, setAllergyInput] = useState("");
	const [allgergiesState, setAllgergies] = useState<
		{ id: number; name: string }[]
	>([]);
	const [foodItem, setFoodItem] = useState("");
	const [servings, setServings] = useState("");
	const [foodCate, setFoodCate] = useState("");
	const [foodNote, setFoodNote] = useState("");

	function clearForm() {
		setAllgergies([]);
		setFoodCate("");
		setFoodItem("");
		setServings("");
		setFoodNote("");
	}

	function sumbitAllergy() {
		if (allergyInput.length) {
			setAllgergies([
				...allgergiesState,
				{
					id: nextId++,
					name: allergyInput,
				},
			]);
			setAllergyInput("");
		}
	}

	return (
		<>
			<div
				className="modal fade"
				id="modalInsert"
				data-bs-backdrop="static"
				data-bs-keyboard="false"
			>
				<div className="modal-dialog">
					<div className="row" style={{ width: "800px" }}>
						<div className="col-6">
							<div className="modal-content ">
								<div className="modal-header">
									<h1
										className="modal-title fs-5"
										id="staticBackdropLabel"
									>
										Add Food Entry
									</h1>
									<button
										type="button"
										className="btn-close"
										data-bs-dismiss="modal"
									></button>
								</div>
								<div className="modal-body">
									<form>
										<div className="mb-3 mx-3 d-flex justify-content-between">
											<div className="me-3">
												<label
													htmlFor="inputFoodItem"
													className="form-label"
												>
													Food Item
												</label>
												<input
													type="text"
													className="form-control"
													id="inputFoodItem"
													aria-describedby="emailHelp"
													value={foodItem}
													onChange={(e) => {
														setFoodItem(
															e.target.value,
														);
													}}
												/>
											</div>
											<div>
												<label
													htmlFor="inputServings"
													className="form-label"
												>
													Servings
												</label>
												<input
													type="text"
													className="form-control"
													id="inputServings"
													value={servings}
													onChange={(e) => {
														setServings(
															e.target.value,
														);
													}}
												/>
											</div>
										</div>
										<div className="mx-3 mb-3">
											<label
												htmlFor="selectfoodCatergory"
												className="form-label"
											>
												Food Catergory
											</label>
											<select
												name="foodCatergory"
												id="selectfoodCatergory"
												className="form-select"
												value={foodCate}
												onChange={(e) => {
													setFoodCate(e.target.value);
												}}
											>
												<option value="">
													--Please choose an option--
												</option>
												{foodCatergory.map(
													(val, idx) => (
														<option
															key={idx}
															value={val.headerID}
														>
															{val.title}
														</option>
													),
												)}
											</select>
										</div>
										<div className="mx-3 mb-3">
											<label
												htmlFor="allergyInput"
												className="form-label"
											>
												Allergy
											</label>
											<div className="input-group">
												<input
													type="text"
													id="allergyInput"
													className="form-control"
													value={allergyInput}
													onChange={(e) => {
														setAllergyInput(
															e.target.value,
														);
													}}
													onKeyDown={(e) => {
														if (e.key === "Enter")
															sumbitAllergy();
													}}
												/>
												<button
													type="button"
													className="btn btn-primary"
													onClick={sumbitAllergy}
												>
													<svg
														xmlns="http://www.w3.org/2000/svg"
														width="25"
														height="25"
														viewBox="0 0 52 52"
														fill="white"
													>
														<path d="M38.5 25H27V14c0-.553-.448-1-1-1s-1 .447-1 1v11H13.5c-.552 0-1 .447-1 1s.448 1 1 1H25v12c0 .553.448 1 1 1s1-.447 1-1V27h11.5c.552 0 1-.447 1-1s-.448-1-1-1z" />
													</svg>
												</button>
											</div>
										</div>
										<div className="mx-3 mb-3">
											<label
												htmlFor="noteInput"
												className="form-label"
											>
												Note
											</label>
											<textarea
												id="noteInput"
												className="form-control"
												value={foodNote}
												onChange={(e) => {
													setFoodNote(e.target.value);
												}}
											/>
										</div>
									</form>
								</div>
								<div className="modal-footer">
									<button
										type="button"
										className="btn btn-secondary"
										onClick={() => {
											clearForm();
										}}
									>
										Clear
									</button>
									<button
										type="button"
										className="btn btn-danger"
										data-bs-dismiss="modal"
									>
										Close
									</button>
									<button
										type="button"
										className="btn btn-primary"
										data-bs-dismiss="modal"
									>
										Submit
									</button>
								</div>
							</div>
						</div>
						<div className="col-3 w-auto">
							<div className="modal-content">
								<div className="modal-header pe-5">
									<h1
										className="modal-title fs-5 ps-2"
										id="staticBackdropLabel"
									>
										Allergies
									</h1>
								</div>
								<div
									className="modal-body"
									style={{ minHeight: 100 }}
								>
									<ul className="list-group list-group-flush">
										{allgergiesState.map((item) => (
											<AllergyEntry
												key={item.id}
												onDelete={() => {
													setAllgergies(
														allgergiesState.filter(
															(a) =>
																a.id !==
																item.id,
														),
													);
												}}
												allergy={item.name}
											/>
										))}
									</ul>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

export function ModalInsertBut() {
	return (
		<>
			<button
				type="button"
				className="btn btn-primary p-0 ms-3 d-flex align-items-center justify-content-center "
				data-bs-toggle="modal"
				data-bs-target="#modalInsert"
				style={{ width: 30, height: 30, borderRadius: "50%" }}
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="50"
					height="50"
					viewBox="0 0 52 52"
					fill="white"
				>
					<path d="M38.5 25H27V14c0-.553-.448-1-1-1s-1 .447-1 1v11H13.5c-.552 0-1 .447-1 1s.448 1 1 1H25v12c0 .553.448 1 1 1s1-.447 1-1V27h11.5c.552 0 1-.447 1-1s-.448-1-1-1z" />
				</svg>
			</button>
		</>
	);
}
