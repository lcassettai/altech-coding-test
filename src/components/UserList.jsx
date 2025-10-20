import { useContext } from "react";
import { UserContext } from "../context/UserContext.jsx";

const UserList = () => {
  const { users, addUser } = useContext(UserContext);

  const addUserHandler = () => {
    const newUser = {
      id: users.length + 1,
      name: `New User ${users.length + 1}`,
      email: `newuser${users.length + 1}@example.com`,
    };
    addUser(newUser);
  };

  return (
    <div className="user-list">
      <div className="user-list-header">
        <h2>User List</h2>
        <button onClick={addUserHandler}>Add User</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users
            ? users.map((user) => {
                return (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                  </tr>
                );
              })
            : null}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;
