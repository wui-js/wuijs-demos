const init = () => {
	const output = document.body.querySelector(".output");
	const buttonbar1 = new WUIButtonbar({
		selector: ".wui-buttonbar.buttonbar1",
		buttons: [
			{ text: "Day", selectable: true, selected: true },
			{ text: "Week", selectable: true },
			{ text: "Month", selectable: true },
			{ text: "Year", selectable: true, enabled: false }
		],
		//flat: false,
		//join: true,
		//radio: true,
		onClick: (index, selected, options) => {
			output.textContent = `Click ${options.text}: ${selected}`;
		}
	});
	const buttonbar2 = new WUIButtonbar({
		selector: ".wui-buttonbar.buttonbar2",
		buttons: [
			{ iconClass: "wui-icon list-line", selectable: true },
			{ iconClass: "wui-icon calendar-week-line", selectable: true },
			{ iconClass: "wui-icon map-line", text: "Map", onClick: () => {
				output.textContent = "Click Map";
			} }
		],
		flat: true,
		join: false,
		radio: false,
		onClick: (index, selected) => {
			output.textContent = `Click ${index}: ${selected}`;
		},
		onDblClick: (index) => {
			output.textContent = `DblClick ${index}`;
		}
	});
	buttonbar1.init();
	buttonbar2.init();
}

window.addEventListener("DOMContentLoaded", init);