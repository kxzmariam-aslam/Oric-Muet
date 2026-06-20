// Generate Secure Password
export const generateSecurePassword = () => {
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const special = '@!#$%';
  
  let password = '';
  
  // Add MUET prefix
  password += 'MUET';
  
  // Add 2 uppercase
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  
  // Add 3 lowercase
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  
  // Add 2 numbers
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  
  // Add 1 special character
  password += special[Math.floor(Math.random() * special.length)];
  
  // Shuffle the password
  return password.split('').sort(() => Math.random() - 0.5).join('');
};