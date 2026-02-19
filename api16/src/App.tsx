import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import PostList from "./pages/PostList";
import PostPage from "./pages/PostPage";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<PostList />} />
        <Route path="/posts/:id" element={<PostPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

