import { Route, Routes } from "react-router-dom"
import AuthLayout from "./components/auth/layout"

function App() {
  

  return (
    <div className="flex flex-col overflow-hidden bg-white">

      <Routes>
        <Route path="/auth" element={<AuthLayout/>}>
          <Route path="login" element={<div>Login</div>}/>
          <Route path="register" element={<div>Register</div>}/>
        </Route>
      </Routes>

    </div>

  )
}

export default App
