import AdminSidebar from "./AdminSidebar"
import { Outlet } from "react-router-dom"

const AdmindLayout = () => {

      return (

            <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)]">

                  {/* Sidebar*/}
                  <aside className="p-2 border-r border-gray-400 lg:bg-green-600">
                        <AdminSidebar />
                  </aside>

                  {/* Content */}
                  <div className="min-w-0">
                        <Outlet />
                  </div>

            </div>
      )
}

export default AdmindLayout