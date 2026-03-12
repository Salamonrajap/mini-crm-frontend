import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AdminUsers() {

  const [users, setUsers] = useState([]);

  const loadUsers = async () => {

    try {

      const res = await api.get("/admin/users");

      setUsers(res.data);

    } catch (error) {

      console.log("Error loading users");

    }

  };

  useEffect(() => {

    loadUsers();

  }, []);

  const deleteUser = async (id) => {

    await api.delete(`/admin/users/${id}`);

    loadUsers();

  };

  return (

    <div>

      <h2>Users</h2>

      {users.map((user) => (

        <div key={user.id}>

          {user.name} - {user.email}

          <button
            onClick={() => deleteUser(user.id)}
            style={{ marginLeft: "10px" }}
          >
            Delete
          </button>

        </div>

      ))}

    </div>

  );

}