import { BrowserRouter, Route, Routes } from "react-router-dom";
import Categories from "./components/Categories";
import Header from "./components/Header";
import PostDetailPage from "./components/PostDetailPage";
import PostList from "./components/PostList";
import Login from "./components/Login"; // Жаңадан қосылды
import Register from "./components/Register"; // Жаңадан қосылды

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        
        <Routes>
          <Route path="/" element={<PostList />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/post/:id" element={<PostDetailPage />} />
          
          {/* Авторизация маршруттары */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;