const init = () => {
	const form = new WUIForm({
		selector: ".wui-form.my-form",
		fieldStyle: "box",
		submit: false,
		onScrolling: (top) => { },
		onSubmit: () => { }
	});
	form.init();
}

window.addEventListener("DOMContentLoaded", init);
