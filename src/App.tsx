import { Route, Routes } from "react-router";
import Home from "./components/home/Home";
import UserProvider from "./components/providers/UserProviders";
import Navbar from "./components/navbar/NavBar";
import Login from "./components/login/Login";
import Register from "./components/register/Register";
import CatalogPage from "./components/catalog-page/CatalogPage";
import Details from "./components/details/Details";
import CreatePage from "./components/create-edit/Create";
import EditPage from "./components/create-edit/Edit";
import NotFound from "./components/not-found/NotFound";
import AboutUs from "./components/about-us/AboutUs";
import Profile from "./components/profile/Pprofile";
import Footer from "./components/footer/Footer";
import IsAuthenticated from "./guards/isAuthenticated/IsAuthenticated";
import IsGuest from "./guards/isGuest/Isguest";

function App() {
    return (
        <UserProvider>
            <div className="relative flex flex-col min-h-screen bg-green-200 text-black overflow-hidden">
                <Navbar />

                {/* Left Glow */}
                <div className="pointer-events-none absolute top-0 left-0 h-full w-1/6 bg-linear-to-r from-green-400/40 via-green-300/20 to-transparent blur-3xl"></div>

                {/* Right Glow */}
                <div className="pointer-events-none absolute top-0 right-0 h-full w-1/6 bg-linear-to-l from-green-400/40 via-green-300/20 to-transparent blur-3xl"></div>

                <div className="grow">
                    <Routes>
                        <Route path="/" element={<Home />} />

                        <Route element={<IsGuest />}>
                            <Route path="/users/login" element={<Login />} />
                            <Route
                                path="/users/register"
                                element={<Register />}
                            />
                        </Route>
                        <Route path="/pets/catalog" element={<CatalogPage />} />
                        <Route
                            path="/pets/details/:petId"
                            element={<Details />}
                        ></Route>

                        <Route element={<IsAuthenticated />}>
                            <Route
                                path="/users/profile"
                                element={<Profile />}
                            />
                            <Route path="/pets">
                                <Route path="create" element={<CreatePage />} />
                                <Route
                                    path="edit/:petId"
                                    element={<EditPage />}
                                />
                            </Route>
                        </Route>
                        <Route path="/about-us" element={<AboutUs />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </div>
                <Footer />
            </div>
        </UserProvider>
    );
}

export default App;
