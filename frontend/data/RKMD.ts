export interface Project {
    id: string;
    name: string;
    location: string;
    locationLink?: string;
    area: string;
    type: string;
    category: 'residential' | 'commercial' | 'independent';
    year: string;
    status: 'completed' | 'ongoing';
    mainImage: string;
    images: string[];
    description: string;
    features: string[];
    specs: {
        label: string;
        value: string;
    }[];
}

export const projectsData: Project[] = [
    {
        id: "manohara",
        name: "Nirvana’s Manohara",
        location: "Srinagar Colony, Khammam",
        locationLink: "https://maps.app.goo.gl/3B9WwJV3XUYpzAq18?g_st=iw",
        area: "14,375 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "2023",
        status: "completed",
        mainImage: "/assets/manohara-1.png",
        images: [
            "/assets/manohara-1.png",
            "/assets/manohara-2.png",
            "/assets/manohara-3.png"
        ],
        description: "Nirvana’s Manohara stands as a beacon of luxurious residential design in Khammam's premium Srinagar Colony. Engineered with architectural precision, the structure offers spacious ventilated spaces, supreme build materials, and state-of-the-art safety mechanisms.",
        features: [
            "100% Vastu Compliant layouts",
            "Premium quality marble & vitrified flooring",
            "Round-the-clock security and CCTV monitoring",
            "Dedicated power backup for common areas",
            "Advanced rain-water harvesting installation"
        ],
        specs: [
            { label: "Total Flats", value: "10 Luxury Flats" },
            { label: "Unit Type", value: "2 BHK Apartments (10 Units)" },
{ label: "Unit Cost", value: "₹70 Lakhs" },
            { label: "Structure", value: "R.C.C. Framed Structure to withstand wind & seismic loads" },
            { label: "Super Structure", value: "Solid cement blocks / Light-weight red clay bricks" },
            { label: "Plastering", value: "Double coat smooth finish cement plastering" },
            { label: "Elevator", value: "6-passenger high-speed automated lift" }
        ]
    },
    {
        id: "venkata-lakshmi-nilayam",
        name: "Nirvana’s Venkata Lakshmi Nilayam",
        location: "Silpa Avenue, KPHB Colony, Hyderabad",
        locationLink: "https://maps.app.goo.gl/vvyy7i1gGkVQoJHW6?g_st=iw",
        area: "8,000 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "2024",
        status: "completed",
        mainImage: "/assets/venkata-lakshmi-1.png",
        images: [
            "/assets/venkata-lakshmi-1.png",
            "/assets/venkata-lakshmi-2.png"
        ],
        description: "Located in the bustling neighborhood of KPHB Colony, Venkata Lakshmi Nilayam blends convenience with elegance. Comprising premium residential flats, this structure emphasizes natural lighting, premium fixtures, and a quiet retreat from the city.",
        features: [
            "Strategic central location with easy metro access",
            "Premium teakwood main door frame & shutter",
            "Premium bath fittings (Jaguar or equivalent)",
            "Dedicated covered double-car parking space",
            "Modular kitchen provisioning with high-grade granite counter"
        ],
        specs: [
            { label: "Total Flats", value: "4 Luxury Flats" },
            { label: "Unit Type", value: "3 BHK Apartments (4 Units)" },
{ label: "Unit Cost", value: "₹1.4 Cr" },
            { label: "Doors & Windows", value: "Teakwood frame main door, UPVC windows with safety grill" },
            { label: "Flooring", value: "800x800mm premium double charged vitrified tiles" },
            { label: "Painting", value: "Internal: Acrylic emulsion, External: Weatherproof paint" },
            { label: "Water", value: "24/7 Manjeera & Bore water supply systems" }
        ]
    },
    {
        id: "sirisurya-nivas",
        name: "Nirvana’s Sirisurya Nivas",
        location: "Viswambara Enclave, KPHB Colony, Hyderabad",
        locationLink: "https://maps.app.goo.gl/vvyy7i1gGkVQoJHW6?g_st=iw",
        area: "8,000 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "2025",
        status: "completed",
        mainImage: "/assets/sirisurya-nivas-1.png",
        images: [
            "/assets/sirisurya-nivas-1.png",
            "/assets/sirisurya-nivas-2.png"
        ],
        description: "Sirisurya Nivas is a signature address within Viswambara Enclave, built to define comfortable high-end urban living. Featuring state-of-the-art concrete finishes and modern amenities, it provides an exquisite living standard.",
        features: [
            "Premium building automation components",
            "Extensively landscaped common walkways",
            "EV charging sockets in individual parking bays",
            "Premium solar water heating system",
            "Fully soundproofed French windows in the balcony"
        ],
        specs: [
            { label: "Total Flats", value: "4 Luxury Flats" },
            { label: "Unit Type", value: "3 BHK Apartments (4 Units)" },
{ label: "Unit Cost", value: "₹1.44 Cr" },
            { label: "Concrete Grade", value: "M25 standard mix for maximum earthquake resistance" },
            { label: "Electrical", value: "Concealed copper wiring with premium modular switches" },
            { label: "Sanitary", value: "Wall hung EWC with concealed flush tank" }
        ]
    },
    {
        id: "imr-tulasi-vanam",
        name: "Nirvana’s IMR Tulasi Vanam",
        location: "Muthangi, Patancheru, Hyderabad",
        locationLink: "https://maps.app.goo.gl/PQh2q1VLzMhAyTb46?g_st=iw",
        area: "60,000 Sft",
        type: "Independent House",
        category: "independent",
        year: "2024",
        status: "completed",
        mainImage: "/assets/imr-tulasi-2.png",
        images: [
            "/assets/imr-tulasi-2.png",
            "/assets/imr-tulasi-1.png"
        ],
        description: "IMR Tulasi Vanam is a sprawling community of 38 independent luxury villas located at Muthangi near Patancheru. Combining modern architecture with serene landscaped spaces, this community offers the ultimate luxury villa lifestyle.",
        features: [
            "Gated community with 24/7 manned security checkpoints",
            "Fully equipped luxury clubhouse with swimming pool & gym",
            "Wide internal roads with designer street lights",
            "Underground cabling and drainage systems",
            "Dedicated park and children's play areas"
        ],
        specs: [
            { label: "Unit Type", value: "Independent House" },
            { label: "2 BHK Units", value: "26 Units" },
            { label: "Total Independent Houses", value: "26 Houses" },
{ label: "Unit Cost", value: "₹86 Lakhs" },
            { label: "Community Size", value: "38 Luxury Independent Villas" },
            { label: "Plumbing", value: "Astral CPVC pipes and premium fittings" },
            { label: "Roofing", value: "Waterproofed concrete slabs with heat insulation tiles" }
        ]
    },
    {
        id: "omwest",
        name: "Nirvana’s OMWEST",
        location: "Viswambara Enclave, KPHB Colony, Hyderabad",
        locationLink: "https://maps.app.goo.gl/8Y8edMgjaDiLaucm7?g_st=aw",
        area: "7,200 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "2025",
        status: "completed",
        mainImage: "/assets/omwest-1.png",
        images: [
            "/assets/omwest-1.png",
            "/assets/omwest-2.png"
        ],
        description: "OMWEST at Viswambara Enclave features custom-designed spaces with an emphasis on minimalist architectural lines, high-end construction materials, and maximum utility of space.",
        features: [
            "Elegant glass facade element",
            "High ceilings with design plaster finish",
            "Smart security entry locks with biometric support",
            "Excellent cross ventilation in all rooms"
        ],
        specs: [
            { label: "Total Flats", value: "4 Luxury Flats" },
            { label: "Unit Type", value: "3 BHK Apartments (4 Units)" },
{ label: "Unit Cost", value: "₹1.22 Cr" },
            { label: "Main Door", value: "Solid teak frame and veneer finish modular shutter" },
            { label: "Power Backup", value: "100% generator backup for elevators and common area" }
        ]
    },
    {
        id: "dwarakamai",
        name: "Nirvana’s Dwarakamai",
        location: "KPHB Colony, Hyderabad",
        locationLink: "https://maps.app.goo.gl/8Y8edMgjaDiLaucm7?g_st=aw",
        area: "16,200 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "2025",
        status: "completed",
        mainImage: "/assets/dwarakamai-1.jpg",
        images: [
            "/assets/dwarakamai-1.jpg",
            "/assets/dwarakamai-2.png",
            "/assets/dwarakamai-3.png"
        ],
        description: "Dwarakamai is one of Nirvana's landmark completed projects featuring detailed R.C.C engineering and custom craftsmanship. Sprawling over 16,200 Sft, the complex houses multiple elite residences.",
        features: [
            "Grand entry lounge with granite styling",
            "Intercom system linking security room to all apartments",
            "Top brand sanitary ware (Kohler/Hindware)",
            "Integrated rooftop terrace garden"
        ],
        specs: [
            { label: "Total Flats", value: "10 Luxury Flats" },
            { label: "2 BHK Size", value: "1,360 Sft" },
            { label: "2 BHK Units", value: "5 Units" },
            { label: "2 BHK Cost", value: "₹1.00 Cr" },
            { label: "3 BHK Size", value: "1,880 Sft" },
            { label: "3 BHK Units", value: "5 Units" },
            { label: "3 BHK Cost", value: "₹1.40 Cr" },
            { label: "Area", value: "16,200 Sft total built-up area" },
            { label: "Elevator", value: "Johnson automated 8-passenger elevator" }
        ]
    },
    {
        id: "sri-sai-santhoshi",
        name: "Nirvana’s Sri Sai Santhoshi Residency",
        location: "Hyderabad",
        area: "6,000 Sft",
        type: "Residential Duplex",
        category: "independent",
        year: "2023",
        status: "completed",
        mainImage: "/assets/sri-sai-santhoshi-2.jpg",
        images: [
            "/assets/sri-sai-santhoshi-2.jpg",
            "/assets/sri-sai-santhoshi-1.jpg",
            "/assets/sri-sai-santhoshi-3.jpg"
        ],
        description: "An elegant duplex project offering personalized luxury architecture. Sri Sai Santhoshi Residency offers a private residence featuring premium materials, wooden paneling, and an expansive courtyard.",
        features: [
            "Private landscape backyard",
            "Italian marble flooring in master bedrooms",
            "Integrated smart lighting systems",
            "Premium stainless steel structural staircase"
        ],
        specs: [
            { label: "Type", value: "Residential Duplex Villa" },
            { label: "Total Flats", value: "4 Flats" },
{ label: "Unit Cost", value: "₹86 Lakhs" },
            { label: "Staircase", value: "SS balustrades with polished teakwood handrails" }
        ]
    },
    {
        id: "royal-edge",
        name: "Nirvana’s Royal Edge",
        location: "KPHB Colony, Hyderabad",
        locationLink: "https://maps.app.goo.gl/2QV6huf3hxHTHEUZA?g_st=aw",
        area: "12,500 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "2023",
        status: "completed",
        mainImage: "/assets/royal-edge-1.png",
        images: [
            "/assets/royal-edge-1.png",
            "/assets/royal-edge-2.png",
            "/assets/royal-edge-3.png"
        ],
        description: "The Royal Edge embodies high-quality living in Hyderabad's prime core. With 12,500 Sft built area, it delivers premium aesthetic design and robust structural engineering.",
        features: [
            "Spacious corridor walks with granite finishing",
            "Complete false ceiling in lobby & corridors",
            "Vastu aligned layouts with rich lighting"
        ],
        specs: [
            { label: "Total Flats", value: "10 Luxury Flats" },
            { label: "Total 2 BHK", value: "10 Units" },
{ label: "Unit Cost", value: "₹75 Lakhs" },
            { label: "Flooring", value: "Vitrified tiles of standard reputed brand" }
        ]
    },
    {
        id: "eastside-living",
        name: "Nirvana’s Eastside Living",
        location: "Hyderabad",
        locationLink: "https://maps.google.com?q=F9PF+M8J%20East%20Side%20Living,%20Vishwambhar%20Enclave,%20Hafeezpet,%20Hyderabad,%20Telangana%20500085&ftid=0x3bcb93005155becd:0xaa4236dafb97d71f&entry=gps&shh=CAE&lucs=,94297699,94231188,94280568,47071704,94218641,94282134,100813464,94286869,100813009&g_st=iw",
        area: "18,500 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "2024",
        status: "completed",
        mainImage: "/assets/eastside-living-1.png",
        images: [
            "/assets/eastside-living-1.png",
            "/assets/eastside-living-2.png"
        ],
        description: "Eastside Living represents modern styling in eastern Hyderabad. With wide spaces, smart integration, and luxury marble aesthetics, this project sets high standards.",
        features: [
            "Extensively glazed facades for broad light views",
            "High grade copper piping and electrical setups",
            "Multi-purpose utility space for families"
        ],
        specs: [
            { label: "Area", value: "18,500 Sft" },
            { label: "Total 3 BHK", value: "10 Units" },
{ label: "Unit Cost", value: "₹1.20 Cr" },
            { label: "Piping", value: "Top-grade copper concealed pipes" }
        ]
    },
    {
        id: "urban-retreat",
        name: "Nirvana’s Urban Retreat",
        location: "Hyderabad",
        locationLink: "https://maps.app.goo.gl/5HwTQ1x6Ksk37ebx9?g_st=aw",
        area: "25,000 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "2024",
        status: "completed",
        mainImage: "/assets/urban-retreat-2.png",
        images: [
            "/assets/urban-retreat-1.png",
            "/assets/urban-retreat-2.png",
            "/assets/urban-retreat-3.png"
        ],
        description: "Urban Retreat is a massive residential complex featuring a built-up area of 25,000 Sft. Built to offer a tranquil home environment, it features high walls, luxury lobbies, and private terraces.",
        features: [
            "Extensive parking space for residents and visitors",
            "High-tech fitness center inside the building",
            "Premium quality hardware fitting on doors and cabinets"
        ],
        specs: [
            { label: "Area", value: "25,000 Sft" },
            { label: "Total Flats", value: "10 Luxury Flats" },
            { label: "Total 3 BHK", value: "10 Units" },
{ label: "Unit Cost", value: "₹1.85 Cr" }
        ]
    },
    {
        id: "urban-edge",
        name: "Nirvana’s Urban Edge",
        location: "Hyderabad",
        locationLink: "https://maps.app.goo.gl/5HwTQ1x6Ksk37ebx9?g_st=aw",
        area: "25,000 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "2024",
        status: "completed",
        mainImage: "/assets/urban-edge-1.png",
        images: [
            "/assets/urban-edge-1.png",
            "/assets/urban-edge-2.png",
            "/assets/urban-edge-3.png"
        ],
        description: "Urban Edge stands tall as a modern residential landmark. Boasting a built-up area of 25,000 Sft, it includes contemporary structure design with premium finishing.",
        features: [
            "Contemporary linear architectural layout",
            "Automated car scanning gates",
            "24/7 security control room with backup power"
        ],
        specs: [
            { label: "Total Flats", value: "10 Luxury Flats" },
            { label: "Total 3 BHK", value: "10 Units" },
{ label: "Unit Cost", value: "₹1.85 Cr" },
            { label: "Plastering", value: "Internal smooth gypsum finish, external textured plaster" }
        ]
    },
    {
        id: "urban-elite",
        name: "Nirvana’s Urban Elite",
        location: "Hyderabad",
        locationLink: "https://maps.app.goo.gl/5HwTQ1x6Ksk37ebx9?g_st=aw",
        area: "25,000 Sft",
        type: "Commercial Space",
        category: "commercial",
        year: "2025",
        status: "completed",
        mainImage: "/assets/urban-elite-1.png",
        images: [
            "/assets/urban-elite-1.png",
            "/assets/urban-elite-2.png"
        ],
        description: "Urban Elite represents Nirvana’s foray into high-end commercial spaces in Hyderabad. A majestic tower boasting a modern glass curtain wall and structural steel frames, it is tailored for premium retail brands and corporate suites.",
        features: [
            "State-of-the-art double glazed glass facade (heat & sound insulation)",
            "High speed elevators with smart routing",
            "Central HVAC plant and mechanical ventilation",
            "Multi-level underground parking with digital space indicators",
            "Elegant double-height entrance lobby"
        ],
        specs: [
            { label: "Type", value: "Commercial Showrooms & Offices" },
            { label: "Total Flats", value: "10 Luxury Flats" },
            { label: "Total 3 BHK", value: "10 Units" },
{ label: "Unit Cost", value: "₹1.25 Cr" },
            { label: "Structure", value: "Composite steel-concrete frame, earthquake Zone-II compliant" },
            { label: "Power", value: "100% DG backup with sync panel automatic changeover" }
        ]
    },
    {
        id: "nandanavam",
        name: "Nirvana’s Nandanavam",
        location: "Hyderabad",
        locationLink: "https://maps.google.com/?q=17.546375,78.372307",
        area: "125,000 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "2026",
        status: "completed",
        mainImage: "/assets/nandanavam-1.png",
        images: [
            "/assets/nandanavam-1.png",
            "/assets/nandanavam-2.png",
            "/assets/nandanavam-3.png",
            "/assets/nandanavam-4.png"
        ],
        description: "Nandanavam is Nirvana's grandest completed undertaking till date, spanning a colossal 125,000 Sft of modern residential development. This premium apartment community is designed for next-generation living, incorporating smart home tech, top-tier leisure zones, and lush microclimate gardens.",
        features: [
            "Vast central open space with landscaped theme parks",
            "Fully integrated clubhouse with banquet hall, indoor games, and library",
            "Smart-home automation in all flats (light and appliance controls)",
            "Jogging tracks, yoga decks, and senior citizen relaxation zones",
            "Organic waste converters and solar panels for street lighting"
        ],
        specs: [
            { label: "Total Flats", value: "86 Luxury Flats" },
            { label: "Total 2 BHK", value: "51 Units" },
            { label: "2 BHK Cost", value: "₹75 Lakhs" },
            { label: "Total 3 BHK", value: "35 Units" },
            { label: "3 BHK Cost", value: "₹94 Lakhs" },
{ label: "Total Area", value: "125,000 Sft Built-up area" },
            { label: "Smart Systems", value: "Fiber-to-home, IP video door phones, app-controlled parking entry" },
            { label: "Bathrooms", value: "Grohe sanitary fittings and Italian counter washbasins" }
        ]
    },
    {
        id: "fortune-park",
        name: "Nirvana’s Fortune Park",
        location: "JNTU, Hyderabad",
        locationLink: "https://goo.gl/maps/H3Y1wVuVq4JbYrB8A?g_st=aw",
        area: "50,000 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "Ongoing 2026",
        status: "ongoing",
        mainImage: "/assets/sarana-paradise.jpg",
        images: [
            "/assets/sarana-paradise.jpg",
            "/assets/sarana-paradise-1.jpg",
            "/assets/sarana-paradise-2.png"
        ],
        description: "Nirvana’s Fortune Park is a premium ongoing residential development strategically located at JNTU, Hyderabad. Comprising exclusive high-end 3BHK layouts across 20 signature flats, the project offers grand living spaces, meticulous ventilation, and high-class construction quality.",
        features: [
            "Exclusive 20-unit luxury residential community",
            "Spacious 3 BHK premium apartment layouts",
            "Prime location at JNTU with close proximity to key landmarks",
            "100% Vastu-compliant architectural designs",
            "Premium construction materials and modern safety features"
        ],
        specs: [
            { label: "Sft Cost", value: "7600 onwards" },
            { label: "Unit Cost", value: "₹1.80 Cr Onwards" },
            { label: "Total Flats", value: "24 Flats" },
            { label: "Total East Flats", value: "12 Units" },
            { label: "Total West Flats", value: "12 Units" },
            { label: "East Sft", value: "2,350 Sft" },
            { label: "West Sft", value: "2,380 Sft" },
            { label: "Unit Type", value: "3 BHK Premium Apartments" }
        ]
    },
    {
        id: "fortune-leaf",
        name: "Nirvana’s Fortune Leaf",
        location: "Hyderabad",
        locationLink: "https://maps.app.goo.gl/3UPxWcwUrDgkyEFT7?g_st=aw",
        area: "1,60,000 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "Ongoing 2026",
        status: "ongoing",
mainImage: "",
        images: [],
        description: "Nirvana’s Fortune Leaf is a premium ongoing residential development designed to offer spacious living, high-class ventilation, and modern structural architecture. The project is tailored to provide premium amenities and a serene home environment.",
        features: [
            "Premium luxury gated community",
            "100% Vastu-compliant architectural designs",
            "Round-the-clock security surveillance and backup power",
            "Dedicated children's play area and landscape garden"
        ],
        specs: [
],
        description: "Eastside Living represents modern styling in eastern Hyderabad. With wide spaces, smart integration, and luxury marble aesthetics, this project sets high standards.",
        features: [
            "Extensively glazed facades for broad light views",
            "High grade copper piping and electrical setups",
            "Multi-purpose utility space for families"
        ],
        specs: [
            { label: "Area", value: "18,500 Sft" },
            { label: "Total 3 BHK", value: "10 Units" },
{ label: "Unit Cost", value: "₹1.20 Cr" },
            { label: "Piping", value: "Top-grade copper concealed pipes" }
        ]
    },
    {
        id: "urban-retreat",
        name: "Nirvana’s Urban Retreat",
        location: "Hyderabad",
        locationLink: "https://maps.app.goo.gl/5HwTQ1x6Ksk37ebx9?g_st=aw",
        area: "25,000 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "2024",
        status: "completed",
        mainImage: "/assets/urban-retreat-2.png",
        images: [
            "/assets/urban-retreat-1.png",
            "/assets/urban-retreat-2.png",
            "/assets/urban-retreat-3.png"
        ],
        description: "Urban Retreat is a massive residential complex featuring a built-up area of 25,000 Sft. Built to offer a tranquil home environment, it features high walls, luxury lobbies, and private terraces.",
        features: [
            "Extensive parking space for residents and visitors",
            "High-tech fitness center inside the building",
            "Premium quality hardware fitting on doors and cabinets"
        ],
        specs: [
            { label: "Area", value: "25,000 Sft" },
            { label: "Total Flats", value: "10 Luxury Flats" },
            { label: "Total 3 BHK", value: "10 Units" },
{ label: "Unit Cost", value: "₹1.85 Cr" }
        ]
    },
    {
        id: "urban-edge",
        name: "Nirvana’s Urban Edge",
        location: "Hyderabad",
        locationLink: "https://maps.app.goo.gl/5HwTQ1x6Ksk37ebx9?g_st=aw",
        area: "25,000 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "2024",
        status: "completed",
        mainImage: "/assets/urban-edge-1.png",
        images: [
            "/assets/urban-edge-1.png",
            "/assets/urban-edge-2.png",
            "/assets/urban-edge-3.png"
        ],
        description: "Urban Edge stands tall as a modern residential landmark. Boasting a built-up area of 25,000 Sft, it includes contemporary structure design with premium finishing.",
        features: [
            "Contemporary linear architectural layout",
            "Automated car scanning gates",
            "24/7 security control room with backup power"
        ],
        specs: [
            { label: "Total Flats", value: "10 Luxury Flats" },
            { label: "Total 3 BHK", value: "10 Units" },
{ label: "Unit Cost", value: "₹1.85 Cr" },
            { label: "Plastering", value: "Internal smooth gypsum finish, external textured plaster" }
        ]
    },
    {
        id: "urban-elite",
        name: "Nirvana’s Urban Elite",
        location: "Hyderabad",
        locationLink: "https://maps.app.goo.gl/5HwTQ1x6Ksk37ebx9?g_st=aw",
        area: "25,000 Sft",
        type: "Commercial Space",
        category: "commercial",
        year: "2025",
        status: "completed",
        mainImage: "/assets/urban-elite-1.png",
        images: [
            "/assets/urban-elite-1.png",
            "/assets/urban-elite-2.png"
        ],
        description: "Urban Elite represents Nirvana’s foray into high-end commercial spaces in Hyderabad. A majestic tower boasting a modern glass curtain wall and structural steel frames, it is tailored for premium retail brands and corporate suites.",
        features: [
            "State-of-the-art double glazed glass facade (heat & sound insulation)",
            "High speed elevators with smart routing",
            "Central HVAC plant and mechanical ventilation",
            "Multi-level underground parking with digital space indicators",
            "Elegant double-height entrance lobby"
        ],
        specs: [
            { label: "Type", value: "Commercial Showrooms & Offices" },
            { label: "Total Flats", value: "10 Luxury Flats" },
            { label: "Total 3 BHK", value: "10 Units" },
{ label: "Unit Cost", value: "₹1.25 Cr" },
            { label: "Structure", value: "Composite steel-concrete frame, earthquake Zone-II compliant" },
            { label: "Power", value: "100% DG backup with sync panel automatic changeover" }
        ]
    },
    {
        id: "nandanavam",
        name: "Nirvana’s Nandanavam",
        location: "Hyderabad",
        locationLink: "https://maps.google.com/?q=17.546375,78.372307",
        area: "125,000 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "2026",
        status: "completed",
        mainImage: "/assets/nandanavam-1.png",
        images: [
            "/assets/nandanavam-1.png",
            "/assets/nandanavam-2.png",
            "/assets/nandanavam-3.png",
            "/assets/nandanavam-4.png"
        ],
        description: "Nandanavam is Nirvana's grandest completed undertaking till date, spanning a colossal 125,000 Sft of modern residential development. This premium apartment community is designed for next-generation living, incorporating smart home tech, top-tier leisure zones, and lush microclimate gardens.",
        features: [
            "Vast central open space with landscaped theme parks",
            "Fully integrated clubhouse with banquet hall, indoor games, and library",
            "Smart-home automation in all flats (light and appliance controls)",
            "Jogging tracks, yoga decks, and senior citizen relaxation zones",
            "Organic waste converters and solar panels for street lighting"
        ],
        specs: [
            { label: "Total Flats", value: "86 Luxury Flats" },
            { label: "Total 2 BHK", value: "51 Units" },
            { label: "2 BHK Cost", value: "₹75 Lakhs" },
            { label: "Total 3 BHK", value: "35 Units" },
            { label: "3 BHK Cost", value: "₹94 Lakhs" },
{ label: "Total Area", value: "125,000 Sft Built-up area" },
            { label: "Smart Systems", value: "Fiber-to-home, IP video door phones, app-controlled parking entry" },
            { label: "Bathrooms", value: "Grohe sanitary fittings and Italian counter washbasins" }
        ]
    },
    {
        id: "fortune-park",
        name: "Nirvana’s Fortune Park",
        location: "JNTU, Hyderabad",
        locationLink: "https://goo.gl/maps/H3Y1wVuVq4JbYrB8A?g_st=aw",
        area: "50,000 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "Ongoing 2026",
        status: "ongoing",
        mainImage: "/assets/sarana-paradise.jpg",
        images: [
            "/assets/sarana-paradise.jpg",
            "/assets/sarana-paradise-1.jpg",
            "/assets/sarana-paradise-2.png"
        ],
        description: "Nirvana’s Fortune Park is a premium ongoing residential development strategically located at JNTU, Hyderabad. Comprising exclusive high-end 3BHK layouts across 20 signature flats, the project offers grand living spaces, meticulous ventilation, and high-class construction quality.",
        features: [
            "Exclusive 20-unit luxury residential community",
            "Spacious 3 BHK premium apartment layouts",
            "Prime location at JNTU with close proximity to key landmarks",
            "100% Vastu-compliant architectural designs",
            "Premium construction materials and modern safety features"
        ],
        specs: [
            { label: "Sft Cost", value: "7600 onwards" },
            { label: "Unit Cost", value: "₹1.80 Cr Onwards" },
            { label: "Total Flats", value: "24 Flats" },
            { label: "Total East Flats", value: "12 Units" },
            { label: "Total West Flats", value: "12 Units" },
            { label: "East Sft", value: "2,350 Sft" },
            { label: "West Sft", value: "2,380 Sft" },
            { label: "Unit Type", value: "3 BHK Premium Apartments" }
        ]
    },
    {
        id: "fortune-leaf",
        name: "Nirvana’s Fortune Leaf",
        location: "Hyderabad",
        locationLink: "https://maps.app.goo.gl/3UPxWcwUrDgkyEFT7?g_st=aw",
        area: "1,60,000 Sft",
        type: "Residential Apartments",
        category: "residential",
        year: "Ongoing 2026",
        status: "ongoing",
        mainImage: "",
        images: [],
        description: "Nirvana’s Fortune Leaf is a premium ongoing residential development designed to offer spacious living, high-class ventilation, and modern structural architecture. The project is tailored to provide premium amenities and a serene home environment.",
        features: [
            "Premium luxury gated community",
            "100% Vastu-compliant architectural designs",
            "Round-the-clock security surveillance and backup power",
            "Dedicated children's play area and landscape garden"
        ],
        specs: [
            { label: "Total Area", value: "1,60,000 Sft" },
            { label: "Total Flats", value: "88 Luxury Flats" },
            { label: "Total 3 BHK", value: "77 Units" },
            { label: "Total East 3 BHK", value: "33 Units" },
            { label: "Total West 3 BHK", value: "44 Units" },
            { label: "Total 2 BHK", value: "11 Units" },
            { label: "Sft Cost", value: "₹4,500 onwards" },
            { label: "2 BHK Cost", value: "₹51 Lakhs onwards" },
            { label: "3 BHK Cost", value: "₹75 Lakhs onwards" },
            { label: "Unit Type", value: "2 & 3 BHK Premium Apartments" }
        ]
    }
];
