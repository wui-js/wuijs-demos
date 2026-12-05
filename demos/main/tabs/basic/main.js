const init = () => {
	const tabs = new WUITabs({
		selector: ".wui-tabs.my-tabs",
		//tabsLayout: "topbar",
		//tabsStyle: "join",
		//index: 0
	});
	tabs.init();
}

window.addEventListener("DOMContentLoaded", init);