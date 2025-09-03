import { Outlet } from "react-router";
import './styles/App.css';
import {Navbar} from "./components/Navbar.jsx";

function App() {

  return (
      <>
        <Navbar />
        <main>
          <Outlet />
        </main>
      </>
  )
}

export default App
