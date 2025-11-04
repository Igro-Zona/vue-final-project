import { defineStore } from "pinia";

export const useSidebarStore = defineStore("sidebar", {
	state: () => ({ sidebar: false }),
	getters: {
		getSidebar: (state) => state.sidebar,
	},
	actions: {
		toogle() {
			this.sidebar = !this.sidebar;
		},
	},
});
