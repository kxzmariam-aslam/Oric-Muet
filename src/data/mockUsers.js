export const mockUsers = [
  {
    id: 1,
    name: 'Ali Raza',
    email: 'ali.raza@students.muet.edu.pk',
    password: 'STU2024@ali',  // Auto-generated password
    role: 'student',
    firstLogin: true,
    isFirstTime: true
  },
  {
    id: 2,
    name: 'Dr. Sana Khan',
    email: 'sana.khan@faculty.muet.edu.pk',
    password: 'FAC2024@sana',  // Auto-generated password
    role: 'faculty',
    firstLogin: true,
    isFirstTime: true
  },
  {
    id: 3,
    name: 'Dr. Imran Ali',
    email: 'imran.ali@research.muet.edu.pk',
    password: 'RES2024@imran',  // Auto-generated password
    role: 'researcher',
    firstLogin: false,
    isFirstTime: false
  },
  {
    id: 4,
    name: 'Admin User',
    email: 'admin@admin.muet.edu.pk',
    password: 'ADMIN2024@admin',  // Auto-generated password
    role: 'admin',
    firstLogin: false,
    isFirstTime: false
  },
  {
    id: 5,
    name: 'Tech Solutions Ltd',
    email: 'contact@industry.muet.edu.pk',
    password: 'IND2024@tech',  // Auto-generated password
    role: 'industry',
    firstLogin: true,
    isFirstTime: true
  }
];

// Function to generate password for new user
export const generatePassword = (name, role) => {
  const rolePrefix = {
    student: 'STU',
    faculty: 'FAC',
    researcher: 'RES',
    admin: 'ADM',
    industry: 'IND'
  };
  const prefix = rolePrefix[role] || 'MUET';
  const randomNum = Math.floor(Math.random() * 1000);
  const namePart = name ? name.split(' ')[0].toLowerCase() : 'user';
  return `${prefix}${randomNum}@${namePart}`;
};