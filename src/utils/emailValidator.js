// ✅ Complete Email Validator - FIXED
export const validateMUETEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, role: null, message: "❌ Invalid email format" };
  }

  const [localPart, domain] = email.toLowerCase().split('@');

  // ✅ Students Domain
  if (domain === 'students.muet.edu.pk') {
    // ✅ PhD Student Pattern: YYphdXX123
    if (localPart.includes('phd')) {
      const match = localPart.match(/^(\d{2})phd([a-z]{2})(\d{3})$/);
      if (match) {
        return { 
          valid: true, 
          role: 'phd', 
          roleName: 'PhD Student',
          message: "✅ Valid PhD student email" 
        };
      }
    } 
    // ✅ Master's Student Pattern: YYmeXX123
    else if (localPart.includes('me')) {
      const match = localPart.match(/^(\d{2})me([a-z]{2})(\d{3})$/);
      if (match) {
        return { 
          valid: true, 
          role: 'masters', 
          roleName: "Master's Student",
          message: "✅ Valid Master's student email" 
        };
      }
    }
    // ✅ Bachelor's Student Pattern: YYXX123 (2-4 letters)
    else if (/^\d{2}[a-z]{2,4}\d{3}$/.test(localPart)) {
      return { 
        valid: true, 
        role: 'bachelor', 
        roleName: "Bachelor's Student",
        message: "✅ Valid Bachelor's student email" 
      };
    }
    
    return { 
      valid: false, 
      role: null, 
      message: "❌ Invalid student email format.\n\n📝 EXAMPLE VALID EMAILS:\n• Bachelor: 24cs017@students.muet.edu.pk\n• Bachelor: 24bscs048@students.muet.edu.pk\n• Master's: 23mese008@students.muet.edu.pk\n• PhD: 24phdcs012@students.muet.edu.pk" 
    };
  }
  
  // ✅ Faculty Domain
  else if (domain === 'faculty.muet.edu.pk') {
    return { 
      valid: true, 
      role: 'faculty', 
      roleName: 'Faculty Member',
      message: "✅ Valid faculty email" 
    };
  }
  
  // ✅ Admin Domain
  else if (domain === 'admin.muet.edu.pk') {
    return { 
      valid: true, 
      role: 'admin', 
      roleName: 'Administrator',
      message: "✅ Valid administrator email" 
    };
  }

  // ❌ Block all other emails
  return { 
    valid: false, 
    role: null, 
    message: "❌ Invalid MUET email domain.\n\n✅ ACCEPTED DOMAINS:\n• @students.muet.edu.pk (Bachelor's, Master's, PhD)\n• @faculty.muet.edu.pk (Faculty)\n• @admin.muet.edu.pk (Administrator)\n\n📝 EXAMPLE VALID EMAILS:\n• Bachelor: 24bscs048@students.muet.edu.pk\n• Master's: 23mese008@students.muet.edu.pk\n• PhD: 24phdcs012@students.muet.edu.pk\n• Faculty: name@faculty.muet.edu.pk\n• Admin: name@admin.muet.edu.pk" 
  };
};

// ✅ Get user info from email
export const getUserInfoFromEmail = (email) => {
  const validation = validateMUETEmail(email);
  if (!validation.valid) return null;
  
  return {
    email: email,
    role: validation.role,
    roleName: validation.roleName,
    name: getDefaultNameFromEmail(email)
  };
};

// ✅ Generate default name from email
const getDefaultNameFromEmail = (email) => {
  const [localPart] = email.split('@');
  if (localPart.includes('.')) {
    return localPart.split('.').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }
  return localPart;
};