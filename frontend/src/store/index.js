import { createStore } from "vuex"

export default createStore({
	state: () => ({
		user: null,
	}),
	getters: {
		roles: (state) => state.user?.roles || [],
	},
	mutations: {
		// Define your mutations here
	},
	actions: {
		// Define your actions here
	},
	modules: {
		// Define your modules here
	},
})
