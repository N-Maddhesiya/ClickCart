const users = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@example.com', role: 'Customer' },
  { id: 2, name: 'Admin User', email: 'admin@example.com', role: 'Admin' }
];

function AdminUsers() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold">Admin users</h1>
      <div className="mt-6 divide-y divide-slate-200">
        {users.map((user) => (
          <div key={user.id} className="flex items-center justify-between py-4">
            <div>
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-slate-600">{user.email}</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm">{user.role}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminUsers;
