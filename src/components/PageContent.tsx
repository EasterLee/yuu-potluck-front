import Section from "./Section";
import type { CardParam, SectionParam } from "../types";
import { ModalInsert } from "./ModalInsert";
import { useState, useEffect } from "react";

export default function PageContent({
	sections,
}: {
	sections: Array<SectionParam>;
}) {
	const [allEntries, setAllEntries] = useState<Array<CardParam>>([]);

	useEffect(() => {
		async function fetchAllEntries() {
			try {
				const res = await fetch("http://localhost:8080/api/entries");
				if (!res.ok) throw new Error(`HTTP error ${res.status}`);
				console.log(res.json());
			} catch (err) {
				console.log(err);
			}
		}
		fetchAllEntries();
	}, []);

	return (
		<div
			className="page-content"
			data-bs-spy="scroll"
			data-bs-target="#navtab"
		>
			{sections.map((val, idx) => (
				<Section key={idx} {...val} cards={[]} />
			))}

			<ModalInsert foodCatergory={sections} />
		</div>
	);
}
