import { useAuth } from "../../hooks/useAppContext";

export default function SettingsPage() {
  const { user } = useAuth();

  if (!user) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg p-6 shadow border">
        <h1 className="text-3xl font-bold mb-6">Settings</h1>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              value={user.name}
              disabled
              className="w-full px-4 py-2 bg-gray-100 border rounded"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              value={user.email}
              disabled
              className="w-full px-4 py-2 bg-gray-100 border rounded"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
