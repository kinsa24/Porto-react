import { createContext, useContext, useEffect, useState } from "react";

const translations = {
  en: {
    langLabel: "Select language",
    langName: "English",
    theme: {
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
    },
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      badge: "Software Engineer",
      titleLine1: "Hi, I'm M. Muhajirin",
      titleName: "Chinsa",
      description: "Developing modern, scalable, and responsive web solutions.",
      contactBtn: "Contact",
      cvTitle: "View CV",
      cvAria: "View CV",
      certTitle: "Certificates",
      certAria: "View certificates",
    },
    about: {
      heading: "About",
      accent: "Me",
      paragraphs: [
        "As a web developer, i have gained hands-on experience through freelance projects and internships. Throughout my time in college, i focused on overcoming early academic challenges, using that determination to not only improve my grades but also to sharpen my technical skills and evolve as a developer.",
        "Specializing in front-end development, I have a strong interest in crafting clean, responsive designs that prioritize user experience. I also take the time to explore back-end technologies, broadening my skills in preparation for eventually transitioning into a full-stack developer role.",
      ],
    },
    skills: {
      heading: "Tech Stack",
      middle: "and",
      end: "Skills",
      subtitle: "I'm proficient in several technologies",
    },
    work: {
      heading: "Work Experience",
      items: [
        {
          role: "Full Stack Web Developer",
          company:
            "Department of Informatics and Computer Engineering, Makassar State University.",
          period: "July – December 2026",
          description:
            "Designed and developed a web-based Laboratory Management Information System (SIM Lab) from scratch, featuring laboratory inventory management, equipment borrowing and returns, stock monitoring, and reporting. Implemented frontend interfaces, backend logic, and database integration using Laravel, Vue.js, and MySQL.",
        },
        {
          role: "Freelance Web Developer",
          company: "Self-Employed",
          period: "2024 - Present",
          description:
            "Developed web applications and features, including UI implementation, backend logic, and database management, tailored to client needs.",
        },
        {
          role: "Full Stack Web Developer",
          company: "PT. Prima Inti Teknolindo",
          period: "2025 - 2026",
          description:
            "Designed and implemented an employee attendance and personnel data management system using Laravel, ensuring a well-structured and scalable application.",
        },
        {
          role: "Junior Developer",
          company: "Dinas Komunikasi dan Informatika Makassar",
          period: "June - August 2025",
          description:
            "Designed a web-based information interface for the Mayor of Makassar activities using React, focusing on clean UI and component-based structure.",
        },
      ],
    },
    contact: {
      heading: "Contact",
      accent: "Me",
      subtitle:
        "Always open to cool projects and new opportunities. Got an idea or just want to say hi? Let's talk.",
      emailLabel: "Email",
      whatsappLabel: "WhatsApp",
      followLabel: "Follow Me",
    },
    footer: "© 2027 Chinsa. All rights reserved.",
  },

  id: {
    langLabel: "Pilih bahasa",
    langName: "Bahasa Indonesia",
    theme: {
      toLight: "Ganti ke mode terang",
      toDark: "Ganti ke mode gelap",
    },
    nav: {
      home: "Beranda",
      about: "Tentang",
      skills: "Keahlian",
      contact: "Kontak",
    },
    hero: {
      badge: "Software Engineer",
      titleLine1: "Halo, saya M. Muhajirin",
      titleName: "Chinsa",
      description:
        "Mengembangkan solusi web yang modern, skalabel, dan responsif.",
      contactBtn: "Kontak",
      cvTitle: "Lihat CV",
      cvAria: "Lihat CV",
      certTitle: "Sertifikat",
      certAria: "Lihat sertifikat",
    },
    about: {
      heading: "Tentang",
      accent: "Saya",
      paragraphs: [
        "Sebagai pengembang web, saya telah mendapatkan pengalaman langsung melalui proyek freelance dan magang. Selama masa kuliah, saya fokus mengatasi tantangan akademik di awal, menggunakan tekad tersebut untuk tidak hanya meningkatkan nilai saya tetapi juga mengasah keterampilan teknis dan berkembang sebagai pengembang.",
        "Berfokus pada pengembangan front-end, saya memiliki minat kuat dalam merancang desain yang bersih dan responsif yang mengutamakan pengalaman pengguna. Saya juga menyempatkan diri untuk mengeksplorasi teknologi back-end, memperluas keterampilan saya sebagai persiapan untuk beralih menjadi pengembang full-stack.",
      ],
    },
    skills: {
      heading: "Tech Stack",
      middle: "dan",
      end: "Keahlian",
      subtitle: "Saya menguasai beberapa teknologi",
    },
    work: {
      heading: "Pengalaman Kerja",
      items: [
        {
          role: "Full Stack Web Developer",
          company:
            "Departemen Teknik Informatika dan Komputer, Universitas Negeri Makassar.",
          period: "Juli – Desember 2026",
          description:
            "Merancang dan mengembangkan Sistem Informasi Manajemen Laboratorium (SIM Lab) berbasis web dari awal, mencakup manajemen inventaris laboratorium, peminjaman dan pengembalian peralatan, pemantauan stok, serta pelaporan. Mengimplementasikan antarmuka frontend, logika backend, dan integrasi basis data menggunakan Laravel, Vue.js, dan MySQL.",
        },
        {
          role: "Freelance Web Developer",
          company: "Pekerja Lepas",
          period: "2024 - Sekarang",
          description:
            "Mengembangkan aplikasi dan fitur web, termasuk implementasi UI, logika backend, dan manajemen basis data, yang disesuaikan dengan kebutuhan klien.",
        },
        {
          role: "Full Stack Web Developer",
          company: "PT. Prima Inti Teknolindo",
          period: "2025 - 2026",
          description:
            "Merancang dan mengimplementasikan sistem manajemen data kehadiran dan kepegawaian menggunakan Laravel, dengan struktur aplikasi yang rapi dan skalabel.",
        },
        {
          role: "Junior Developer",
          company: "Dinas Komunikasi dan Informatika Makassar",
          period: "Juni - Agustus 2025",
          description:
            "Merancang antarmuka informasi berbasis web untuk kegiatan Wali Kota Makassar menggunakan React, dengan fokus pada UI yang bersih dan struktur berbasis komponen.",
        },
      ],
    },
    contact: {
      heading: "Hubungi",
      accent: "Saya",
      subtitle:
        "Selalu terbuka untuk proyek keren dan peluang baru. Punya ide atau sekadar ingin menyapa? Mari bicara.",
      emailLabel: "Email",
      whatsappLabel: "WhatsApp",
      followLabel: "Ikuti Saya",
    },
    footer: "© 2027 Chinsa. All rights reserved.",
  },
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("lang");
    return saved === "id" || saved === "en" ? saved : "en";
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);
  }, [lang]);

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, t: translations[lang], languages: ["en", "id"] }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

export const languageNames = {
  en: "English",
  id: "Bahasa Indonesia",
};
