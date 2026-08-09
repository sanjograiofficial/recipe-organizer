import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import RecipePage from "./pages/recipe/RecipePage";
import AddRecipe from "./pages/recipe/AddRecipe";
import ProtectedRoute from "./components/protectedRoute/protectedRoute";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/recipe/:id" element={<RecipePage />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/recipes/new" element={<AddRecipe />} />
      </Route>
    </Routes>
  );
};

export default App;
