import type { CardParam, SectionParam } from "../types";
import Card from "./Card";
import { ModalInsertBut, ModalInsert } from "./ModalInsert";

export default function Section({
	title,
	headerID,
	cards,
}: {
	title: string;
	headerID: string;
	cards: Array<CardParam>;
}) {
	return (
		<>
			<div className="section px-5 d-flex flex-column" id={headerID}>
				<div className="d-flex flex-row pt-5 nav-header mb-0 align-items-center">
					<h2>{title}</h2> <ModalInsertBut />
				</div>

				<div className="section-border flex-grow-1 my-3 py-5">
					{cards.map((val, idx) => (
						<Card key={idx} {...val} />
					))}
				</div>
			</div>

			<div className="section-divider"></div>
		</>
	);
}
