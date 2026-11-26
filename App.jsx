import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import FoodList from "./pages/FoodList";
import AddFood from "./pages/AddFood";
import EditFood from "./pages/EditFood";
import FoodDetails from "./pages/FoodDetails";

function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Food List</Link>{" "}
                |{" "}
                <Link to="/add-food">Add Food</Link>{" "}
                |{" "}
                <Link to="/edit-food">Edit Food</Link>
            </nav>

            <Routes>
                <Route path="/" element={<FoodList />} />
                <Route path="/add-food" element={<AddFood />} />
                <Route path="/edit-food" element={<EditFood />} />
                <Route path="/food-details" element={<FoodDetails />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;