import Header from "../components/Header";
import UserList from "../components/UserList";
import "../styles/Home.css";
import { ToastContainer } from "react-toastify";
const Home = () => {
  return (
    <>
      <div className="home-container">
        <Header />
        <UserList />
      </div>
      <ToastContainer />
    </>
  );
};

export default Home;
