import { Trophy, Code2, Medal, Zap, type LucideIcon } from "lucide-react";

export interface Activity {
  id: number;
  title: string;
  year: string;
  type: "Competition" | "Training" | "Award";
  description: string;
  images?: string[];
  result?: string;
  organizer: string;
  tags: string[];
  gradient: string;
  icon: LucideIcon;
}

export const activities: Activity[] = [
  {
    id: 1,
    title: "PSU Open API Contest 2024",
    year: "Jan 2024",
    type: "Competition",
    description: "ได้รับคัดเลือกเป็น Finalist ในการแข่งขัน PSU Open API Contest 2024 โดยเข้าร่วมในนามทีม NextAPI พัฒนา Full-Stack Web Application ที่ดึงและแสดงผลข้อมูลแบบ Real-time ผ่าน PSU Open API พร้อมนำเสนอต่อคณะกรรมการในด้าน Technical Implementation, Usability และ Real-world Impact",
    images: [
      "/image/activities/open-api/1773111064931.jpg",
      "/image/activities/open-api/1773111064933.jpg",
      "/image/activities/open-api/1773111065151.jpg",
    ],
    result: "Finalist",
    organizer: "Prince of Songkla University (PSU)",
    tags: ["Full-Stack", "API Development", "Web Development", "Innovation"],
    gradient: "from-violet-500 to-purple-600",
    icon: Code2,
  },
  {
    id: 2,
    title: "ICPC Thailand National Programming Contest 2024",
    year: "2024",
    type: "Competition",
    description: "เป็นตัวแทนมหาวิทยาลัยสงขลานครินทร์ในการแข่งขัน ICPC Thailand National Round 2024 ณ จุฬาลงกรณ์มหาวิทยาลัย ร่วมทีม 3 คนเพื่อแก้ปัญหา Algorithms และ Data Structures ภายใต้เงื่อนไขเวลาจำกัดในระดับประเทศ",
    images: [
      "/image/activities/icpc/1773110981017.jpg",
      "/image/activities/icpc/1773110981400.jpg",
      "/image/activities/icpc/1773110981441.jpg",
    ],
    result: "National Round Qualifier",
    organizer: "ICPC Thailand",
    tags: ["Competitive Programming", "Algorithms", "Data Structures"],
    gradient: "from-blue-500 to-indigo-600",
    icon: Trophy,
  },
  {
    id: 3,
    title: "CTF Boot Camp 2025",
    year: "Jul 2025",
    type: "Training",
    description: "ได้รับรางวัลรองชนะเลิศอันดับ 2 ในการแข่งขัน Mini CTF ในนามทีม \"สายลับช่องโหว่\" เน้นทักษะด้าน Vulnerability Exploitation และ Cybersecurity Problem-solving จัดโดย NCSA ณ โรงแรม The Crystal Hat Yai วันที่ 5–6 กรกฎาคม 2025",
    images: [
      "/image/activities/mini-ctf/1773110847829.jpg",
      "/image/activities/mini-ctf/1773110847899.jpg",
      "/image/activities/mini-ctf/1773110848822.jpg",
    ],
    result: "2nd Runner-up",
    organizer: "National Cyber Security Agency (NCSA)",
    tags: ["CTF", "Cybersecurity", "Vulnerability Exploitation", "Forensics"],
    gradient: "from-orange-500 to-red-600",
    icon: Zap,
  },
  {
    id: 4,
    title: "JUMP THAILAND Hackathon 2026",
    year: "Jul–Aug 2026",
    type: "Competition",
    description: "ทีม JokeMoo คว้ารางวัลชนะเลิศในรอบบูตแคมป์ภาคใต้ที่ ม.อ. หาดใหญ่ และผ่านเข้ารอบรองชนะเลิศ 30 ทีมสุดท้าย",
    images: [
      "/image/activities/jump-thailand/first-prize.webp",
      "/image/activities/jump-thailand/pitch.webp",
      "/image/activities/jump-thailand/workshop.webp",
      "/image/activities/jump-thailand/bootcamp.webp",
    ],
    result: "1st Prize · Southern Regional Bootcamp",
    organizer: "AIS Academy",
    tags: ["Hackathon", "Pitching", "Top 30 Semifinalist"],
    gradient: "from-lime-500 to-emerald-600",
    icon: Trophy,
  },
  {
    id: 5,
    title: "EIT Academic Excellence Medal 2026",
    year: "Nov 2026",
    type: "Award",
    description: "ได้รับเหรียญรางวัลเรียนดีจาก วสท. ด้วยผลการเรียนอันดับ 1 ของคณะวิศวกรรมศาสตร์ มหาวิทยาลัยสงขลานครินทร์",
    images: [
      "/image/activities/eit-medal/ceremony.webp",
      "/image/activities/eit-medal/medals.webp",
      "/image/activities/eit-medal/recipients.webp",
    ],
    result: "Ranked 1st · PSU Faculty of Engineering",
    organizer: "Engineering Institute of Thailand",
    tags: ["Academic Excellence", "Computer Engineering"],
    gradient: "from-amber-500 to-yellow-600",
    icon: Medal,
  },
];
