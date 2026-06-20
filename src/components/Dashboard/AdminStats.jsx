import { TrendingUp, Users, DollarSign, FileText, Award, Briefcase } from 'lucide-react';

const AdminStats = () => {
  const stats = [
    { label: 'Total Projects', value: '47', change: '+12%', icon: FileText, color: 'bg-blue-500' },
    { label: 'Total Grants', value: '₨25.8M', change: '+8%', icon: DollarSign, color: 'bg-green-500' },
    { label: 'Active Users', value: '245', change: '+15%', icon: Users, color: 'bg-purple-500' },
    { label: 'Publications', value: '156', change: '+23%', icon: TrendingUp, color: 'bg-orange-500' },
    { label: 'Patents Filed', value: '12', change: '+3', icon: Award, color: 'bg-red-500' },
    { label: 'Startups', value: '8', change: '+2', icon: Briefcase, color: 'bg-indigo-500' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-xs text-green-600 mt-1">{stat.change}</p>
            </div>
            <div className={`${stat.color} p-3 rounded-lg`}>
              <stat.icon className="text-white" size={24} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminStats;