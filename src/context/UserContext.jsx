import { useState, createContext } from "react";
import usersData from "../data/users.json";

export const UserContext = createContext({
  users: [],
  addUser: (user) => {},
});

export const UserContextProvider = (props) => {
  const [users, setUsers] = useState(usersData.users);

  const addUser = (user) => {
    setUsers((prevUsers) => [...prevUsers, user]);
  };

  return (
    <UserContext.Provider value={{ users, addUser }}>
      {props.children}
    </UserContext.Provider>
  );
};

export default UserContextProvider;
