import Form from "./my-components/Form"
import List from "./my-components/List"
import Dashboard from "./my-components/Dashboard"
import Pricing from "./my-components/Pricing"
import TodoProvider from "./context/TodoProvider"
import { BrowserRouter, Routes, Route , Link } from "react-router-dom";

export const AppRouter = () => {
    return (
        //define route => localhost:5173/ -> index.html (App.jx) /pricing -> (pricing.jsx)
        <BrowserRouter>
            <TodoProvider>
                <div>
                    <Link to="/add-todo">Add Todo</Link>
                    <Link to="/see-todo">See Todo</Link>
                </div>

                <Routes>
                    <Route path="/add-todo" element={<Form />} />
                    <Route path="/see-todo" element={<List />} />
                    <Route path="/Pricing" element={<Pricing />} />
                    <Route path="/Dashboard" element={<Dashboard />} />
                </Routes>
            </TodoProvider>
        </BrowserRouter>
    );
};

