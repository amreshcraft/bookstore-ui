// router/router.tsx
import {
  createRouter,
  createRoute,
  createRootRouteWithContext,
  redirect,
} from "@tanstack/react-router";

import Login from "../components/Login";
import Signup from "../components/Signup";
import Dashboard from "../components/Dashboard";
import type { RouterContext } from "./context";
import BookList from "../components/BookList";



const rootRoute = createRootRouteWithContext<RouterContext>()();

const requireAuth = ({ context }: any) => {
  if (!context.auth.isAuthenticated) {
    throw redirect({ to: "/login" });
  }
};

const redirectIfAuth = ({ context }: any) => {
  if (context.auth.isAuthenticated) {
    throw redirect({ to: "/" });
  }
};

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  beforeLoad: redirectIfAuth,
  component: Login,
});

const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/signup",
  beforeLoad: redirectIfAuth,
  component: Signup,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  beforeLoad: requireAuth,
  component: Dashboard,
});


const bookListRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: requireAuth,
  component: BookList,
});


const routeTree = rootRoute.addChildren([
  loginRoute,
  signupRoute,
  dashboardRoute,
  bookListRoute
]);

export const router = createRouter({
  routeTree,
  context: {
    auth: {
      isAuthenticated: false,
      login: () => {},
      logout: () => {},
    },
  },
});