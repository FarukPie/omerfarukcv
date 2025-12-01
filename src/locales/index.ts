export const translations = {
    tr: {
        hero: {
            title: "ÖMER FARUK",
            subtitle: "Full Stack Geliştirici",
            description: "Son teknoloji mimari ile sürükleyici dijital deneyimler yaratıyorum.",
            cta: "Projeleri Gör"
        },
        nav: {
            projects: "Projeler",
            stack: "Teknoloji Yığını",
            experience: "Deneyim",
            about: "Hakkımda"
        },
        cards: {
            projects: { title: "Projeler", subtitle: "Seçilmiş Çalışmalar" },
            stack: { title: "Teknoloji Yığını", subtitle: ".NET / React / Next.js" },
            experience: { title: "Deneyim", subtitle: "Kıdemli Geliştirici" }
        },
        pages: {
            projects: { title: "SEÇİLMİŞ ÇALIŞMALAR", viewDetails: "Detayları Gör" },
            stack: {
                title: "TEKNOLOJİ YIĞINI",
                categories: { frontend: "Ön Yüz", backend: "Arka Yüz", database: "Veritabanı", devops: "DevOps & Araçlar", mobile: "Mobil Geliştirme" },
                proficiency: { expert: "Uzman", advanced: "İleri Düzey", intermediate: "Orta Düzey" }
            },
            experience: {
                title: "DENEYİM",
                stats: { years: "Yıl Deneyim", projects: "Teslim Edilen Proje", technologies: "Uzman Olunan Teknoloji" },
                cta: { question: "Birlikte çalışmak İster Misiniz?", button: "İletişime Geç" },
                achievements: "Başlıca Başarılar",
                technologies: "Kullanılan Teknolojiler"
            },
            about: {
                title: "HAKKIMDA",
                intro: { greeting: "Merhaba, Ben", name: "Ömer Faruk", description: "2002 Uşak doğumluyum. Akdeniz Üniversitesi Yönetim Bilişim Sistemleri bölümünden 2025 yılında 3.17/4.00 ortalama ile mezun oldum. Lisans eğitimim sırasında Bilişim Teknolojileri Öğretmenliği formasyonumu tamamladım ve TÜBİTAK 2209-A projesinde yürütücü olarak liderlik deneyimi kazandım. Yazılım geliştirme kariyerime .NET ekosistemi (C#, ASP.NET Core, MS SQL) ile güçlü bir temel atarak başladım. Kariyerim süresince yetkinliklerimi modern web ve mobil teknolojilere evirerek; Next.js 16 (App Router), React 19 ve TypeScript mimarileriyle yüksek performanslı frontend çözümleri, Flutter ve Firebase ile cross-platform mobil uygulamalar geliştirdim. Backend tarafında ise Python ve FastAPI kullanarak geliştirdiğim mikroservislerde Google Gemini tabanlı yapay zeka entegrasyonları ve ileri seviye Web Scraping otomasyonları kurguluyorum. PostgreSQL ve Prisma ORM ile veri tabanı yönetimini modern standartlarda sürdürüyorum. Analitik düşünme yapım ve sürekli öğrenme tutkumla, teknolojinin sınırlarını zorlayan projeler üretmeye devam ediyorum." },
                sections: { skills: "Yetenekler", education: "Eğitim", certificates: "Sertifikalar & Başarılar", projects: "Geliştirilen Projeler", interests: "İlgi Alanları", contact: "İletişim" },
                skills: {
                    frontend: "Frontend (Next.js 16, React 19, TS, Tailwind v4, Shadcn/ui)",
                    backend: "Backend (.NET Core, Python, FastAPI, Prisma ORM)",
                    database: "Veritabanı (PostgreSQL, MS SQL, Firebase)",
                    devops: "DevOps (Git, GitHub, CI/CD)",
                    architecture: "N-Katmanlı Mimari & Microservices",
                    leadership: "Proje Yönetimi (TÜBİTAK Yürütücü)",
                    mobile: "Mobil Geliştirme (Flutter, Dart)"
                },
                education: { degree: "Yönetim Bilişim Sistemleri", university: "Akdeniz Üniversitesi", period: "2021 - 2025", gpa: "Ortalama: 3.17/4.00" },
                certificates: [
                    { title: "Full Stack .Net Core Developer", issuer: "Murat Yücedağ Akademi", date: "2024-2025", desc: "250 Saatlik kapsamlı yazılım eğitimi." },
                    { title: "TÜBİTAK 2209-A Proje Yöneticisi", issuer: "TÜBİTAK", date: "2022", desc: "Twitter içerik analizi ve metin madenciliği projesi." },
                    { title: "Bilişim Teknolojileri Formasyonu", issuer: "Akdeniz Üniversitesi", date: "2025", desc: "Öğretmenlik stajı ve pedagojik formasyon." }
                ],
                projects: [
                    { title: "Medicalciniz E-Ticaret Platformu", tech: "TypeScript, Prisma ORM, Tailwind, React, PostgreSQL", desc: "Kullanıcı dostu arayüzü, güvenli ödeme altyapısı ve gelişmiş ürün yönetim paneli ile modern, ölçeklenebilir ve yüksek performanslı bir e-ticaret deneyimi sunan kapsamlı platform.", url: "https://github.com/FarukPie/MedikalcinizProject", image: "/images/projects/medicalciniz.png" },
                    { title: "BookStore.WebAPI", tech: ".NET Core, N-Layer, WebAPI", desc: "N-Katmanlı mimari ile geliştirilmiş kitap satış API'si.", url: "https://github.com/FarukPie/BookStore.WebAPI", image: "/images/projects/bookstore.png" },
                    { title: "YummyProject", tech: "ASP.NET MVC, EF Core (Code-First)", desc: "Restoran yönetim ve rezervasyon sistemi.", url: "https://github.com/FarukPie/YummyProject", image: "/images/projects/yummy.png" },
                    { title: "PythonBookProject", tech: "Python, FastAPI, CLI", desc: "Kütüphane yönetim sistemi ve terminal uygulaması.", url: "https://github.com/FarukPie/PythonBookProject", image: "/images/projects/pythonbook.png" },
                    { title: "Fitable", tech: "Flutter, Dart, Python, FastAPI, Firebase", desc: "Kullanıcıların spor ve beslenme takibi yapabileceği, yapay zeka destekli kapsamlı mobil uygulama.", url: "https://github.com/FarukPie/Fitable_Project", image: "/images/projects/fitable.png" },
                    { title: "Cental - Araç Kiralama", tech: "ASP.NET Core, C#, HTML, SCSS, JavaScript", desc: "Araç kiralama süreçlerini dijitalleştiren, kullanıcı dostu arayüze sahip modern ve güvenilir web platformu.", url: "https://github.com/FarukPie/CentalProject", image: "/images/projects/cental.png" }
                ],
                interests: { coding: "Açık Kaynak & API Geliştirme", design: "UI/UX & Photoshop", learning: "Sürekli Gelişim", gaming: "Video Oyunları", chess: "Satranç", gym: "Gym" },
                cta: { title: "Birlikte Çalışalım", description: "Bir projeniz mi var? Benimle iletişime geçin!", button: "İletişime Geç", download: "CV İndir" }
            },
            contact: {
                title: "İLETİŞİME GEÇİN",
                subtitle: "Bir sonraki projenizi birlikte hayata geçirelim.",
                form: { name: "Adınız", email: "E-posta Adresiniz", subject: "Konu", message: "Mesajınız", send: "Gönder", sending: "Gönderiliyor..." },
                info: { email: "E-posta", location: "Konum", social: "Sosyal Medya", phone: "Telefon", availability: "Çalışma Durumu", status: "Yeni Fırsatlara Açık" },
                success: "Mesajınız başarıyla gönderildi!",
                error: "Bir hata oluştu. Lütfen tekrar deneyin."
            }
        }
    },
    en: {
        hero: {
            title: "OMER FARUK",
            subtitle: "Full Stack Developer",
            description: "Creating immersive digital experiences with cutting-edge architecture.",
            cta: "View Projects"
        },
        nav: {
            projects: "Projects",
            stack: "Tech Stack",
            experience: "Experience",
            about: "About Me"
        },
        cards: {
            projects: { title: "Projects", subtitle: "Selected Works" },
            stack: { title: "Tech Stack", subtitle: ".NET / React / Next.js" },
            experience: { title: "Experience", subtitle: "Senior Developer" }
        },
        pages: {
            projects: { title: "SELECTED WORKS", viewDetails: "View Details" },
            stack: {
                title: "TECH STACK",
                categories: { frontend: "Frontend", backend: "Backend", database: "Database", devops: "DevOps & Tools", mobile: "Mobile Development" },
                proficiency: { expert: "Expert", advanced: "Advanced", intermediate: "Intermediate" }
            },
            experience: {
                title: "EXPERIENCE",
                stats: { years: "Years Experience", projects: "Projects Delivered", technologies: "Technologies Mastered" },
                cta: { question: "Interested in working together?", button: "Contact Me" },
                achievements: "Key Achievements",
                technologies: "Technologies Used"
            },
            about: {
                title: "ABOUT ME",
                intro: { greeting: "Hello, I am", name: "Omer Faruk", description: "Born in Uşak in 2002. Graduated from Akdeniz University Management Information Systems in 2025 with a 3.17/4.00 GPA. During my undergraduate education, I completed my Pedagogical Formation in Information Technologies and gained leadership experience as an executive in the TÜBİTAK 2209-A project. I started my software development career by laying a strong foundation with the .NET ecosystem (C#, ASP.NET Core, MS SQL). Throughout my career, I evolved my competencies towards modern web and mobile technologies; I developed high-performance frontend solutions with Next.js 16 (App Router), React 19 and TypeScript architectures, and cross-platform mobile applications with Flutter and Firebase. On the backend side, I build Google Gemini-based artificial intelligence integrations and advanced Web Scraping automations in microservices I developed using Python and FastAPI. I maintain database management at modern standards with PostgreSQL and Prisma ORM. With my analytical thinking structure and passion for continuous learning, I continue to produce projects that push the boundaries of technology." },
                sections: { skills: "Skills", education: "Education", certificates: "Certificates", projects: "Projects", interests: "Interests", contact: "Contact" },
                skills: {
                    frontend: "Frontend Development (Next.js 16, React 19, TS, Tailwind v4)",
                    backend: "Backend Development (.NET Core, Python, FastAPI, Prisma ORM)",
                    database: "Database Management (PostgreSQL, MS SQL, Firebase)",
                    devops: "DevOps & Deployment",
                    architecture: "System Architecture",
                    leadership: "Technical Leadership",
                    mobile: "Mobile Development"
                },
                education: { degree: "Management Information Systems", university: "Akdeniz University", period: "2021 - 2025", gpa: "GPA: 3.17/4.00" },
                certificates: [
                    { title: "Full Stack .Net Core Developer", issuer: "Murat Yücedağ Academy", date: "2024-2025", desc: "250 Hours comprehensive software training." },
                    { title: "TÜBİTAK 2209-A Project Manager", issuer: "TÜBİTAK", date: "2022", desc: "Twitter content analysis and text mining project." },
                    { title: "Information Technologies Formation", issuer: "Akdeniz University", date: "2025", desc: "Teaching internship and pedagogical formation." }
                ],
                projects: [
                    { title: "Medicalciniz E-Commerce Platform", tech: "TypeScript, Prisma ORM, Tailwind, React, PostgreSQL", desc: "A comprehensive platform offering a modern, scalable and high-performance e-commerce experience with user-friendly interface, secure payment infrastructure and advanced product management panel.", url: "https://github.com/FarukPie/MedikalcinizProject", image: "/images/projects/medicalciniz.png" },
                    { title: "BookStore.WebAPI", tech: ".NET Core, N-Layer, WebAPI", desc: "Book sales API developed with N-Layer architecture.", url: "https://github.com/FarukPie/BookStore.WebAPI", image: "/images/projects/bookstore.png" },
                    { title: "YummyProject", tech: "ASP.NET MVC, EF Core (Code-First)", desc: "Restaurant management and reservation system.", url: "https://github.com/FarukPie/YummyProject", image: "/images/projects/yummy.png" },
                    { title: "PythonBookProject", tech: "Python, FastAPI, CLI", desc: "Library management system and terminal application.", url: "https://github.com/FarukPie/PythonBookProject", image: "/images/projects/pythonbook.png" },
                    { title: "Fitable", tech: "Flutter, Dart, Python, FastAPI, Firebase", desc: "Comprehensive AI-supported mobile application where users can track sports and nutrition.", url: "https://github.com/FarukPie/Fitable_Project", image: "/images/projects/fitable.png" },
                    { title: "Cental - Car Rental", tech: "ASP.NET Core, C#, HTML, SCSS, JavaScript", desc: "Modern and reliable web platform with user-friendly interface that digitalizes car rental processes.", url: "https://github.com/FarukPie/CentalProject", image: "/images/projects/cental.png" }
                ],
                interests: { coding: "Open Source Contributions", design: "UI/UX Design", learning: "Learning New Technologies", gaming: "Video Games", chess: "Chess", gym: "Gym" },
                cta: { title: "Let's Work Together", description: "Have a project? Contact me!", button: "Contact Me", download: "Download CV" }
            },
            contact: {
                title: "GET IN TOUCH",
                subtitle: "Let's bring your next project to life together.",
                form: { name: "Your Name", email: "Your Email", subject: "Subject", message: "Your Message", send: "Send Message", sending: "Sending..." },
                info: { email: "Email", location: "Location", social: "Social Media", phone: "Phone", availability: "Availability", status: "Open to New Opportunities" },
                success: "Message sent successfully!",
                error: "Something went wrong. Please try again."
            }
        }
    },
    es: {
        hero: { title: "OMER FARUK", subtitle: "Desarrollador Full Stack", description: "Creando experiencias digitales inmersivas con arquitectura de vanguardia.", cta: "Ver Proyectos" },
        nav: { projects: "Proyectos", stack: "Stack Tecnológico", experience: "Experiencia", about: "Acerca de" },
        cards: { projects: { title: "Proyectos", subtitle: "Trabajos Seleccionados" }, stack: { title: "Stack Tecnológico", subtitle: ".NET / React / Next.js" }, experience: { title: "Experiencia", subtitle: "Desarrollador Senior" } },
        pages: {
            projects: { title: "TRABAJOS SELECCIONADOS", viewDetails: "Ver Detalles" },
            stack: { title: "STACK TECNOLÓGICO", categories: { frontend: "Frontend", backend: "Backend", database: "Base de Datos", devops: "DevOps y Herramientas", mobile: "Desarrollo Móvil" }, proficiency: { expert: "Experto", advanced: "Avanzado", intermediate: "Intermedio" } },
            experience: { title: "EXPERIENCIA", stats: { years: "Años de Experiencia", projects: "Proyectos Entregados", technologies: "Tecnologías Dominadas" }, cta: { question: "¿Interesado en trabajar juntos?", button: "Contactar" }, achievements: "Logros Clave", technologies: "Tecnologías Utilizadas" },
            about: {
                title: "ACERCA DE MÍ",
                intro: { greeting: "Hola, Soy", name: "Omer Faruk", description: "Nací en Uşak en 2002. Me gradué de la Universidad de Akdeniz, Departamento de Sistemas de Información de Gestión en 2025 con un promedio de 3.17/4.00. Durante mi educación universitaria, completé mi formación en Enseñanza de Tecnologías de la Información y obtuve experiencia de liderazgo como ejecutivo en el proyecto TÜBİTAK 2209-A. Comencé mi carrera de desarrollo de software sentando una base sólida con el ecosistema .NET (C#, ASP.NET Core, MS SQL). A lo largo de mi carrera, evolucioné mis competencias hacia tecnologías web y móviles modernas; desarrollé soluciones frontend de alto rendimiento con arquitecturas Next.js 16 (App Router), React 19 y TypeScript, y aplicaciones móviles multiplataforma con Flutter y Firebase. En el lado del backend, construyo integraciones de inteligencia artificial basadas en Google Gemini y automatizaciones avanzadas de Web Scraping en microservicios que desarrollé utilizando Python y FastAPI. Mantengo la gestión de bases de datos en estándares modernos con PostgreSQL y Prisma ORM. Con mi estructura de pensamiento analítico y pasión por el aprendizaje continuo, sigo produciendo proyectos que superan los límites de la tecnología." },
                sections: { skills: "Habilidades", education: "Educación", certificates: "Certificados", projects: "Proyectos", interests: "Intereses", contact: "Contacto" },
                skills: { frontend: "Desarrollo Frontend (Next.js 16, React 19, TS, Tailwind v4)", backend: "Desarrollo Backend (.NET Core, Python, FastAPI, Prisma ORM)", database: "Gestión de Bases de Datos (PostgreSQL, MS SQL, Firebase)", devops: "DevOps y Despliegue", architecture: "Arquitectura de Sistemas", leadership: "Liderazgo Técnico", mobile: "Desarrollo Móvil" },
                education: { degree: "Ingeniería Informática", university: "Universidad Técnica de Estambul", period: "2014 - 2018", gpa: "Promedio: 3.6/4.0" },
                certificates: [],
                projects: [
                    { title: "Plataforma de Comercio Electrónico Medicalciniz", tech: "TypeScript, Prisma ORM, Tailwind, React, PostgreSQL", desc: "Una plataforma integral que ofrece una experiencia de comercio electrónico moderna, escalable y de alto rendimiento con una interfaz fácil de usar, infraestructura de pago segura y panel de gestión de productos avanzado.", url: "https://github.com/FarukPie/MedikalcinizProject", image: "/images/projects/medicalciniz.png" },
                    { title: "BookStore.WebAPI", tech: ".NET Core, N-Layer, WebAPI", desc: "Book sales API developed with N-Layer architecture.", url: "https://github.com/FarukPie/BookStore.WebAPI", image: "/images/projects/bookstore.png" },
                    { title: "YummyProject", tech: "ASP.NET MVC, EF Core (Code-First)", desc: "Restaurant management and reservation system.", url: "https://github.com/FarukPie/YummyProject", image: "/images/projects/yummy.png" },
                    { title: "PythonBookProject", tech: "Python, FastAPI, CLI", desc: "Library management system and terminal application.", url: "https://github.com/FarukPie/PythonBookProject", image: "/images/projects/pythonbook.png" },
                    { title: "Fitable", tech: "Flutter, Dart, Python, FastAPI, Firebase", desc: "Aplicación móvil integral compatible con IA donde los usuarios pueden realizar un seguimiento de los deportes y la nutrición.", url: "https://github.com/FarukPie/Fitable_Project", image: "/images/projects/fitable.png" },
                    { title: "Cental - Alquiler de Coches", tech: "ASP.NET Core, C#, HTML, SCSS, JavaScript", desc: "Plataforma web moderna y confiable con una interfaz fácil de usar que digitaliza los procesos de alquiler de automóviles.", url: "https://github.com/FarukPie/CentalProject", image: "/images/projects/cental.png" }
                ],
                interests: { coding: "Contribuciones Open Source", design: "Diseño UI/UX", learning: "Aprender Nuevas Tecnologías", gaming: "Videojuegos", chess: "Ajedrez", gym: "Gimnasio" },
                cta: { title: "Trabajemos Juntos", description: "¿Tienes un proyecto? ¡Contáctame!", button: "Contactar", download: "Descargar CV" }
            },
            contact: {
                title: "PONTE EN CONTACTO",
                subtitle: "Demos vida a tu próximo proyecto juntos.",
                form: { name: "Tu Nombre", email: "Tu Email", subject: "Asunto", message: "Tu Mensaje", send: "Enviar Mensaje", sending: "Enviando..." },
                info: { email: "Email", location: "Ubicación", social: "Redes Sociales", phone: "Teléfono", availability: "Disponibilidad", status: "Abierto a Nuevas Oportunidades" },
                success: "¡Mensaje enviado con éxito!",
                error: "Algo salió mal. Por favor intenta de nuevo."
            }
        }
    },
    de: {
        hero: { title: "OMER FARUK", subtitle: "Full Stack Entwickler", description: "Erstellen Sie immersive digitale Erlebnisse mit modernster Architektur.", cta: "Projekte Ansehen" },
        nav: { projects: "Projekte", stack: "Tech Stack", experience: "Erfahrung", about: "Über mich" },
        cards: { projects: { title: "Projekte", subtitle: "Ausgewählte Arbeiten" }, stack: { title: "Tech Stack", subtitle: ".NET / React / Next.js" }, experience: { title: "Erfahrung", subtitle: "Senior Entwickler" } },
        pages: {
            projects: { title: "AUSGEWÄHLTE ARBEITEN", viewDetails: "Details Ansehen" },
            stack: { title: "TECH STACK", categories: { frontend: "Frontend", backend: "Backend", database: "Datenbank", devops: "DevOps & Tools", mobile: "Mobile Entwicklung" }, proficiency: { expert: "Experte", advanced: "Fortgeschritten", intermediate: "Mittel" } },
            experience: { title: "ERFAHRUNG", stats: { years: "Jahre Erfahrung", projects: "Projekte Abgeschlossen", technologies: "Technologien Beherrscht" }, cta: { question: "Interessiert an Zusammenarbeit?", button: "Kontakt Aufnehmen" }, achievements: "Wichtige Erfolge", technologies: "Verwendete Technologien" },
            about: {
                title: "ÜBER MICH",
                intro: { greeting: "Hallo, Ich bin", name: "Omer Faruk", description: "Ich wurde 2002 in Uşak geboren. Ich habe 2025 mein Studium an der Akdeniz Universität, Abteilung für Wirtschaftsinformatik, mit einem Notendurchschnitt von 3,17/4,00 abgeschlossen. Während meines Bachelor-Studiums habe ich meine Ausbildung zum Lehrer für Informationstechnologien abgeschlossen und Führungserfahrung als leitender Angestellter im Projekt TÜBİTAK 2209-A. Ich begann meine Karriere in der Softwareentwicklung, indem ich mit dem .NET-Ökosystem (C#, ASP.NET Core, MS SQL) ein starkes Fundament legte. Im Laufe meiner Karriere habe ich meine Kompetenzen zu modernen Web- und Mobiltechnologien weiterentwickelt; ich habe leistungsstarke Frontend-Lösungen mit Next.js 16 (App Router), React 19 und TypeScript-Architekturen sowie plattformübergreifende mobile Anwendungen mit Flutter und Firebase entwickelt. Auf der Backend-Seite erstelle ich Google Gemini-basierte Integrationen künstlicher Intelligenz und fortgeschrittene Web Scraping-Automatisierungen in Microservices, die ich mit Python und FastAPI entwickelt habe. Ich verwalte Datenbanken nach modernen Standards mit PostgreSQL und Prisma ORM. Mit meiner analytischen Denkstruktur und meiner Leidenschaft für kontinuierliches Lernen produziere ich weiterhin Projekte, die die Grenzen der Technologie verschieben." },
                sections: { skills: "Fähigkeiten", education: "Bildung", certificates: "Zertifikate", projects: "Projekte", interests: "Interessen", contact: "Kontakt" },
                skills: { frontend: "Frontend-Entwicklung (Next.js 16, React 19, TS, Tailwind v4)", backend: "Backend-Entwicklung (.NET Core, Python, FastAPI, Prisma ORM)", database: "Datenbankverwaltung (PostgreSQL, MS SQL, Firebase)", devops: "DevOps & Bereitstellung", architecture: "Systemarchitektur", leadership: "Technische Führung", mobile: "Mobile Entwicklung" },
                education: { degree: "Informatik", university: "Technische Universität Istanbul", period: "2014 - 2018", gpa: "Durchschnitt: 3.6/4.0" },
                certificates: [],
                projects: [
                    { title: "Medicalciniz E-Commerce-Plattform", tech: "TypeScript, Prisma ORM, Tailwind, React, PostgreSQL", desc: "Eine umfassende Plattform, die ein modernes, skalierbares und leistungsstarkes E-Commerce-Erlebnis mit benutzerfreundlicher Oberfläche, sicherer Zahlungsinfrastruktur und erweitertem Produktmanagement-Panel bietet.", url: "https://github.com/FarukPie/MedikalcinizProject", image: "/images/projects/medicalciniz.png" },
                    { title: "BookStore.WebAPI", tech: ".NET Core, N-Layer, WebAPI", desc: "Book sales API developed with N-Layer architecture.", url: "https://github.com/FarukPie/BookStore.WebAPI", image: "/images/projects/bookstore.png" },
                    { title: "YummyProject", tech: "ASP.NET MVC, EF Core (Code-First)", desc: "Restaurant management and reservation system.", url: "https://github.com/FarukPie/YummyProject", image: "/images/projects/yummy.png" },
                    { title: "PythonBookProject", tech: "Python, FastAPI, CLI", desc: "Library management system and terminal application.", url: "https://github.com/FarukPie/PythonBookProject", image: "/images/projects/pythonbook.png" },
                    { title: "Fitable", tech: "Flutter, Dart, Python, FastAPI, Firebase", desc: "Umfassende KI-gestützte mobile Anwendung, mit der Benutzer Sport und Ernährung verfolgen können.", url: "https://github.com/FarukPie/Fitable_Project", image: "/images/projects/fitable.png" },
                    { title: "Cental - Autovermietung", tech: "ASP.NET Core, C#, HTML, SCSS, JavaScript", desc: "Moderne und zuverlässige Webplattform mit benutzerfreundlicher Oberfläche, die Autovermietungsprozesse digitalisiert.", url: "https://github.com/FarukPie/CentalProject", image: "/images/projects/cental.png" }
                ],
                interests: { coding: "Open-Source-Beiträge", design: "UI/UX-Design", learning: "Neue Technologien Lernen", gaming: "Videospiele", chess: "Schach", gym: "Fitnessstudio" },
                cta: { title: "Lassen Sie uns zusammenarbeiten", description: "Haben Sie ein Projekt? Kontaktieren Sie mich!", button: "Kontakt Aufnehmen", download: "Lebenslauf Herunterladen" }
            },
            contact: {
                title: "KONTAKT AUFNEHMEN",
                subtitle: "Lassen Sie uns Ihr nächstes Projekt gemeinsam verwirklichen.",
                form: { name: "Ihr Name", email: "Ihre E-Mail", subject: "Betreff", message: "Ihre Nachricht", send: "Nachricht Senden", sending: "Senden..." },
                info: { email: "E-Mail", location: "Standort", social: "Soziale Medien", phone: "Telefon", availability: "Verfügbarkeit", status: "Offen für neue Möglichkeiten" },
                success: "Nachricht erfolgreich gesendet!",
                error: "Etwas ist schief gelaufen. Bitte versuchen Sie es erneut."
            }
        }
    }
};
