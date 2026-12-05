# WUIButtonbar - Demo básico

## Previsualización

<iframe src="index.html" width="100%" height="400" scrolling="no"></iframe>

## Descripción

Esta demostración muestra el uso de las funciones básicas de WUIButtonbar.

## Stack WUI/JS

- WUIIcon - 0.16
- WUIButtonbar - 0.1

## Documentación

- [WUI/JS Main Lib](https://github.com/wui-js/wuijs-main-lib/blob/main/docs/README-es.md): Documentación general.
- [WUIIcon](https://github.com/wui-js/wuijs-main-lib/blob/main/docs/classes/icon/wui-icon-es.md): Documentación del componente `WUIIcon`.
- [WUIButtonbar](https://github.com/wui-js/wuijs-main-lib/blob/main/docs/classes/buttonbar/wui-buttonbar-es.md): Documentación del componente `WUIButtonbar`.

## Fuentes

| Tipo | Archivo |
|:----:| ------- |
| CSS  | [style.css](./style.css) |
| HTML | [index.html](./index.html) |
| JS   | [main.js](./main.js) |

## Implementación

Código CSS:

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

Cabecera HTML:

```html
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.16.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/icon/wui-icon-0.16.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/buttonbar/wui-buttonbar-0.1.root.css">
<link type="text/css" rel="stylesheet" href="/libraries/wui-js/main/buttonbar/wui-buttonbar-0.1.css">
<script type="text/javascript" src="/libraries/wui-js/main/buttonbar/wui-buttonbar-0.1.js"></script>
```

Código HTML:

```html
<nav>
	<div class="wui-buttonbar my-buttonbar buttonbar1"></div>
	<div class="wui-buttonbar my-buttonbar buttonbar2"></div>
	<div class="output"></div>
</nav>
```

Código JS:

```js
const init = () => {
	const output = document.body.querySelector(".output");
	const buttonbar1 = new WUIButtonbar({
		selector: ".wui-buttonbar.buttonbar1",
		buttons: [
			{ text: "Día", selectable: true, selected: true },
			{ text: "Semana", selectable: true },
			{ text: "Mes", selectable: true },
			{ text: "Año", selectable: true, enabled: false }
		],
		//flat: false,
		//join: true,
		//radio: true,
		onClick: (index, selected, options) => {
			output.textContent = `Clic ${options.text}: ${selected}`;
		}
	});
	const buttonbar2 = new WUIButtonbar({
		selector: ".wui-buttonbar.buttonbar2",
		buttons: [
			{ iconClass: "wui-icon list-line", selectable: true },
			{ iconClass: "wui-icon calendar-week-line", selectable: true },
			{ iconClass: "wui-icon map-line", text: "Mapa", onClick: () => {
				output.textContent = "Clic Mapa";
			} }
		],
		flat: true,
		join: false,
		radio: false,
		onClick: (index, selected) => {
			output.textContent = `Clic ${index}: ${selected}`;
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

