// Made-up data. Every person, school, employer and posting here is invented.

const STUDENT = {
  name: "Avery Lin",
  initials: "AL",
  major: "Electrical Engineering",
  // Job functions that count as related to this student's major.
  relatedFunctions: ["Engineering", "Software", "Manufacturing"],
};

// Every job below passes the student's filters on paper: the employer tagged
// it "Internship" and listed Electrical Engineering or "All majors".
const JOBS = [
  {
    id: 1, title: "Sales Development Representative", employer: "Larkspur Outreach", color: "#7a4b9d",
    location: "Southfield, MI", pay: "Commission", posted: "1 day ago", deadline: "Jan 22",
    majors: ["All majors"], jobFunction: "Sales",
    description: "Launch your career with a fast-growing outreach team. This is a full-time, permanent position starting in January. You will call prospective customers, book meetings and hit weekly targets. Pay is commission only, with no cap on what you can earn.",
  },
  {
    id: 2, title: "Embedded Systems Intern", employer: "Tamarack Controls", color: "#1f6f5c",
    location: "Grand Rapids, MI", pay: "$27/hr", posted: "2 days ago", deadline: "Jan 30",
    majors: ["Electrical Engineering", "Computer Engineering"], jobFunction: "Engineering",
    description: "Spend 12 weeks this summer writing C for the controllers in our pump line. You will work full-time hours, 40 a week, alongside a mentor on the firmware team. No prior internship is needed. A class or project with microcontrollers helps.",
  },
  {
    id: 3, title: "Entry-Level Insurance Advisor", employer: "Copperfield Mutual", color: "#b0532b",
    location: "Troy, MI", pay: "Commission", posted: "2 days ago", deadline: "Feb 5",
    majors: ["All majors"], jobFunction: "Sales",
    description: "Help families choose the right cover. This full-time career position begins after graduation. We pay for your licensing exam. Earnings are 100% commission after a short training period.",
  },
  {
    id: 4, title: "Social Media Intern", employer: "Juniper and Vale", color: "#c2417c",
    location: "Remote", pay: "$16/hr", posted: "3 days ago", deadline: "Jan 18",
    majors: ["All majors"], jobFunction: "Marketing",
    description: "Plan and write posts for a small homeware brand over a 10-week summer internship. You will draft captions, schedule posts and track what people respond to. Send two writing samples with your application.",
  },
  {
    id: 5, title: "Electrical Engineer I", employer: "Stonebridge Power", color: "#33518f",
    location: "Lansing, MI", pay: "$78K/yr", posted: "3 days ago", deadline: "Feb 12",
    majors: ["Electrical Engineering"], jobFunction: "Engineering",
    description: "Design protection schemes for substations across the state. This is a permanent position on our relay team. You need 2+ years of experience with protective relays and a passed FE exam.",
  },
  {
    id: 6, title: "Power Systems Intern", employer: "Blue Heron Energy", color: "#2274a5",
    location: "Detroit, MI", pay: "$29/hr", posted: "4 days ago", deadline: "Jan 25",
    majors: ["Electrical Engineering"], jobFunction: "Engineering",
    description: "Join our grid planning group for an 11-week summer internship. You will run load-flow studies, visit two substations and present your findings in August. Open to sophomores and juniors.",
  },
  {
    id: 7, title: "Retail Management Trainee", employer: "Marlowe Home Goods", color: "#8a6a1c",
    location: "Novi, MI", pay: "$48K/yr", posted: "4 days ago", deadline: "Feb 1",
    majors: ["All majors"], jobFunction: "Retail",
    description: "Learn to run a store from the ground up. This is a full-time, permanent role with evening and weekend shifts. Trainees move into an assistant manager job within a year.",
  },
  {
    id: 8, title: "Software Intern, Developer Tools", employer: "Quillback Labs", color: "#3d3d9e",
    location: "Remote", pay: "$34/hr", posted: "5 days ago", deadline: "Jan 20",
    majors: ["All majors"], jobFunction: "Software",
    description: "Build internal tools with a team of six during a 12-week summer internship. We hire from every major and care about projects more than coursework. You will ship something in your first two weeks.",
  },
  {
    id: 9, title: "Firmware Engineer", employer: "Pinegrove Robotics", color: "#4a6b2a",
    location: "Ann Arbor, MI", pay: "$95K/yr", posted: "5 days ago", deadline: "Feb 9",
    majors: ["Electrical Engineering", "Computer Science"], jobFunction: "Engineering",
    description: "Own motor-control firmware for our warehouse robots. We are looking for at least 3 years of experience shipping embedded C++. This is a full-time, permanent role based in our lab.",
  },
  {
    id: 10, title: "Event Marketing Intern", employer: "Fable Street Events", color: "#a63d40",
    location: "Detroit, MI", pay: "$15/hr", posted: "6 days ago", deadline: "Jan 28",
    majors: ["All majors"], jobFunction: "Marketing",
    description: "Help run summer street festivals from June to August. You will hand out samples, set up booths and collect sign-ups. Weekend work is required.",
  },
  {
    id: 11, title: "Hardware Test Intern", employer: "Kestrel Instruments", color: "#22666b",
    location: "Ann Arbor, MI", pay: "$26/hr", posted: "6 days ago", deadline: "Feb 3",
    majors: ["Electrical Engineering", "Physics"], jobFunction: "Engineering",
    description: "Test sensor boards on the bench and automate the boring parts in Python. This is a paid summer internship lasting 12 weeks. You should be comfortable with an oscilloscope from a lab class.",
  },
  {
    id: 12, title: "Customer Support Associate", employer: "Harborlight Software", color: "#5b5f97",
    location: "Remote", pay: "$20/hr", posted: "1 week ago", deadline: "Feb 15",
    majors: ["All majors"], jobFunction: "Customer Service",
    description: "Answer customer questions by chat and email. This is a full-time, permanent position with rotating shifts. You should have 1+ years of experience in a support role.",
  },
  {
    id: 13, title: "PCB Design Intern", employer: "Fernhill Devices", color: "#2f7d4f",
    location: "Lansing, MI", pay: "$25/hr", posted: "1 week ago", deadline: "Jan 31",
    majors: ["Electrical Engineering"], jobFunction: "Engineering",
    description: "Lay out two-layer boards for our lab equipment over a 10-week summer internship. You will take one board from schematic to assembly. Any PCB tool is fine as a starting point.",
  },
  {
    id: 14, title: "Human Resources Intern", employer: "Oakline Staffing", color: "#96553b",
    location: "Livonia, MI", pay: "$17/hr", posted: "1 week ago", deadline: "Feb 6",
    majors: ["All majors"], jobFunction: "Human Resources",
    description: "Support our recruiting team for a summer internship. You will schedule interviews, update candidate records and help plan orientation.",
  },
  {
    id: 15, title: "Production Test Intern", employer: "Ironwood Automation", color: "#6a4c2f",
    location: "Midland, MI", pay: "$24/hr", posted: "1 week ago", deadline: "Feb 10",
    majors: ["All majors"], jobFunction: "Manufacturing",
    description: "Help our line engineers find out why units fail final test. This 12-week summer internship is open to any major that likes solving problems with data. Steel-toe boots are provided.",
  },
  {
    id: 16, title: "Summer Camp Counselor", employer: "Lantern Lake Camp", color: "#3f7cac",
    location: "Traverse City, MI", pay: "$3,200/season", posted: "2 weeks ago", deadline: "Mar 1",
    majors: ["All majors"], jobFunction: "Education",
    description: "Lead a cabin of ten campers from June to August. Room and board are included. First aid training is provided before the season starts.",
  },
];

if (typeof module !== "undefined") module.exports = { STUDENT, JOBS };
