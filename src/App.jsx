import { useState } from "react";
import Form from "./components/Form";
import UserList from "./components/UserList";

function App() {
  const [users, setUsers] = useState([]);

  const add = (data) => {
    setUsers([...users, data]);
  };

  const remove = (index) => {
    const updated = users.filter((_, i) => i !== index);
    setUsers(updated);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-2xl w-full max-w-5xl grid grid-cols-1 md:grid-cols-2">
        <div className="p-6 border-r border-gray-200">
          <h2 className="text-2xl font-semibold text-blue-600 mb-4">
            Yeni İstifadəçi
          </h2>
          <Form onSubmit={add} />
        </div>
        <div className="p-6 h-[500px] overflow-y-auto">
          <h2 className="text-2xl font-semibold text-green-600 mb-4">
            İstifadəçi Siyahısı
          </h2>
          <UserList users={users} remove={remove} />
        </div>
      </div>
    </div>
  );
}

export default App;
