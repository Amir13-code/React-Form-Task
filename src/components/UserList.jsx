function UserList({ users, remove }) {

  return (
    <div className="space-y-4">
      {users.map((user, index) => (
        <div
          key={index}
          className="border p-4 rounded-lg shadow-sm bg-gray-50 hover:bg-gray-100 transition"
        >
          <p><strong>Ad:</strong> {user.ad}</p>
          <p><strong>Soyad:</strong> {user.soyad}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Şifrə:</strong> {user.sifre}</p>

          <button
            onClick={() => remove(index)}
            className="mt-3 bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 transition"
          >
            Sil
          </button>
        </div>
      ))}
    </div>
  );
}

export default UserList;
