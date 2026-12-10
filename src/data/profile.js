export const profile = {
  name: 'Zcendreigh Desoloc',
  title: 'Information Technology Student',
  school: 'Asia Pacific College',
  photo: 'images/Profile.jpg', 

  about: [
    'I have experience troubleshooting computer hardware and software, and I learn fast through hands-on work, especially tasks related to computer system services.',
    'I build apps and plan them using Figma and flowcharts. I have also worked with Java, Python, HTML, CSS and JavaScript.',
  ],

  skills: [
    {
      category: 'Programming',
      items: ['Java', 'Python', 'HTML', 'CSS', 'JavaScript'],
    },
    {
      category: 'Design & Planning',
      items: ['Figma', 'Flowcharts', 'App Planning'],
    },
    {
      category: 'Computer System Services',
      items: ['Hardware Troubleshooting', 'Software Troubleshooting', 'Quick Learner'],
    },
  ],

  projects: [
    {
      title: 'School System Management',
      description:
        'An app that records grades and sections. Each teacher can set the section and subject, and can set the grades of students.',
      tags: ['Grades', 'Sections', 'Teacher Access'],
      link: '',
    },
    {
      title: 'LINGAP: DSWD Donation Management System',
      description:
        'A donation management system for DSWD. New employees can be registered and assigned a position, and each employee is directed to their own work tab based on that position.',
      tags: ['Donations', 'Employee Registration', 'Role-based Tabs'],
      link: '',
    },
  ],

  experience: [
    {
      role: 'Student',
      org: 'Asia Pacific College',
      period: 'Present',
      points: [
        'Built the School System Management app and the LINGAP donation management system.',
        'Planned app designs and flows using Figma and flowcharts.',
        'Gained hands-on experience troubleshooting computer hardware and software.',
      ],
    },
  ],

  // Add as many photos as you like. Put files in public/images/
  gallery: [
    { src: 'images/gallery-1.svg', alt: 'Placeholder photo 1', caption: 'Caption 1' },
  ],

  // type can be: email, phone, github, linkedin
  contacts: [
    {
      type: 'email',
      label: 'Email',
      value: 'ztdesoloc@student.apc.edu.ph',
      href: 'mailto:ztdesoloc@student.apc.edu.ph',
    },
    { type: 'phone', label: 'Phone', value: '09756368984', href: 'tel:+639756368984' },
    { type: 'github', label: 'GitHub', value: 'Zcendreigh', href: 'https://github.com/Zcendreigh' },
    {
      type: 'linkedin',
      label: 'LinkedIn',
      value: 'Zcendreigh Desoloc',
      // TODO: replace with your real profile link, e.g. https://www.linkedin.com/in/your-link
      href: 'https://www.linkedin.com/search/results/all/?keywords=Zcendreigh%20Desoloc',
    },
  ],
}
