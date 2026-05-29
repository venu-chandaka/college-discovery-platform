const colleges = [
  {
    id: 1,
    name: "IIT Hyderabad",
    location: "Hyderabad",
    fees: "240000",
    rating: 4.8,
    placements: "92%",
    overview:
      "IIT Hyderabad is known for innovation, research, and excellent placements.",
    courses: ["CSE", "ECE", "Mechanical", "AI & DS"],
  },

  {
    id: 2,
    name: "NIT Warangal",
    location: "Warangal",
    fees: "180000",
    rating: 4.7,
    placements: "89%",
    overview:
      "NIT Warangal is one of the top NITs in India with strong academics.",
    courses: ["CSE", "Civil", "EEE", "Mechanical"],
  },

  {
    id: 3,
    name: "VIT Vellore",
    location: "Vellore",
    fees: "220000",
    rating: 4.5,
    placements: "91%",
    overview:
      "VIT is famous for placements and international exposure.",
    courses: ["CSE", "AI & ML", "Cyber Security", "ECE"],
  },

  {
    id: 4,
    name: "SRM University",
    location: "Chennai",
    fees: "250000",
    rating: 4.4,
    placements: "88%",
    overview:
      "SRM provides industry-oriented education and startup support.",
    courses: ["CSE", "Biotech", "ECE", "Mechanical"],
  },

  {
    id: 5,
    name: "KL University",
    location: "Vijayawada",
    fees: "200000",
    rating: 4.3,
    placements: "85%",
    overview:
      "KL University offers modern curriculum and good placements.",
    courses: ["CSE", "AI", "Data Science", "ECE"],
  },

  {
    id: 6,
    name: "Andhra University",
    location: "Visakhapatnam",
    fees: "120000",
    rating: 4.2,
    placements: "78%",
    overview:
      "One of Andhra Pradesh’s oldest and most respected universities.",
    courses: ["CSE", "EEE", "Civil", "Mechanical"],
  },

  {
    id: 7,
    name: "Avanthi's St. Theresa Institute of Engineering and Technology",
    location: "Garividi",
    fees: "65000",
    rating: 4.0,
    placements: "72%",
    overview:
      "Focused on technical education, innovation, and practical learning.",
    courses: ["CSE", "ECE", "EEE", "Mechanical", "AI & DS"],
  },

  {
    id: 8,
    name: "GITAM University",
    location: "Visakhapatnam",
    fees: "210000",
    rating: 4.4,
    placements: "84%",
    overview:
      "GITAM has strong academics and excellent campus infrastructure.",
    courses: ["CSE", "AI & ML", "ECE", "Biotech"],
  },

  {
    id: 9,
    name: "JNTU Hyderabad",
    location: "Hyderabad",
    fees: "90000",
    rating: 4.1,
    placements: "76%",
    overview:
      "JNTU Hyderabad is known for quality engineering education.",
    courses: ["CSE", "EEE", "Civil", "Mechanical"],
  },

  {
    id: 10,
    name: "Raghu Engineering College",
    location: "Visakhapatnam",
    fees: "95000",
    rating: 4.0,
    placements: "74%",
    overview:
      "Raghu Engineering College provides strong technical education.",
    courses: ["CSE", "ECE", "AI & DS", "Mechanical"],
  },

  {
    id: 11,
    name: "Amrita Vishwa Vidyapeetham",
    location: "Coimbatore",
    fees: "230000",
    rating: 4.6,
    placements: "90%",
    overview:
      "Amrita is known for research and academic excellence.",
    courses: ["CSE", "ECE", "Robotics", "AI"],
  },

  {
    id: 12,
    name: "Koneru Lakshmaiah Education Foundation",
    location: "Guntur",
    fees: "190000",
    rating: 4.3,
    placements: "83%",
    overview:
      "KLEF provides quality education with industry-focused learning.",
    courses: ["CSE", "AI", "ECE", "Civil"],
  },

  {
    id: 13,
    name: "CVR College of Engineering",
    location: "Hyderabad",
    fees: "130000",
    rating: 4.2,
    placements: "80%",
    overview:
      "CVR College is known for placements and coding culture.",
    courses: ["CSE", "IT", "ECE", "Mechanical"],
  },

  {
    id: 14,
    name: "MVGR College of Engineering",
    location: "Vizianagaram",
    fees: "110000",
    rating: 4.1,
    placements: "77%",
    overview:
      "MVGR encourages innovation and technical excellence.",
    courses: ["CSE", "EEE", "ECE", "Civil"],
  },

  {
    id: 15,
    name: "Gayatri Vidya Parishad College of Engineering",
    location: "Visakhapatnam",
    fees: "100000",
    rating: 4.3,
    placements: "81%",
    overview:
      "GVP is one of the top engineering colleges in Andhra Pradesh.",
    courses: ["CSE", "IT", "ECE", "Mechanical"],
  },

  {
    id: 16,
    name: "IIIT Hyderabad",
    location: "Hyderabad",
    fees: "300000",
    rating: 4.9,
    placements: "96%",
    overview:
      "IIIT Hyderabad is famous for research and top tech placements.",
    courses: ["CSE", "AI", "Data Science", "ECE"],
  },

  {
    id: 17,
    name: "BITS Pilani",
    location: "Pilani",
    fees: "450000",
    rating: 4.9,
    placements: "95%",
    overview:
      "BITS Pilani is among India's most prestigious private institutes.",
    courses: ["CSE", "ECE", "Mechanical", "Chemical"],
  },

  {
    id: 18,
    name: "Kakatiya Institute of Technology",
    location: "Warangal",
    fees: "85000",
    rating: 3.9,
    placements: "70%",
    overview:
      "A growing engineering college with good technical education.",
    courses: ["CSE", "ECE", "EEE", "Civil"],
  },

  {
    id: 19,
    name: "Anil Neerukonda Institute of Technology and Sciences",
    location: "Visakhapatnam",
    fees: "105000",
    rating: 4.2,
    placements: "79%",
    overview:
      "ANITS is known for disciplined academics and placements.",
    courses: ["CSE", "IT", "ECE", "Mechanical"],
  },

  {
    id: 20,
    name: "Aditya Engineering College",
    location: "Surampalem",
    fees: "98000",
    rating: 4.1,
    placements: "75%",
    overview:
      "Aditya Engineering College focuses on practical learning and placements.",
    courses: ["CSE", "AI & ML", "ECE", "EEE"],
  },
];

export default colleges;