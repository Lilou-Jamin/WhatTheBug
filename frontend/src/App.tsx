import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Layout from "./components/layout/Layout";

import HomePage from "./pages/HomePage";
import IdentifyPage from "./pages/IdentifyPage";
import ExplorePage from "./pages/ExplorePage";
import AboutPage from "./pages/AboutPage";
import SpeciesDetailPage from "./pages/SpeciesDetailPage";

export default function App() {

    return (
        <BrowserRouter>

            <Routes>

                <Route element={<Layout />}>

                    <Route
                        index
                        element={<HomePage />}
                    />

                    <Route
                        path="identify"
                        element={<IdentifyPage />}
                    />

                    <Route
                        path="explore"
                        element={<ExplorePage />}
                    />

                    <Route
                        path="about"
                        element={<AboutPage />}
                    />

                    <Route
                        path="species/:id"
                        element={<SpeciesDetailPage />}
                    />

                    <Route
                        path="*"
                        element={
                            <div className="p-16 text-center">
                                <h1 className="text-4xl font-bold">
                                    404
                                </h1>
                                <p className="mt-4">
                                    Page introuvable
                                </p>
                            </div>
                        }
                    />

                </Route>

            </Routes>

        </BrowserRouter>
    );
}