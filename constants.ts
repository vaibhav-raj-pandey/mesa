
import { WorkExperience, Project, SkillCategory } from './types';

export const USER_NAME = "Vaibhav Raj Pandey";
export const USER_TITLE = "Embedded Software Engineer | Full-Stack Developer";
export const USER_EMAIL = "rajvaibhavpandey00@gmail.com";
export const USER_PHONE = "+919935320617";
export const USER_WEBSITE = "vaibhav.com";

export const SUMMARY = "I am an embedded software enthusiast seeking to address small to significant real-world issues using my skills.";

export const SKILLS: SkillCategory[] = [
  {
    category: "Programming and Development",
    items: ["C", "Python", "C++", "DSA", "ARM M Architecture", "Hostapd", "Wpa Supplicant", "WFA Certification", "gdb", "ftrace", "perf", "objdump", "strace", "cscope", "ctags", "Cross-compilation", "Jira", "Git"]
  },
  {
    category: "Related Skills",
    items: ["Web Development (MERN)", "Deep Learning", "LLMs", "GenAI"]
  },
  {
    category: "Platforms",
    items: ["IMX8", "vim3 (Android)", "RPi", "Intel NUC", "Intel BUPC"]
  }
];

export const EXPERIENCE: WorkExperience[] = [
  {
    role: "Senior Engineer",
    company: "Infineon Technologies",
    period: "Apr 2024 - Present",
    location: "Bangalore, India",
    points: [
      "Member of the Wi-Fi Software team, implementing features defined by the 802.11 specification.",
      "Expertise in firmware debugging, kernel and security issues, and user-space applications.",
      "Addressed multiple kernel null pointer de-referencing issues using gdb, ftrace, objdump.",
      "Enhanced DHD driver to include support for Qualcomm hosts with msm-kernels.",
      "Conducted packet analysis using Wireshark, specializing in 802.11 wireless frames.",
      "Resolved multiple WFA and Carplay certification issues (auth failure related).",
      "Mentored junior team members and delivered technical presentations."
    ]
  },
  {
    role: "Engineer",
    company: "Infineon Technologies",
    period: "Aug 2022 - Mar 2024",
    location: "Bangalore, India",
    points: [
      "Worked extensively on Linux device drivers and user-space tools like wpa_supplicant and hostapd.",
      "Optimized Wi-Fi connectivity solutions and debugging driver/firmware.",
      "Set up cross-compilation environments for the IMX8 Linux platform.",
      "Evaluated Wi-Fi performance testing and resolved connectivity issues."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "ARM based Task Scheduler",
    description: "Wrote a Round Robin algorithm-based task scheduler for ARM M-class devices, completely written in assembly language. Used qemu for testing.",
  },
  {
    title: "Wireshark packet analyzer",
    description: "Developed a web-based wireshark sniffer capture analyzing tool using MERN stack and GenAI tools.",
    link: "#"
  }
];

export const EDUCATION = [
  {
    period: "2018 - 2022",
    degree: "BTech (ECE) at NIT Patna",
    score: "GPA: 8.87/10.00"
  },
  {
    period: "2018",
    degree: "Class 12th CBSE",
    score: "95.6%"
  },
  {
    period: "2017",
    degree: "Class 10th CBSE",
    score: "98%"
  }
];

export const ACHIEVEMENTS = [
  "Recipient of Dainik Jagran Yuva Sampadak, award for young editor.",
  "Recipient UPCST Scholarship, state level talent search exam.",
  "Head of Sankalp, unit of NSS (Social Work unit), NIT Patna.",
  "Organizing Committee member Freshers Welcome 2019.",
  "Organized office-level global chess tournament."
];
