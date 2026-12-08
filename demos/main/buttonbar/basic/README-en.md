# WUIButtonbar - Basic demo

## Preview

<iframe src="index.html" width="100%" height="400" scrolling="no"></iframe>

## Description

This demo shows the use of WUIButtonbar's basic functionality.

## WUI/JS Stack

- WUIIcon - 0.17
- WUIButtonbar - 0.1

## Documentation

- [WUI/JS Main Lib](https://github.com/wui-js/wuijs-main-lib/blob/main/docs/README-en.md): Global documentation.
- [WUIIcon](https://github.com/wui-js/wuijs-main-lib/blob/main/docs/classes/icon/wui-icon-en.md): `WUIIcon` component documentation.
- [WUIButtonbar](https://github.com/wui-js/wuijs-main-lib/blob/main/docs/classes/buttonbar/wui-buttonbar-en.md): `WUIButtonbar` component documentation.

## Source

| Type | File |
|:----:| ------- |
| CSS  | [style.css](./style.css) |
| HTML | [index.html](./index.html) |
| JS   | [main.js](./main.js) |

## Implementation

CSS code:

```css
html,
body {
	height: 100%;
	margin: 0;
	padding: 0;
}

nav {
	display: flex;
	margin: 20px;
	flex-direction: column;
	align-items: flex-start;
	gap: 20px;
}

.output {
	font-family: monospace;
}
```

HTML head:

```html
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.17.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.17.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/buttonbar/wui-buttonbar-0.1.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/buttonbar/wui-buttonbar-0.1.css">
<script type="text/javascript" src="/libraries/wui-js/main/buttonbar/wui-buttonbar-0.1.js"></script>
```

HTML code:

```html
<nav>
	<div class="wui-buttonbar my-buttonbar buttonbar1"></div>
	<div class="wui-buttonbar my-buttonbar buttonbar2"></div>
	<div class="output"></div>
</nav>
```

JS code:

```js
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
```

