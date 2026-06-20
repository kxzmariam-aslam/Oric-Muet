import { FileText, Users, Award, Briefcase, TrendingUp, DollarSign } from 'lucide-react';

const QuickStats = ({ userRole }) => {
  const getStats = () => {
    const stats = {
      student: [
        { label: 'Active Opportunities', value: '12', change: '+3', icon: Briefcase, color: 'bg-blue-500', borderColor: 'border-blue-500' },
        { label: 'My Applications', value: '3', change: '+1', icon: FileText, color: 'bg-green-500', borderColor: 'border-green-500' },
        { label: 'Research Grants', value: '2', change: '₨50k', icon: Award, color: 'bg-purple-500', borderColor: 'border-purple-500' }
      ],
      faculty: [
        { label: 'Active Projects', value: '5', change: '+2', icon: FileText, color: 'bg-blue-500', borderColor: 'border-blue-500' },
        { label: 'Research Grants', value: '₨2.5M', change: '+₨500k', icon: DollarSign, color: 'bg-green-500', borderColor: 'border-green-500' },
        { label: 'Publications', value: '12', change: '+3', icon: Users, color: 'bg-purple-500', borderColor: 'border-purple-500' }
      ],
      researcher: [
        { label: 'Research Papers', value: '8', change: '+2', icon: FileText, color: 'bg-blue-500', borderColor: 'border-blue-500' },
        { label: 'Citations', value: '156', change: '+23', icon: TrendingUp, color: 'bg-green-500', borderColor: 'border-green-500' },
        { label: 'Collaborations', value: '4', change: '+1', icon: Briefcase, color: 'bg-purple-500', borderColor: 'border-purple-500' }
      ],
      industry: [
        { label: 'Active Partnerships', value: '3', change: '+1', icon: Briefcase, color: 'bg-blue-500', borderColor: 'border-blue-500' },
        { label: 'Sponsored Projects', value: '2', change: '+₨1M', icon: DollarSign, color: 'bg-green-500', borderColor: 'border-green-500' },
        { label: 'Tech Transfers', value: '1', change: '+1', icon: Award, color: 'bg-purple-500', borderColor: 'border-purple-500' }
      ],
      admin: [
        { label: 'Total Users', value: '245', change: '+15%', icon: Users, color: 'bg-blue-500', borderColor: 'border-blue-500' },
        { label: 'Active Grants', value: '₨15.2M', change: '+8%', icon: DollarSign, color: 'bg-green-500', borderColor: 'border-green-500' },
        { label: 'Publications', value: '89', change: '+12', icon: FileText, color: 'bg-purple-500', borderColor: 'border-purple-500' }
      ]
    };
    return stats[userRole] || stats.student;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {getStats().map((stat, index) => (
        <div key={index} className={`bg-white rounded-xl p-6 shadow-sm border-l-4 ${stat.borderColor} hover:shadow-md transition-all duration-200`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-800 mt-2">{stat.value}</p>
              <p className="text-xs text-green-600 mt-1">{stat.change} from last month</p>
            </div>
            <div className={`${stat.color} p-3 rounded-xl shadow-sm`}>
              <stat.icon className="text-white" size={24} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickStats;