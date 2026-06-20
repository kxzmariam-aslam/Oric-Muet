import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { X, LayoutDashboard, Target, User, Settings, MessageSquare, Users } from 'lucide-react';

const MobileSidebar = ({ isOpen, onClose }) => {
  const { user } = useContext(AuthContext);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
      <div className="fixed left-0 top-0 bottom-0 w-64 bg-white shadow-xl">
        <div className="flex justify-between items-center p-4 border-b">
          <div className="flex items-center gap-2">
            <img 
              src="https://oric.muet.edu.pk/assets/ab1-Cere0Ipv.png"
              alt="ORIC"
              className="w-8 h-8 rounded-lg object-cover"
            />
            <span className="font-bold text-gray-800">MUET ORIC</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100">
            <X size={20} />
          </button>
        </div>
        <nav className="p-4 space-y-1">
          <NavLink to="/" className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50">
            <LayoutDashboard size={20} /> <span>Dashboard</span>
          </NavLink>
          <NavLink to="/opportunities" className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50">
            <Target size={20} /> <span>Opportunities</span>
          </NavLink>
          <NavLink to="/profile" className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50">
            <User size={20} /> <span>Profile</span>
          </NavLink>
          <NavLink to="/messages" className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50">
            <MessageSquare size={20} /> <span>Messages</span>
          </NavLink>
          <NavLink to="/settings" className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50">
            <Settings size={20} /> <span>Settings</span>
          </NavLink>
          {user?.role === 'admin' && (
            <NavLink to="/admin/users" className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50">
              <Users size={20} /> <span>Manage Users</span>
            </NavLink>
          )}
        </nav>
      </div>
    </div>
  );
};

export default MobileSidebar;