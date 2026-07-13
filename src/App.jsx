import { Route, Routes } from "react-router-dom"
import Header from "./components/header"
import Sidebar from "./components/sidebar"
import Users from "./components/users"
import Posts from "./components/posts"
import Repiest from "./components/repiest"
import Products from "./components/products"
import Comments from "./components/comments"

const App = () => {
  return <>
    <div className="wrap">
      <div className="sidebar">
        <Sidebar />
      </div>
      <main className="main">
        <div className="header">
          <Header />
        </div>
        <div className="content">
          <Routes>
            <Route path="/users" element={<Users />} />
            <Route path="/posts" element={<Posts />} />
            <Route path="/repiest" element={<Repiest />} />
            <Route path="/products" element={<Products />} />
            <Route path="/comments" element={<Comments />} />
          </Routes>
        </div>
      </main>
    </div>
  </>
}

export default App