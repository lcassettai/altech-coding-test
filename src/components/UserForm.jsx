import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router";
import { ToastContainer, toast } from "react-toastify";

const UserForm = () => {
  const { users, addUser } = useContext(UserContext);
  const navigate = useNavigate();

  const submitHandler = (event) => {
    event.preventDefault();
    const newUser = {
      id: users.length + 1,
      name: event.target.name.value,
      email: event.target.email.value,
      password: event.target.password.value,
    };

    addUser(newUser);
    event.target.reset();
    toast(`User ${newUser.name} Created Successfully! `);
  };

  return (
    <div className="user-form-container">
      <h2>Create User</h2>
      <form onSubmit={submitHandler}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" />
        </div>
        <button type="submit">Submit</button>
      </form>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
};

export default UserForm;
