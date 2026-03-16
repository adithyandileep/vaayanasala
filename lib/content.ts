import { Newspaper, Baby, GraduationCap, BookOpen } from "lucide-react";

export type Lang = "en" | "ml";

export const content = {
  en: {
    header: {
      ticker: "Welcome to Annanad Grameena Vayanasala — Fostering a literate and enlightened community since 1950. Join our Membership Drive today!"
    },
    nav: { home: "Home", about: "History", services: "Services", committee: "Committee", news: "News", gallery: "Gallery", contact: "Contact" },
    hero: { title: "Annanad Grameena Vayanasala", subtitle: "Empowering our community through knowledge and heritage since 1950.", cta: "Explore Library" },
    about: { title: "Our History", text: "Annanad Grameena Vayanasala has been the beacon of knowledge for the Annanad region. Established to promote literacy and cultural exchange, our library has grown from a small reading room into a vibrant community hub shaping generations." },
    story: {
      title: "The Path of Knowledge",
      subtitle: "Tracing the journey of Annanad Grameena Vayanasala from its humble roots to a modern community hub.",
      milestones: [
        { year: "1950", title: "The Roots", desc: "Our library sprouted from a humble gathering under a banyan tree, where visionaries started reading newspapers to the villagers." },
        { year: "1975", title: "The Growth", desc: "The community came together, donating books and physical labor to build the first dedicated reading room with over 1,000 books." },
        { year: "2010", title: "The Modern Era", desc: "Transitioning into a digital hub, providing students with quiet study spaces, computers, and internet access." },
        { year: "Future", title: "The Digital Archive", desc: "Our ongoing vision to fully digitize rare manuscripts and build a comprehensive rural digital archive for generations to come." }
      ]
    },
    committee: { 
      title: "Our Committee", 
      members: [
        { name: "K. R. Viswanathan", role: "President" }, 
        { name: "M. N. Sugathan", role: "Secretary" }, 
        { name: "P. V. George", role: "Treasurer" },
        { name: "N. A. Davis", role: "Vice President" }
      ],
      subMembers: [
        { name: "S. K. Raman", role: "Executive Member" },
        { name: "T. J. Joseph", role: "Executive Member" },
        { name: "Babu Varghese", role: "Executive Member" },
        { name: "V. M. Thomas", role: "Executive Member" }
      ]
    },
    services: { 
      title: "Library Services", 
      items: [
        { icon: Newspaper, title: "Reading Room", desc: "Open daily with a diverse collection of Malayalam and English dailies, magazines, and journals." },
        { icon: Baby, title: "Children's Wing", desc: "A colorful, interactive space dedicated to young minds with educational books and activities." },
        { icon: GraduationCap, title: "Study Hall", desc: "A quiet, focused environment for students preparing for higher education and competitive exams." },
        { icon: BookOpen, title: "Lending Library", desc: "A vast collection of over 15,000 books spanning literature, science, history, and more." }
      ]
    },
    news: { 
      title: "News & Events", 
      items: [
        { date: "Oct 15", title: "Monthly Literary Meeting", desc: "A discussion on contemporary Malayalam literature and its social impact. All are welcome." }, 
        { date: "Nov 01", title: "Kerala Piravi Celebration", desc: "Cultural programs and special book exhibition commemorating the birth of Kerala." },
        { date: "Dec 10", title: "Children's Storytelling Workshop", desc: "A special weekend session for kids to develop their reading and public speaking skills." },
        { date: "Jan 26", title: "Republic Day Flag Hoisting", desc: "Join us for the flag hoisting ceremony followed by a community gathering." }
      ],
      viewAll: "View All News & Events",
    },
    gallery: { title: "Community Gallery", viewAll: "View Full Gallery" },
    contact: { 
      title: "Get in Touch", 
      address: "Annanad P.O, Chalakudy, Thrissur, Kerala - 680309", 
      phone: "+91 98765 43210", 
      email: "info@annanadvayanasala.com", 
      timings: "Library Hours: 8:00 AM - 12:00 PM | 4:00 PM - 8:00 PM (Closed on Mondays)",
      form: {
        name: "Full Name",
        phone: "Phone Number",
        subject: "Subject",
        message: "Your Message",
        submit: "Send Message",
        success: "Thank you! Your message has been sent successfully."
      },
      membership: {
        title: "Membership Drive",
        text: "Join our legacy. To become a member of Annanad Grameena Vayanasala, please contact our Secretary at +91 98765 43210 or visit us during office hours."
      }
    },
    footer: "Annanad Grameena Vayanasala. Fostering a literate and enlightened community."
  },
  ml: {
    header: {
      ticker: "അന്നനാട് ഗ്രാമീണ വായനശാലയിലേക്ക് സ്വാഗതം — 1950 മുതൽ പ്രബുദ്ധമായ ഒരു സമൂഹത്തെ വാർത്തെടുക്കുന്നു. ഇന്ന് തന്നെ അംഗമാകൂ!"
    },
    nav: { home: "ആമുഖം", about: "ചരിത്രം", services: "സേവനങ്ങൾ", committee: "ഭരണസമിതി", news: "വാർത്തകൾ", gallery: "ചിത്രശാല", contact: "ബന്ധപ്പെടുക" },
    hero: { title: "അന്നനാട് ഗ്രാമീണ വായനശാല", subtitle: "അറിവിലൂടെയും പൈതൃകത്തിലൂടെയും 1950 മുതൽ നമ്മുടെ സമൂഹത്തെ ശാക്തീകരിക്കുന്നു.", cta: "കൂടുതൽ അറിയുക" },
    about: { title: "ഞങ്ങളുടെ ചരിത്രം", text: "അന്നനാട് ഗ്രാമീണ വായനശാല അന്നനാട് പ്രദേശത്തെ അറിവിന്റെ വെളിച്ചമാണ്. സാക്ഷരതയും സാംസ്കാരിക വിനിമയവും പ്രോത്സാഹിപ്പിക്കുന്നതിനായി ആരംഭിച്ച ഞങ്ങളുടെ വായനശാല ഒരു ചെറിയ വായനാമുറിയിൽ നിന്ന് അനേകം തലമുറകളെ വാർത്തെടുത്ത മികച്ച സാംസ്കാരിക കേന്ദ്രമായി വളർന്നു." },
    story: {
      title: "അറിവിന്റെ പാത",
      subtitle: "ഒരു ചെറിയ വായനാമുറിയിൽ നിന്ന് ആധുനിക സാംസ്കാരിക കേന്ദ്രത്തിലേക്കുള്ള അന്നനാട് ഗ്രാമീണ വായനശാലയുടെ പ്രയാണം.",
      milestones: [
        { year: "1950", title: "തുടക്കം", desc: "ഒരു ആൽമരച്ചുവട്ടിലെ കൂട്ടായ്മയിൽ നിന്ന് പത്രവായനയിലൂടെ തുടങ്ങിയ ഞങ്ങളുടെ വായനശാലയുടെ എളിയ തുടക്കം." },
        { year: "1975", title: "വളർച്ച", desc: "ആളുകൾ പുസ്തകങ്ങളും സന്നദ്ധസേവനവും നൽകി ആയിരത്തിലധികം പുസ്തകങ്ങളുള്ള വായനശാലാ കെട്ടിടം നിർമ്മിച്ചു." },
        { year: "2010", title: "ആധുനിക യുഗം", desc: "വിദ്യാർത്ഥികൾക്ക് പഠിക്കുന്നതിനുള്ള ഇടവും കമ്പ്യൂട്ടറുകളും ഇന്റർനെറ്റുമുള്ള ആധുനിക സാംസ്കാരിക കേന്ദ്രമായി മാറി." },
        { year: "ഭാവി", title: "ഡിജിറ്റൽ ആർക്കൈവ്", desc: "നാട്ടിലെ അപൂർവ്വ താളിയോലകളും പുസ്തകങ്ങളും ഡിജിറ്റലാക്കി വരും തലമുറകൾക്കായി സൂക്ഷിക്കാനുള്ള ഡിജിറ്റൽ ആർക്കൈവ് വരും." }
      ]
    },
    committee: {  
      title: "ഭരണസമിതി", 
      members: [
        { name: "കെ. ആർ. വിശ്വനാഥൻ", role: "പ്രസിഡന്റ്" }, 
        { name: "എം. എൻ. സുഗതൻ", role: "സെക്രട്ടറി" }, 
        { name: "പി. വി. ജോർജ്", role: "ട്രഷറർ" },
        { name: "എൻ. എ. ഡേവിസ്", role: "വൈസ് പ്രസിഡന്റ്" }
      ],
      subMembers: [
        { name: "എസ്. കെ. രാമൻ", role: "നിർവാഹക സമിതി അംഗം" },
        { name: "ടി. ജെ. ജോസഫ്", role: "നിർവാഹക സമിതി അംഗം" },
        { name: "ബാബു വർഗീസ്", role: "നിർവാഹക സമിതി അംഗം" },
        { name: "വി. എം. തോമസ്", role: "നിർവാഹക സമിതി അംഗം" }
      ]
    },
    services: { 
      title: "സേവനങ്ങൾ", 
      items: [
        { icon: Newspaper, title: "വായനാമുറി", desc: "മലയാളം - ഇംഗ്ലീഷ് ദിനപത്രങ്ങൾ, മാസികകൾ, വാരികകൾ എന്നിവയെല്ലാം ലഭ്യമാണ്." },
        { icon: Baby, title: "കുട്ടികളുടെ വിഭാഗം", desc: "വിദ്യാഭ്യാസ പുസ്തകങ്ങളും കളിപ്പാട്ടങ്ങളുമുള്ള കുട്ടികൾക്കായുള്ള പ്രത്യേകം തയ്യാറാക്കിയ ഇടം." },
        { icon: GraduationCap, title: "പഠനമുറി", desc: "മത്സര പരീക്ഷകൾക്കും മറ്റും തയ്യാറെടുക്കുന്ന വിദ്യാർത്ഥികൾക്ക് ശാന്തമായി പഠിക്കാനുള്ള സൗകര്യം." },
        { icon: BookOpen, title: "പുസ്തക ശേഖരം", desc: "സാഹിത്യം, ശാസ്ത്രം, ചരിത്രം തുടങ്ങി വിവിധ വിഷയങ്ങളിലായി പതിനായിരത്തിലധികം പുസ്തകങ്ങൾ." }
      ]
    },
    news: { 
      title: "വാർത്തകളും വിവരങ്ങളും", 
      items: [
        { date: "ഒക്ടോ 15", title: "പ്രതിമാസ സാഹിത്യ സമിതി", desc: "സമകാലീന മലയാള സാഹിത്യത്തെക്കുറിച്ചും സാമൂഹിക സ്വാധീനത്തെക്കുറിച്ചുമുള്ള ചർച്ച." }, 
        { date: "നവം 01", title: "കേരളപ്പിറവി ആഘോഷം", desc: "കേരളപ്പിറവിയോടനുബന്ധിച്ച് സാംസ്കാരിക പരിപാടികളും പ്രത്യേക പുസ്തക പ്രദർശനവും." },
        { date: "ഡിസം 10", title: "കുട്ടികളുടെ കഥപറച്ചിൽ ശിൽപശാല", desc: "കുട്ടികളുടെ വായനാശീലവും പ്രസംഗശേഷിയും വികസിപ്പിക്കുന്നതിനുള്ള പ്രത്യേക വാരാന്ത്യ ക്ലാസ്സ്." },
        { date: "ജനു 26", title: "റിപ്പബ്ലിക് ദിന പതാക ഉയർത്തൽ", desc: "റിപ്പബ്ലിക് ദിനാഘോഷങ്ങളും പതാക ഉയർത്തലും തുടർന്ന് കമ്മ്യൂണിറ്റി സംഗമവും." }
      ],
      viewAll: "എല്ലാ വാർത്തകളും കാണുക"
    },
    gallery: { title: "ചിത്രശാല", viewAll: "പൂർണ്ണ ചിത്രശാല കാണുക" },
    contact: { 
      title: "ബന്ധപ്പെടുക", 
      address: "അന്നനാട് പി.ഒ, ചാലക്കുടി, തൃശൂർ, കേരളം - 680309", 
      phone: "+91 98765 43210", 
      email: "info@annanadvayanasala.com", 
      timings: "പ്രവർത്തന സമയം: 8:00 AM - 12:00 PM | 4:00 PM - 8:00 PM (തിങ്കളാഴ്ച അവധി)",
      form: {
        name: "പൂർണ്ണമായ പേര്",
        phone: "ഫോൺ നമ്പർ",
        subject: "വിഷയം",
        message: "സന്ദേശം",
        submit: "സമർപ്പിക്കുക",
        success: "നന്ദി! നിങ്ങളുടെ സന്ദേശം അയച്ചു."
      },
      membership: {
        title: "അംഗത്വ വിതരണം",
        text: "ഞങ്ങളുടെ പൈതൃകത്തിൽ പങ്കുചേരുക. അന്നനാട് ഗ്രാമീണ വായനശാലയിൽ അംഗമാകുന്നതിന്, ദയവായി സെക്രട്ടറിയെ +91 98765 43210 എന്ന നമ്പറിലോ ഓഫീസ് സമയത്തോ ബന്ധപ്പെടുക."
      }
    },
    footer: "അന്നനാട് ഗ്രാമീണ വായനശാല. പ്രബുദ്ധമായ ഒരു സമൂഹത്തെ വാർത്തെടുക്കുന്നു."
  }
};
