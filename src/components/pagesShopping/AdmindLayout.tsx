import AdminSidebar from "./AdminSidebar"
import { Outlet } from "react-router-dom"

const AdmindLayout = () => {

      return (

            <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] bg-green-200/50">

                  {/* Sidebar*/}
                  <aside className="p-2 border-r border-gray-400 lg:bg-green-600">
                        <AdminSidebar />
                  </aside>

                  {/* Content */}
                  <div className="min-w-0 min-h-screen bg-green-50/50">
                        <Outlet />
                  </div>

            </div>
      )
}

export default AdmindLayout