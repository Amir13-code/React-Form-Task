function UserInfo({ user, remove }) {
  const { ad, soyad, email, sifre } = user;

  return (
    <div className="space-y-2">
      <p><strong>Ad:</strong> {ad}</p>
      <p><strong>Soyad:</strong> {soyad}</p>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Şifrə:</strong> {sifre}</p>
      <div className="mt-4">
        <button
          onClick={remove}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          Sil
        </button>
      </div>
    </div>
  );
}

export default UserInfo;
