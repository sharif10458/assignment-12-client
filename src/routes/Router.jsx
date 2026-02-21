import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import NotFound from "../pages/NotFound/NotFound";
import AddArticle from "../pages/AddArticle/AddArticle";
import AllArticles from "../pages/AllArticles/AllArticles";
import ArticleDetails from "../pages/ArticleDetails/ArticleDetails";
import MyArticles from "../pages/MyArticles/MyArticles";
import UpdateArticle from "../pages/UpdateArticle/UpdateArticle";
import MyProfile from "../pages/MyProfile/MyProfile";
import Subscription from "../pages/Subscription/Subscription";
import Payment from "../pages/Payment/Payment";
import PremiumArticles from "../pages/PremiumArticles/PremiumArticles";
import Overview from "../pages/Dashboard/Overview";
import AllUsers from "../pages/Dashboard/AllUsers";
import AllArticlesAdmin from "../pages/Dashboard/AllArticlesAdmin";
import AddPublisher from "../pages/Dashboard/AddPublisher";
import PrivateRoute from "./PrivateRoute";
import AdminRoute from "./AdminRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/all-articles", element: <AllArticles /> },
      {
        path: "/articles/:id",
        element: <PrivateRoute><ArticleDetails /></PrivateRoute>
      },
      {
        path: "/add-article",
        element: <PrivateRoute><AddArticle /></PrivateRoute>
      },
      {
        path: "/my-articles",
        element: <PrivateRoute><MyArticles /></PrivateRoute>
      },
      {
        path: "/update-article/:id",
        element: <PrivateRoute><UpdateArticle /></PrivateRoute>
      },
      {
        path: "/my-profile",
        element: <PrivateRoute><MyProfile /></PrivateRoute>
      },
      {
        path: "/subscription",
        element: <PrivateRoute><Subscription /></PrivateRoute>
      },
      {
        path: "/payment",
        element: <PrivateRoute><Payment /></PrivateRoute>
      },
      {
        path: "/premium-articles",
        element: <PrivateRoute><PremiumArticles /></PrivateRoute>
      }
    ]
  },
  {
    path: "/dashboard",
    element: <AdminRoute><DashboardLayout /></AdminRoute>,
    children: [
      { path: "/dashboard", element: <Overview /> },
      { path: "/dashboard/all-users", element: <AllUsers /> },
      { path: "/dashboard/all-articles", element: <AllArticlesAdmin /> },
      { path: "/dashboard/add-publisher", element: <AddPublisher /> }
    ]
  },
  { path: "*", element: <NotFound /> }
]);

export default router;