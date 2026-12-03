export interface ProfileInfo {
  fullName: string;
  shortName: string;
  discipline: string;
  degree: string;
  university: string;
  graduationYear: string;
  cgpa: string;
  location: string;
  email: string;
  phone: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinHandle: string;
  resumePath: string;
  photoPath: string;
  heroTitle: string;
  heroSubtitle: string;
  statusLabel: string;
  bio: string;
}

export const PROFILE: ProfileInfo = {
  fullName: 'Rajeshwari M',
  shortName: 'RM',
  discipline: 'Electronics & Communication Engineering',
  degree: 'B.E. in Electrical & Communication Engineering (ECE)',
  university: 'Anna University, Tiruchirappalli',
  graduationYear: '2029',
  cgpa: '9.0',
  location: 'Tamil Nadu, India',
  email: 'susilaravi2203@gmail.com',
  phone: '+91 9443962198',
  githubUrl: 'https://github.com/rajeshwari229080',
  githubHandle: 'rajeshwari229080',
  linkedinUrl: 'https://www.linkedin.com/in/rajeshwari2208/',
  linkedinHandle: 'linkedin.com/in/rajeshwari2208',
  resumePath: './RW resume.pdf',
  photoPath: './R photo.jpg',
  heroTitle: 'I build embedded hardware, test circuits, and write Python.',
  heroSubtitle:
    "I'm Rajeshwari M, an ECE student at Anna University, Tiruchirappalli. My work sits between microcontroller firmware, Proteus circuit simulation, IoT sensors, and Python data tools.",
  statusLabel: 'Open to ECE & Embedded internships',
  bio: 'Results-driven ECE student with strong skills in electronics, communication systems, embedded C programming, IoT, microcontrollers, and MATLAB simulations.',
};
