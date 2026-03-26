import { Link } from "react-router-dom";

function AdminSidebar() {

  return (

    <div className="w-64 h-screen bg-coffee text-white p-6">

      <h1 className="text-2xl font-bold mb-8">
        Admin Panel
      </h1>

      <div className="flex flex-col gap-4">

        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/menu">Manage Menu</Link>
        <Link to="/orders">Orders</Link>

      </div>

    </div>

  );

}

export default AdminSidebar;