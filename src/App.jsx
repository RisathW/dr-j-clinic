import React, { useState } from 'react';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const services = [
    {
      title: "Medi Facials",
      image: "/751496330_122234757962512709_7915613543217841274_n.jpg",
      items: [
        "Advanced Hydra Facial (14 in 1)",
        "Hollywood Peel",
        "Photo Facial",
        "Oxygeneo Facial",
        "BB Glow Treatments",
        "Bridal Glow Treatments"
      ]
    },
    {
      title: "Laser Treatments",
      image: "/752619877_122234894150512709_4864928601458649806_n.jpg",
      items: [
        "CO2 Laser (Skin Rejuvenation, Scars & Stretch Marks)",
        "Pico Second Laser (Skin Rejuvenation, Hair Removal, Tattoo Removal)",
        "Melasma & Hyper Pigmentation Treatments",
        "Acne & Acne Scar Treatments"
      ]
    },
    {
      title: "HIFU & Anti-Aging",
      image: "/774666353_122238403940512709_5156133527261311298_n.jpg",
      items: [
        "HIFU (Face Tightening, Double Chin Correction, Abdomen Fat Reduction)",
        "Face Thread Lift",
        "Botox Injections",
        "Dermal Fillers"
      ]
    },
    {
      title: "Skin & Hair Restoration",
      image: "/749143138_122234346092512709_2502510883982507882_n.jpg",
      items: [
        "PRP & PRF Treatments (For Face & Hair Loss)",
        "Microneedling + RF (Collagen Induction)",
        "Mesotherapy (PDRN / Exosome)",
        "Chemical Peels & Skin Brightening"
      ]
    },
    {
      title: "Body & Advanced Care",
      image: "/746164156_122233785170512709_6943569250918293612_n.jpg",
      items: [
        "EMS (Muscle Tightening - Abdomen, Face & Body)",
        "Abdomen & Chin Fat Reduction & Body Contouring",
        "Microdermabrasion & Dermarolling",
        "Electro Cautery, Skin Tag & Wart Removal"
      ]
    },
    {
      title: "Clinical Care & Analysis",
      image: "/747573048_122234117966512709_5725990156766315268_n.jpg",
      items: [
        "Treatments for All Skin Diseases",
        "3D Skin Analysis & Treatments",
        "Personalized Expert Consultations",
        "Monthly Special Discount Packages"
      ]
    }
  ];

  const galleryImages = [
    "/681197545_4311290719124625_904168414046812987_n.jpg",
    "/677047884_4311317332455297_6412738400576077431_n.jpg",
    "/675370519_4311321335788230_8435393449478793551_n.jpg",
    "/677861575_4311290319124665_5927607220152393323_n.jpg",
    "/677858123_4311317599121937_635359312935763131_n.jpg",
    "/677864998_4311290392457991_6535438263761276137_n.jpg",
    "/679596115_4311317519121945_3089059913051843250_n.jpg",
    "/677919692_4311289705791393_196935285280255793_n.jpg",
    "/677667709_4311321265788237_5276622724087023521_n.jpg"
  ];

  const reviews = [
    {
      name: "Uthpala Nethmini",
      time: "11 months ago",
      text: "I had been struggling with acne and acne scars for years and nothing seemed to work. I tried many products as well. A friend recommended Doctor Janaka and visiting his clinic was the best decision I made for my skin. With his treatments I noticed visible results within a month and in about 3 months my skin had improved a lot. I finally feel confident about my skin again. The doctor and the staff are very professional and friendly. The clinic is highly recommended! ✨"
    },
    {
      name: "Bhagya Weerasinghe",
      time: "a year ago",
      text: "Excellent treatment 🫶 Highly recommended ❤️"
    },
    {
      name: "Chathurika Sewwandi",
      time: "8 months ago",
      text: "I did the Hydra Facial and Carbon Laser Peel treatments here. The results were immediate and my skin has never felt cleaner or more glowing. Very professional doctor and relaxing environment in Matara."
    }
  ];

  const popularTags = [
    "Hydra Facial", "CO2 Laser", "HIFU", "PRP Treatment", "Botox", 
    "Fillers", "Thread Lift", "Acne Scars", "Skin Brightening", "EMS Body", "Wart Removal"
  ];

  return (
    <div className={`min-h-screen font-body selection:bg-clinic-gold selection:text-black relative transition-colors duration-500 ${isDarkMode ? 'bg-clinic-black text-white' : 'bg-white text-gray-900'}`}>
      
      {/* FLOATING WHATSAPP BUTTON */}
      <a 
        href="https://wa.me/94777901716" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-3.5 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-all duration-300 flex items-center justify-center"
        title="Chat on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" viewBox="0 0 16 16">
          <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c-.003 1.396.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
        </svg>
      </a>

      {/* FULL-WIDTH BLURRED NAVIGATION BAR */}
      <header className={`fixed top-0 left-0 right-0 z-50 w-full backdrop-blur-lg border-b px-6 md:px-12 py-4 shadow-xl flex items-center justify-between transition-colors duration-500 ${isDarkMode ? 'bg-clinic-black/80 border-white/10' : 'bg-white/90 border-gray-200'}`}>
        
        <div className="flex items-center gap-4 z-50">
          <img 
            src="/457137433_8875997199082320_5040912188985124480_n.jpg" 
            alt="Dr. J Skin Care Clinic Logo" 
            className="h-12 w-12 md:h-14 md:w-14 rounded-full object-cover border border-clinic-gold/50 shadow-sm"
          />
          <div className="text-left">
            <h1 className="text-xl md:text-2xl font-heading font-bold text-clinic-gold tracking-wide leading-tight">
              Dr. J Skin Care
            </h1>
            <p className={`text-[9px] md:text-[10px] tracking-[0.25em] uppercase leading-none mt-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              By Dr. Janaka Pathirana
            </p>
          </div>
        </div>

        <nav className="hidden lg:block absolute left-1/2 -translate-x-1/2">
          <ul className={`flex items-center gap-8 text-[13px] font-semibold uppercase tracking-widest ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
            <li><a href="#home" className="hover:text-clinic-gold transition-colors duration-300">Home</a></li>
            <li><a href="#services" className="hover:text-clinic-gold transition-colors duration-300">Treatments</a></li>
            <li><a href="#gallery" className="hover:text-clinic-gold transition-colors duration-300">Gallery</a></li>
            <li><a href="#reviews" className="hover:text-clinic-gold transition-colors duration-300">Reviews</a></li>
            <li><a href="#about" className="hover:text-clinic-gold transition-colors duration-300">About Us</a></li>
            <li><a href="#location" className="hover:text-clinic-gold transition-colors duration-300">Location</a></li>
            <li><a href="#contact" className="hover:text-clinic-gold transition-colors duration-300">Contact</a></li>
          </ul>
        </nav>

        <div className="flex items-center gap-4 z-50">
          
          {/* NEUMORPHIC THEME TOGGLE SWITCH */}
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`flex items-center gap-2 p-1.5 rounded-full transition-all duration-300 shadow-inner cursor-pointer ${
              isDarkMode 
                ? 'bg-[#1a1d24] border border-gray-800 shadow-[inset_0_3px_6px_rgba(0,0,0,0.8)]' 
                : 'bg-gray-200 border border-gray-300 shadow-[inset_0_3px_6px_rgba(0,0,0,0.15)]'
            }`}
            title="Toggle Light/Dark Mode"
          >
            {/* Sun Icon */}
            <span className={`p-1.5 rounded-full transition-all duration-300 ${!isDarkMode ? 'bg-white text-yellow-500 shadow-md scale-110' : 'text-gray-500 hover:text-gray-300'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <circle cx="12" cy="12" r="5" />
                <path strokeLinecap="round" d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42m12.72-12.72l1.42-1.42" />
              </svg>
            </span>

            {/* Moon Icon */}
            <span className={`p-1.5 rounded-full transition-all duration-300 ${isDarkMode ? 'bg-[#282d37] text-clinic-gold shadow-md scale-110' : 'text-gray-500 hover:text-gray-700'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            </span>
          </button>

          <a 
            href="#contact" 
            className="hidden md:inline-block bg-clinic-gold text-clinic-black text-xs md:text-sm font-bold uppercase tracking-widest py-2.5 px-6 md:px-8 rounded hover:bg-clinic-gold-light transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:-translate-y-0.5"
          >
            Book Now
          </a>
          
          <button 
            className="lg:hidden text-clinic-gold p-2 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* MOBILE MENU DROPDOWN */}
      {isMobileMenuOpen && (
        <div className={`fixed inset-0 z-40 backdrop-blur-xl lg:hidden flex flex-col items-center justify-center pt-20 ${isDarkMode ? 'bg-clinic-black/95 text-gray-200' : 'bg-white/95 text-gray-800'}`}>
          <ul className="flex flex-col items-center gap-8 text-lg font-semibold uppercase tracking-widest">
            <li><a href="#home" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-clinic-gold transition-colors duration-300">Home</a></li>
            <li><a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-clinic-gold transition-colors duration-300">Treatments</a></li>
            <li><a href="#gallery" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-clinic-gold transition-colors duration-300">Gallery</a></li>
            <li><a href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-clinic-gold transition-colors duration-300">Reviews</a></li>
            <li><a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-clinic-gold transition-colors duration-300">About Us</a></li>
            <li><a href="#location" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-clinic-gold transition-colors duration-300">Location</a></li>
            <li><a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-clinic-gold transition-colors duration-300">Contact</a></li>
            <li>
              <a 
                href="#contact" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-block mt-4 bg-clinic-gold text-clinic-black text-sm font-bold uppercase tracking-widest py-3 px-10 rounded hover:bg-clinic-gold-light transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.2)]"
              >
                Book Now
              </a>
            </li>
          </ul>
        </div>
      )}

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-[85vh] flex items-center overflow-hidden pt-24">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-top bg-no-repeat opacity-80"
          style={{ backgroundImage: `url('/ralph_germany-beauty-8388881.jpg')` }}
        ></div>
        <div className={`absolute inset-0 bg-gradient-to-b z-0 ${isDarkMode ? 'from-clinic-black/40 via-transparent to-clinic-black' : 'from-white/40 via-transparent to-white'}`}></div> 
        <div className={`absolute inset-0 bg-gradient-to-r z-0 ${isDarkMode ? 'from-transparent via-clinic-black/60 to-clinic-black' : 'from-transparent via-white/60 to-white'}`}></div> 
        
        <div className="relative z-10 w-full px-6 md:px-16 lg:px-24 xl:px-40 py-12 flex justify-end">
          <div className="max-w-2xl text-right">
            <h2 className="text-5xl md:text-7xl font-heading font-medium text-clinic-gold mb-6 tracking-wide drop-shadow-xl">
              Enhance Your Natural Beauty
            </h2>
            <p className={`text-lg md:text-xl font-medium mb-10 leading-relaxed drop-shadow-2xl ml-auto max-w-xl ${isDarkMode ? 'text-white/95' : 'text-gray-900'}`}>
              A luxury aesthetic clinic in Matara offering advanced skin, hair, and beauty treatments using modern medical technology. Safe, effective, and personalized expert care.
            </p>
            <a href="#contact" className="inline-block bg-clinic-gold text-clinic-black font-semibold uppercase tracking-widest py-4 px-10 rounded hover:bg-clinic-gold-light transition-transform duration-300 hover:scale-105 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
              Book Consultation
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`py-24 px-6 max-w-7xl mx-auto relative z-10 transition-colors duration-500 ${isDarkMode ? 'bg-clinic-black' : 'bg-white'}`}>
        <h2 className="text-4xl md:text-5xl text-center font-heading font-medium text-clinic-gold mb-16 drop-shadow-sm">
          Premium Treatments
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className={`rounded-xl border border-t-4 border-t-clinic-gold hover:-translate-y-2 hover:border-clinic-gold transition-all duration-300 shadow-xl overflow-hidden group flex flex-col ${isDarkMode ? 'bg-clinic-gray border-gray-800' : 'bg-gray-50 border-gray-200'}`}>
              <div className="h-52 w-full overflow-hidden bg-black">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                />
              </div>
              <div className="p-8 flex-grow">
                <h3 className={`text-2xl font-heading font-medium mb-6 group-hover:text-clinic-gold transition-colors tracking-wide ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {service.title}
                </h3>
                <ul className={`space-y-4 font-light ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-clinic-gold mr-3 mt-1 text-sm">✦</span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery" className={`py-24 px-6 border-t transition-colors duration-500 ${isDarkMode ? 'bg-clinic-gray border-gray-900' : 'bg-gray-100 border-gray-200'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl text-center font-heading font-medium text-clinic-gold mb-4 drop-shadow-sm">
            Clinic Gallery
          </h2>
          <p className={`text-center font-light mb-16 max-w-xl mx-auto ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Take a look inside our state-of-the-art facility, comfortable waiting lounge, and advanced treatment rooms in Matara.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((imgSrc, index) => (
              <div key={index} className={`h-72 rounded-xl overflow-hidden border group shadow-xl ${isDarkMode ? 'border-gray-800 bg-black' : 'border-gray-300 bg-white'}`}>
                <img 
                  src={imgSrc} 
                  alt={`Clinic view ${index + 1}`} 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS SECTION */}
      <section id="reviews" className={`py-24 px-6 border-t transition-colors duration-500 ${isDarkMode ? 'bg-black border-gray-900' : 'bg-white border-gray-200'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl text-center font-heading font-medium text-clinic-gold mb-4 drop-shadow-sm">
            Patient Reviews
          </h2>
          <p className={`text-center font-light mb-16 max-w-xl mx-auto ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Read what our valued patients have to say about their experience and results at Dr. J Skin Care Clinic.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((rev, index) => (
              <div key={index} className={`p-8 rounded-xl border flex flex-col justify-between shadow-xl relative ${isDarkMode ? 'bg-clinic-gray border-gray-800' : 'bg-gray-50 border-gray-200'}`}>
                <div>
                  <div className="flex text-clinic-gold mb-4 text-sm">
                    ★★★★★
                  </div>
                  <p className={`font-light text-sm leading-relaxed mb-6 italic ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    "{rev.text}"
                  </p>
                </div>
                <div className={`border-t pt-4 flex justify-between items-center text-xs ${isDarkMode ? 'border-gray-800/80 text-gray-500' : 'border-gray-200 text-gray-500'}`}>
                  <span className={`font-semibold tracking-wide ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{rev.name}</span>
                  <span>{rev.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section - Brick Grid Collage & Janaka Pathirana */}
      <section id="about" className={`py-24 px-6 border-t transition-colors duration-500 ${isDarkMode ? 'bg-clinic-gray border-gray-900' : 'bg-gray-100 border-gray-200'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl text-center font-heading font-medium text-clinic-gold mb-16 drop-shadow-sm">
            About The Clinic
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Brick-Grid Collage (Full Faces, Perfectly Fitted) */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className={`h-64 rounded-2xl border overflow-hidden shadow-2xl bg-black flex items-center justify-center group ${isDarkMode ? 'border-gray-800' : 'border-gray-300'}`}>
                <img 
                  src="/650272415_4270400919880272_910717530807593277_n.jpg" 
                  alt="Janaka Pathirana" 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className={`h-64 rounded-2xl border overflow-hidden shadow-2xl bg-black flex items-center justify-center group mt-6 ${isDarkMode ? 'border-gray-800' : 'border-gray-300'}`}>
                <img 
                  src="/488252694_3938253753094992_2152743752627788199_n.jpg" 
                  alt="Facematic Trainings India Certification" 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className={`h-64 rounded-2xl border overflow-hidden shadow-2xl bg-black flex items-center justify-center group -mt-6 ${isDarkMode ? 'border-gray-800' : 'border-gray-300'}`}>
                <img 
                  src="/490469684_3946957105557990_5236556448034123001_n.jpg" 
                  alt="Janaka Pathirana Office" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className={`h-64 rounded-2xl border overflow-hidden shadow-2xl bg-black flex items-center justify-center group ${isDarkMode ? 'border-gray-800' : 'border-gray-300'}`}>
                <img 
                  src="/677553819_4311290579124639_1942421935426237341_n.jpg" 
                  alt="Clinic Team" 
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Right Column: Text Spanned All the Way Across with Full Details */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className={`text-3xl md:text-4xl font-heading font-medium tracking-wide ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Expert Care by <span className="text-clinic-gold italic">Janaka Pathirana</span>
              </h3>
              <p className={`font-light leading-relaxed text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Dr. J Skin Care Clinic is led by Dr.Janaka Pathirana, a distinguished medical professional who graduated from the Faculty of Medicine, Ragama - University of Kelaniya in the Class of 2000.
              </p>
              <p className={`font-light leading-relaxed text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                With a long-standing career serving as a Doctor within the Ministry of Health, Sri Lanka—including extensive tenure treating the local community at the District General Hospital in Matara—Pathirana brings decades of trusted medical expertise to modern aesthetics. He holds a Diploma in Aesthetic Medicine (USA), is a trained Master Injector in Advanced Facial Aesthetic Medicine (PT, India), completed specialized training in Cosmetology and Aesthetic Medicine (IFCAM), is Board Certified in Facial Aesthetics (USA) through international training programs like Facematic Trainings India, and is a member of the American Academy of Aesthetic Medicine (AAAM).
              </p>
              <div className={`p-8 rounded-xl border-l-4 border-clinic-gold mt-8 shadow-lg ${isDarkMode ? 'bg-black text-gray-300' : 'bg-white text-gray-700 border border-gray-200'}`}>
                <h4 className="text-clinic-gold font-heading font-medium text-xl tracking-wide mb-3">Our Dedicated Team</h4>
                <p className="font-light leading-relaxed">
                  Every treatment at our clinic is supported by a highly trained, welcoming staff. We prioritize safety, hygiene, and personalized care to ensure that your journey to healthier, glowing skin is comfortable and effective.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* INTERACTIVE CLINIC LOCATION MAP SECTION */}
      <section id="location" className={`py-24 px-6 border-t transition-colors duration-500 ${isDarkMode ? 'bg-black border-gray-900' : 'bg-white border-gray-200'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-8">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-clinic-gold block mb-2">Clinic Location</span>
              <h2 className={`text-3xl md:text-4xl font-heading font-medium tracking-wide ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Find Us in Matara, Sri Lanka
              </h2>
            </div>
            <a 
              href="https://maps.app.goo.gl/BCstTivYkiAc6qXz5" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-xs text-clinic-gold uppercase tracking-widest hover:underline mt-4 md:mt-0 flex items-center gap-1"
            >
              Open in Google Maps &rarr;
            </a>
          </div>

          <div className={`p-4 rounded-xl border shadow-2xl relative overflow-hidden ${isDarkMode ? 'bg-[#121212] border-gray-800' : 'bg-gray-50 border-gray-200'}`}>
            
            <div className={`p-4 rounded-lg mb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border ${isDarkMode ? 'bg-clinic-gray border-gray-800' : 'bg-white border-gray-200'}`}>
              <div>
                <h3 className={`text-lg font-bold tracking-wide ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Dr. J Skin Care Clinic</h3>
                <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>No 20/A/1, Esplanade Road, Uyanwatta, Matara.</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs bg-clinic-gold/10 text-clinic-gold px-3 py-1 rounded border border-clinic-gold/30">
                  4.9 ★ (Google Rating)
                </span>
                <a 
                  href="https://maps.app.goo.gl/BCstTivYkiAc6qXz5" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-clinic-gold text-clinic-black text-xs font-bold uppercase tracking-widest py-2 px-4 rounded hover:bg-clinic-gold-light transition-all"
                >
                  Get Directions
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className={`w-full h-[450px] rounded-lg overflow-hidden border relative ${isDarkMode ? 'border-gray-800' : 'border-gray-300'}`}>
              <iframe 
                title="Dr J Skin Care Clinic Location"
                src="https://maps.google.com/maps?q=Dr.+J+Skin+Care+Clinic,+Esplanade+Road,+Matara&t=&z=17&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: isDarkMode ? 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' : 'none' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>
        </div>
      </section>

      {/* MULTI-COLUMN LUXURY FOOTER */}
      <footer id="contact" className={`pt-20 pb-10 border-t font-light transition-colors duration-500 ${isDarkMode ? 'bg-black border-gray-900 text-gray-400' : 'bg-gray-900 border-gray-800 text-gray-300'}`}>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          <div>
            <h4 className="text-clinic-gold font-heading font-medium uppercase tracking-widest text-sm mb-6">
              Contact Info
            </h4>
            <div className="space-y-4 text-sm">
              <p>
                <strong className="text-white block uppercase text-xs tracking-wider mb-1">Address:</strong>
                No 20/A/1, Esplanade Road, Uyanwatta, Matara.
              </p>
              <p>
                <strong className="text-white block uppercase text-xs tracking-wider mb-1">Phone:</strong>
                0777 901716 | 0706 901716
              </p>
              <p>
                <strong className="text-white block uppercase text-xs tracking-wider mb-1">Email:</strong>
                drjskincare@clinic.com
              </p>
            </div>
            
            {/* Social Media & WhatsApp Icons */}
            <div className="flex gap-4 mt-6">
              <a 
                href="https://web.facebook.com/Dr.Janaka" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded border border-gray-800 flex items-center justify-center text-clinic-gold hover:bg-clinic-gold hover:text-black transition-all"
                title="Facebook"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
              </a>

              <a 
                href="https://www.tiktok.com/@dr_j_skin_hair_clinic" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded border border-gray-800 flex items-center justify-center text-clinic-gold hover:bg-clinic-gold hover:text-black transition-all"
                title="TikTok"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
              </a>

              <a 
                href="https://www.instagram.com/dr.j_skin_care_clinic/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded border border-gray-800 flex items-center justify-center text-clinic-gold hover:bg-clinic-gold hover:text-black transition-all"
                title="Instagram"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>

              <a 
                href="https://wa.me/94777901716" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded border border-gray-800 flex items-center justify-center text-clinic-gold hover:bg-clinic-gold hover:text-black transition-all"
                title="WhatsApp"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c-.003 1.396.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-clinic-gold font-heading font-medium uppercase tracking-widest text-sm mb-6">
              Site Map
            </h4>
            <ul className="grid grid-cols-2 gap-3 text-sm">
              <li><a href="#home" className="hover:text-clinic-gold transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-clinic-gold transition-colors">Treatments</a></li>
              <li><a href="#gallery" className="hover:text-clinic-gold transition-colors">Gallery</a></li>
              <li><a href="#reviews" className="hover:text-clinic-gold transition-colors">Reviews</a></li>
              <li><a href="#about" className="hover:text-clinic-gold transition-colors">About Us</a></li>
              <li><a href="#location" className="hover:text-clinic-gold transition-colors">Location</a></li>
              <li><a href="#contact" className="hover:text-clinic-gold transition-colors">Contact Us</a></li>
              <li><a href="#contact" className="hover:text-clinic-gold transition-colors">Appointments</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-clinic-gold font-heading font-medium uppercase tracking-widest text-sm mb-6">
              Popular Tags
            </h4>
            <div className="flex flex-wrap gap-2">
              {popularTags.map((tag, index) => (
                <span 
                  key={index} 
                  className="text-xs border border-gray-800 px-3 py-1.5 rounded text-gray-300 hover:border-clinic-gold hover:text-clinic-gold transition-all cursor-pointer"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between text-xs gap-4">
          <p>&copy; {new Date().getFullYear()} Dr. J Skin Care Clinic. All Rights Reserved.</p>
          <p className="text-gray-400">Powered by <a href="https://fortechz.com/" target="_blank" rel="noopener noreferrer" className="text-clinic-gold hover:underline">fortechz</a></p>
          <p className="text-clinic-gold-light italic tracking-widest uppercase">"Healthy Skin is Beautiful Skin"</p>
        </div>
      </footer>
    </div>
  );
}

export default App;