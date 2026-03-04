import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { routes } from "./routes";

export default function App() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                {routes.map((r) => (
                    <Route key={r.path} path={r.path} element={r.element} />
                ))}
            </Route>
        </Routes>
    );
}