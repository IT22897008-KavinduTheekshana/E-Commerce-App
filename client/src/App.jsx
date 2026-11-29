import { Route, Routes } from "react-router-dom"
import AuthLayout from "./components/auth/layout"
import AdminLayout from "./components/admin-view/layout"

function App() {
  

  return (
    <div className="flex flex-col overflow-hidden bg-white">

      <Routes>
        <Route path="/auth" element={<AuthLayout/>}>
          <Route path="login" element={<div>Login</div>}/>
          <Route path="register" element={<div>Register</div>}/>
        </Route>
        <Route path="/admin" element={<AdminLayout/>}>
          <Route path="dashboard" element={<div>Dashboard</div>}/>
          <Route path="features" element={<div>Features</div>}/>
          <Route path="products" element={<div>Products</div>}/>
          <Route path="orders" element={<div>Orders</div>}/>
        </Route>
      </Routes>

    </div>

  )
}

export default App
