import Footer from "./components/Footer";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import SignUp from "./components/SignUp";
import "./index.css";
export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <SignUp />
      <Login />
      <Footer />
    </div>
  );
}
