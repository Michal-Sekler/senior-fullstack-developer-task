import { createRouter, createWebHistory } from "vue-router"
import Login from "../views/Login.vue"

const routes = [
	{
		path: "/",
		name: "Login",
		component: Login,
	},
	{
		path: "/home",
		name: "Home",
		meta: { roles: ["regular","editor","admin"] },
		// Lazy loading for better performance
		component: () => import("../views/Home.vue"),
	},
	{
		path: "/admin",
		name: "Admin",
		meta: { roles: ["admin"] },
		component: () => import("../views/AdminView.vue"),
	},
	{
		path: "/editor",
		name: "Editor",
		meta: { roles: ["editor","admin"] },
		component: () => import("../views/EditorView.vue"),
	},
]

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();
  const requiredRoles = to.meta.roles;

  if (!requiredRoles) {
    return next();
  }

  const hasRole = requiredRoles.some(role =>
    auth.roles.includes(role)
  );

  if (!hasRole) {
    return next("/unauthorized");
  }

  next();
});

const router = createRouter({
	history: createWebHistory(),
	routes,
})

export default router
