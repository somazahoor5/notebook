import { useEffect, useState } from "react";
import UserCard from "./UserCard";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {

    const fetchUsers = async () => {

      try {
        const response = await fetch("https://randomuser.me/api/?results=5");
        const data = await response.json();
        setUsers(data.results);

      } catch (error) {   
        console.error("Error:", error);
      }

    };  

    fetchUsers();

  }, []);  

  return (
    <div>
      {users.map((user, index) => (
        <UserCard key={index} user={user} />
      ))}
    </div>
  );
}

export default Users;