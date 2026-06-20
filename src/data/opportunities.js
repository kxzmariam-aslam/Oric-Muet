export const opportunities = [
  {
    id: 'sch001',
    title: 'HEC Indigenous 5000 Scholarship',
    category: 'Scholarship',
    icon: '🎓',
    categoryColor: '#FF6B9D',
    description: 'Fully funded 2-year scholarship for engineering students with minimum CGPA 3.0.',
    deadline: '2024-12-25',
    deadlineText: 'Dec 25, 2024',
    daysLeft: 15,
    eligibility: ["Bachelor's 3rd+ Semester", "CGPA >= 3.0"],
    provider: 'Higher Education Commission',
    amount: 'PKR 1,500,000',
    duration: '2 years'
  },
  {
    id: 'int001',
    title: 'Summer Internship - Systems Limited',
    category: 'Internship',
    icon: '💼',
    categoryColor: '#FFD93D',
    description: '6-week paid summer internship in Karachi. Focus: Python, React.js, Database Design.',
    deadline: '2024-11-30',
    deadlineText: 'Nov 30, 2024',
    daysLeft: 8,
    eligibility: ["Bachelor's 4th+ Semester", "Master's All Years"],
    provider: 'Systems Limited',
    stipend: 'PKR 75,000',
    duration: '6 weeks',
    location: 'Karachi, Sindh'
  },
  {
    id: 'rg001',
    title: 'NRPU Research Grant - Tier 2',
    category: 'Research Grant',
    icon: '🔬',
    categoryColor: '#6BCB77',
    description: 'Funding for innovative research projects in engineering and technology.',
    deadline: '2024-12-10',
    deadlineText: 'Dec 10, 2024',
    daysLeft: 12,
    eligibility: ["Faculty Members", "PhD Students"],
    provider: 'National Research Programme',
    fundingAmount: 'PKR 500,000',
    duration: '3 years'
  },
  {
    id: 'web001',
    title: 'Career Development Webinar',
    category: 'Webinar',
    icon: '🎤',
    categoryColor: '#4D96FF',
    description: 'Interactive webinar on interview preparation and professional networking.',
    deadline: '2024-10-20',
    deadlineText: 'Oct 20, 2024',
    daysLeft: 2,
    eligibility: ["All Students", "Faculty"],
    provider: 'MUET ORIC',
    format: 'Online (Zoom)',
    duration: '2 hours'
  }
];

export const getUserOpportunities = (role) => {
  let filtered = [...opportunities];
  
  switch (role) {
    case 'bachelor':
      filtered = filtered.filter(opp => 
        opp.category !== 'Research Grant'
      );
      break;
    case 'faculty':
      filtered = filtered.filter(opp => 
        opp.category === 'Research Grant' || opp.category === 'Webinar'
      );
      break;
    default:
      break;
  }
  
  return filtered;
};

export const getStatsByRole = (role) => {
  const stats = {
    bachelor: { active: 12, applied: 3, saved: 5, completed: 2 },
    masters: { active: 8, applied: 4, saved: 3, completed: 1 },
    phd: { active: 6, applied: 2, saved: 4, completed: 0 },
    faculty: { active: 4, applied: 1, saved: 2, completed: 1 },
    admin: { active: 15, applied: 0, saved: 0, completed: 0 }
  };
  return stats[role] || stats.bachelor;
};