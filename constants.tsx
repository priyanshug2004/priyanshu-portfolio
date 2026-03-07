
import React from 'react';
import { Project, Service, Brand, BehanceProject } from './types';

export const PROJECTS: Project[] = [
  {
    id: '0',
    title: 'Quick Service',
    category: 'UI/UX Design',
    year: '2025',
    location: 'Remote',
    image: 'https://res.cloudinary.com/de7omckc6/image/upload/v1772558589/Frame_2147227466_s0rmid.png',
    description: 'Designing a seamless booking experience for home appliance Repair services.',
    caseStudy: {
      subtitle: 'Technical Repair Service Platform',
      overview: {
        description: [
          'This technical repair platform was designed to simplify home appliance service booking by reducing friction, increasing transparency, and improving technician management.',
          'The goal was to create a trust-driven ecosystem where users could find verified professionals in seconds, addressing long wait times and inconsistent pricing.'
        ],
        image: 'https://res.cloudinary.com/de7omckc6/image/upload/v1772558583/Black-Titanium_aaqf7r.png',
        tags: ['UX Research', 'UI Design', 'Flow']
      },
      problem: ['Traditional repair booking platforms suffer from long wait times, lack of real-time tracking, and inconsistent pricing.',
      'Users often struggle to find reliable technicians quickly, leading to frustration and low trust in service providers.',],
      goal: [
        'Designed a frictionless, trust-driven booking ecosystem for customers.',
        'Developed advanced booking options with preferred date and time selection.',
        'Designed the Technician Panel to manage assignments, live tracking, OTP verification, and service updates.',
        'Built the Admin Portal to handle service management, technician allocation, bookings, pricing control, and performance monitoring.',
        'Ensured smooth coordination between user, technician, and admin roles.',
      ],
      role: ['UX Research (user pain points & booking behavior)', 'Information Architecture (structuring service categories)', 'UI Design (designing 50+ mobile screens)', 'Prototyping (interactive flows in Figma)'],
      strategy: ['Simplified the booking flow to reduce user cognitive load.',
'Used clear visual hierarchy and high-contrast cues for service status updates.',
'Introduced flexible booking options for selecting preferred date and time.',
'Designed a structured flow to guide users from service discovery to booking confirmation.'],
      processVideo: 'https://res.cloudinary.com/de7omckc6/video/upload/v1771769845/project-cdfbc620-7425-4023-911b-fad10e610c2e_nvhrw8.mp4',
      stats: { value: '50+', label: 'Screens Designed' },
      designSystem: {
        colors: [
          { hex: '#EA5460', name: 'Coral', description: 'Vibrant Coral for energy' },
          { hex: '#808080', name: 'Gray', description: 'Neutral Gray for balance' },
          { hex: '#F8F9FB', name: 'White', description: 'Soft White for clarity' }
        ],
        typography: {
          font: 'Poppins',
          description: 'Modern Poppins prioritization for exceptional readability and high-end aesthetics.'
        }
      },
      deliverables: {
        tabs: [
          {
            name: 'User UI',
            images: [
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772558576/Artboard_mugz2m.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772558574/Artboard_DROP_DOWN_hbhnjc.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772558576/Artboard_sCHEDULE_lon43p.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772558581/Artboard_refigrator_awe0gi.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772558574/Artboard_booking_history_usrtlh.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772558586/Artboard_Live_tarcking_qovylk.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772558576/Artboard_sERVICE_coMPLETE_ssc0tb.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772558574/Artboard_cHAT_xrijvy.png',
            ]
          },
          {
            name: 'Technician UI',
            images: [
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867827/Artboard-tech-home_rkmhit.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867825/Artboard-tech-Earnings_iifcdf.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867819/Artboard-tech-Bookings_history_rktbaf.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867831/Artboard-tech-newBooking_jvhnjk.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867827/Artboard-tech-ServicesinProgress_e3dmd5.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867828/Artboard-tech-upload_Photo_zmccd3.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867819/Artboard-tech-_Sevices_Complete_Succesfully_tmm5nk.png',
            ]
          },
          {
            name: 'Admin UI',
            images: [
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867611/Dashboard_bipkq9.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867609/Customer_Details_vpajwt.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867608/Booking_Managment_y6zqax.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867610/Engineer_Details_jafv4b.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867613/Service_Management_-_General_ytvwpn.png',
            ]
          }
        ]
      }
    }
  },
  {
    id: '1',
    title: 'Risho ki door',
    category: 'UI/UX Design',
    year: '2025',
    location: 'Remote',
    image: 'https://res.cloudinary.com/de7omckc6/image/upload/v1771867397/Group_1796_wo0zji.png',
    description: 'A Marriage relationship discovery platform focused on meaningful connections.',
    caseStudy: {
      subtitle: 'Modern Matrimonial Platform',
      overview: {
        description: [
          'Risho ki door is a premium matrimonial app designed to bridge the gap between tradition and technology. It focuses on providing a secure, transparent, and user-friendly experience for finding life partners.',
          'The platform emphasizes profile verification and compatibility matching to ensure high-quality connections.'
        ],
        image: 'https://res.cloudinary.com/de7omckc6/image/upload/v1771867395/1_ijd0ym.png',
        tags: ['UX Research', 'UI Design', 'Mobile App Design']
      },
      problem: 'Finding a life partner in the digital age is often surrounded by fake profiles, lack of privacy, and overwhelming choices without meaningful filtering.',
      goal: [
        'Designed a secure and verified profile ecosystem.',
        'Implemented advanced compatibility filters based on lifestyle and values.',
        'Created a seamless communication channel with privacy controls.',
        'Introduce an affordable and inclusive subscription model with swipe-based partner discovery.',
        'Developed an intuitive user interface that balances traditional values with modern aesthetics.',
      ],
      role: ['Designed intuitive and user-centered UI screens for the application.',
        'Structured information architecture based on research insights.',
        'Designed and developed the Admin Management dashboard for efficient platform control.',
        'Translated research findings into practical UX solutions to improve usability and trust.'],
      strategy: ['Conducted structured UX research and behavioral analysis to identify key user pain points and trust barriers.',
      'Designed solutions addressing family involvement, accessibility needs, and trust-related concerns in the user journey.',
      'Combined modern interaction patterns with culturally familiar elements to create a comfortable yet contemporary experience.',
      'Focused on building a simple, inclusive, and intuitive platform usable across different age groups, languages, and technical skill levels.'],
      processVideo: 'https://res.cloudinary.com/de7omckc6/video/upload/v1771770243/project-1e145334-75cc-4767-aa9d-38e30b3ac6e5_3_eul9ab.mp4',
      stats: { value: '40+', label: 'Screens Designed' },
      designSystem: {
        colors: [
          { hex: '#FF7394', name: 'Rose', description: 'Warm Rose for love and connection' },
          { hex: '#FEF62F', name: 'Gold', description: 'Elegant Gold for tradition' },
          { hex: '#FFFFFF', name: 'White', description: 'Clean White for clarity' }
        ],
        typography: {
          font: 'Poppins',
          description: 'Modern Poppins for a friendly and readable experience.'
        }
      },
      deliverables: {
        tabs: [
          {
            name: 'User UI',
            images: [
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867393/Artboard_zdibfv.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867395/Artboard-2_vsaf6r.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867400/Artboard-3_vcp4ip.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867400/Filter_option_x6bks8.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867402/Profile_i5acub.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867391/Artboard-4_hbivpc.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867398/Artboard-5_saztmw.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771867399/Artboard-6_e7uxqw.png',
            ]
          }
        ]
      }
    }
  },
  {
    id: '2',
    title: 'Service Head',
    category: 'Website Design',
    year: '2025',
    location: 'Remote',
    image: 'https://res.cloudinary.com/de7omckc6/image/upload/v1772879977/MacBook_Air_2022_ouulgj.png',
    description: 'A centralized service management dashboard designed to manage repair enquiries, assign technicians, track service progress, and streamline field operations for efficient and transparent service delivery.',
    caseStudy: {
      subtitle: 'Enterprise Service Management System',
      overview: {
        description: [
          'This project designs a city-based home appliance repair platform where customers submit service enquiries instead of directly booking, and the admin assigns a suitable technician based on service type and location.',
          'Users can track service progress, reschedule through support if needed, download invoices, and provide feedback, while technicians are verified and onboarded only by the admin to ensure controlled service management.'
        ],
        image: 'https://res.cloudinary.com/de7omckc6/image/upload/v1772867335/pROJECTOVERVIEW1_nffahg.png',
        tags: ['Website Design','Enquiry-Based Booking', 'Admin Panel', 'Technician UI Design',]
      },
      problem: ['Difficulty finding verified repair technicians in specific cities',
      'No clear visibility of service progress after requesting support',
      'Inefficient technician assignment and enquiry management',
      'Lack of structured communication between customer and service provider'],
      goal: [
        'Simplify the process of sending repair service enquiries.',
        'Create a structured system for admin-based technician assignment.',
        'Provide clear service progress tracking for customers.',
        'Improve communication and service management between customers, technicians, and admin.',
      ],
      role: ['Reviewed project documentation and translated client requirements into product features.', 
      'Defined the end-to-end user flow for customers, technicians, and admin.', 
      'Identified key user interactions such as enquiry submission, technician assignment, service tracking, and feedback.',
       'Designed wireframes and UI screens to create a simple and structured service experience.',
       'Ensured the platform supports clear communication and efficient service management.'],
      strategy: ['Created a simple enquiry-based service flow aligned with the business requirement instead of direct booking.',
      'Designed a clear service tracking system so users can easily monitor the status of their request.',
      'Structured the platform with separate workflows for customers, technicians, and admin for better service management.',
      'Focused on clarity and usability to ensure a smooth and easy experience throughout the service journey.',],
      processVideo: 'https://res.cloudinary.com/de7omckc6/video/upload/v1772861973/project-2006ac4d-131a-4a05-bf75-c54759e7032a_ifmprl.mp4',
      stats: { value: '35+', label: 'Screens Designed' },
      designSystem: {
        colors: [
          { hex: '#0158AF', name: 'Corporate Blue', description: 'Professional blue for trust and stability' },
          { hex: '#E03636', name: 'Average Red', description: 'It communicates urgency, which suits repair or service-related platforms' },
          { hex: '#000000', name: 'Deep Black', description: 'Strong contrast for text and navigation' }
        ],
        typography: {
          font: 'Poppins ',
          description: 'Provides a contemporary look that fits modern digital interfaces.'
        }
      },
      deliverables: {
        tabs: [
          {
            name: 'Customer UI',
            images: [
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772868838/Celestial-Blue_vivd4p.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772868838/Celestial-Blue-1_heonfz.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772868838/Celestial-Blue-2_pm7c61.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772868838/Celestial-Blue-4_njmmyq.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772868838/Celestial-Blue-5_buo2cn.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772868841/Celestial-Blue-6_hfllj0.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772868842/Group_1000004834_scfq2o.png',
            ]
          },
          {
            name: 'Technician UI',
            images: [
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772901190/Dashboard_g0xdy7.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772901190/Assign_Job_geo4fn.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772901191/Service_Details-assigned_tihehu.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772901192/Service_Details-processing_j74p9v.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772901190/Add_Spare_Parts_ev2kfi.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772901191/Service_Details-Work_Done_msihl4.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772901190/Job_History_isury9.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772901193/Service_History_wvcqtf.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772901191/My_Profile_za0xzh.png',
            ]
          },
          {
            name: 'Admin UI',
            images: [
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772900715/Admin_Dashboard_cfkvmn.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772900715/Enquiry_Management_aofb4i.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772900715/New_Enquiry_Details_pnjho8.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772900715/Assigned_Enquiry_Details_rkbdjs.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772900715/Work_Done_Enquiry_Details_yroyns.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772900715/Register_Technician_hqgr8o.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772900716/Service_View_mj7td8.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772900717/Sub_Admin_Management_ztchj6.png',
            ]
          }
        ]
      }
    }
  },
  {
    id: '3',
    title: 'Real snooker 3d',
    category: 'Game Design',
    year: '2025',
    location: 'Remote',
    image: 'https://res.cloudinary.com/de7omckc6/image/upload/v1772556535/Gradient_Background_9_asnj6c.png',
    description: 'UI design for a realistic mobile snooker gaming experience with Admin Support.',
    caseStudy: {
      subtitle: 'Immersive 3D Sports Simulation',
      overview: {
        description: [
          'A visually immersive 3D Snooker Game UI designed to enhance gameplay through clean in-game panels and a user-friendly dashboard, delivering clarity, realism, and a seamless player experience.'
        ],
        image: 'https://res.cloudinary.com/de7omckc6/image/upload/v1772558078/Mockup2_k63atq.png',
        tags: ['Game Design', 'Admin management',]
      },
      problem: 'The existing system lacked a structured and user-friendly Admin Management interface. Managing players, match data, and score records was inefficient due to poor information hierarchy, limited visibility, and the absence of centralized controls. This created operational challenges and increased the risk of data errors and mismanagement.',
      goal: [
        'Design an Admin Management system to centrally control core game operations.',
        'Enable management of active players, match information, and user accounts.',
        'Provide control over cues, themes, and in-game configuration settings.',
        'Build a structured dashboard to monitor and manage key gameplay elements efficiently.',
      ],
      role: [
        'Designed an interactive Admin Management dashboard to help administrators gain clear insights into key game activities.', 
        'Created structured screens that allow admins to monitor, control, and manage core game operations efficiently.',
        ],
      strategy: ['Our strategy focused on deeply understanding user needs before designing the admin interface. We analyzed the game UI to identify which data and insights would truly help administrators monitor performance and understand overall gameplay activity.',
      'Based on this analysis, we structured the dashboard to highlight only the most relevant information, ensuring clarity, faster decision-making, and an intuitive management experience.',],
      processVideo: 'https://res.cloudinary.com/de7omckc6/video/upload/v1772043419/project-34b93936-0a0b-4825-bd89-f1fcf3ac3818_obgibg.mp4',
      stats: { value: '20+', label: 'Screens Designed' },
      designSystem: {
        colors: [
          { hex: '#EDC575', name: 'Warm Yellow', description: 'Premium accents for tournament feel' },
          { hex: '#1BAD6A', name: 'Sea Green', description: 'Sea-green interface reflecting focus, precision, and clarity for Admin management.' },
          { hex: '#1A1A1A', name: 'Deep Black', description: 'Sleek background for focus' }
        ],
        typography: {
          font: 'Poppins',
          description: 'Clean, technical typography for game statistics and menus.'
        }
      },
      deliverables: {
        tabs: [
          {
            name: 'Gameplay Screens',
            images: [
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772556534/Group_43_sbgopc.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772556521/Artboard-chooseplayertype_oubt5h.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772556521/Artboard-Clue_jer2bw.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772556925/Artboard-Gameplay_fsi3jk.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772556533/Artboard-gametype_oxlhkc.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772556531/Artboard-Result_tjbucb.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1772556539/Artboard-Scorecard_kgfl0r.png',
            ]
          },
          {
            name: 'Admin UI',
            images: [
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771868286/Admin_Login_akec5w.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771868286/Dashboard_xma7a9.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771868292/User_Managment_dy5ces.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771868289/Match_Managment_oyfvhn.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771868288/Match_Details_ycujk7.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771868284/Avatar_Cue_-_Avatar_g9f4mj.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771868290/Theme_Management-_Mat_mqyju6.png',
              'https://res.cloudinary.com/de7omckc6/image/upload/v1771868286/Game_Setting_-_Game_Rules_plnwom.png',
            ]
          }
        ]
      }
    }
  },
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Bridging Design and Front-End Development',
    description: 'I combine UX/UI design with Development knowledge to create user-friendly, development-ready interfaces. This helps me collaborate effectively with developers and ensure the final product matches the intended design experience.',
    features: ['UI/UX Design', 'Wireframing', 'HTML/CSS/React', 'Developer Collaboration']
  },
  /*{
    id: 's2',
    title: 'Webflow Development',
    description: 'Translating designs into high-performance, responsive websites with complex animations and seamless CMS integration.',
    features: ['Custom Interactions', 'Responsive Design', 'CMS Setup', 'SEO Optimization']
  },*/
  {
    id: 's2',
    title: 'My UI/UX Design Process',
    description: 'My design process follows the Design Thinking approach, starting with user research to understand pain points and behaviors, then defining clear problem statements, brainstorming and ideating solutions, creating wireframes and prototypes, and finally designing high-fidelity UI screens that are tested and refined based on feedback to ensure usability and effectiveness.',
    features: ['User Research','Problem Definition', 'Ideation & Prototyping', 'UI Design & Testing']
  },
  {
    id: 's3',
    title: 'What I Bring to a Design Team',
    description: 'I bring a balance of user-centered thinking and visual design skills, along with an understanding of how designs translate into real products. My ability to work across research, interface design, and development collaboration helps create solutions that are both usable and practical to implement.',
    features: ['Strong UI design fundamentals', 'Understanding of UX research and workflows', 'Ability to collaborate with developers', 'Focus on creating intuitive digital experiences']
  }
];

export const SKILL_CATEGORIES = [
  {
    title: 'Design Tools',
    skills: [
      { name: 'Figma', icon: 'figma' },
      { name: 'Adobe Illustrator', icon: 'adobe-illustrator' },
      { name: 'Adobe Photoshop', icon: 'adobe-photoshop' },
      { name: 'FigJam', icon: 'adobe-after-effects' }
    ]
  },
  {
    title: 'UI/UX Skills',
    skills: [
      { name: 'Wireframing', icon: 'layout' },
      { name: 'Prototyping', icon: 'zap' },
      { name: 'User Flow Design', icon: 'git-branch' },
      { name: 'Interaction Design', icon: 'mouse-pointer' },
      { name: 'User Research', icon: 'search' },
      { name: 'User Centered Design', icon: 'users' },
    ]
  },
  {
    title: 'Development',
    skills: [
      { name: 'HTML', icon: 'code' },
      { name: 'CSS', icon: 'palette' },
      { name: 'React', icon: 'atom' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Tailwind CSS', icon: 'wind' }
    ]
  }
];

export const TOOL_ICONS = [
  { name: 'Figma', logo: 'https://cdn.simpleicons.org/figma/F24E1E' },
  //{ name: 'Notion', logo: 'https://cdn.simpleicons.org/notion/000000' },
  //{ name: 'Jira', logo: 'https://cdn.simpleicons.org/jira/0052CC' },
  { name: 'Photoshop', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/photoshop/photoshop-original.svg' },
  //{ name: 'Slack', logo: 'https://simpleicons.org/icons/googlegemini.svg' },
  { name: 'Illustrator', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/illustrator/illustrator-original.svg' },
  //{ name: 'After Effects', logo: 'https://cdn.simpleicons.org/adobeaftereffects/9999FF' },
  { name: 'Github', logo: 'https://cdn.brandfetch.io/idZAyF9rlg/theme/light/symbol.svg?c=1dxbfHSJFAPEGdCLU4o5B' },
  { name: 'ChatGPT', logo: 'https://cdn.brandfetch.io/id2UDPob7G/theme/light/logo.svg?c=1dxbfHSJFAPEGdCLU4o5B' }
];

export const BRANDS: Brand[] = [
  { id: 'b1', name: 'Google', logo: 'https://cdn.simpleicons.org/google/F5F5F5' },
  { id: 'b2', name: 'Netflix', logo: 'https://cdn.simpleicons.org/netflix/F5F5F5' },
  { id: 'b3', name: 'Meta', logo: 'https://cdn.simpleicons.org/meta/F5F5F5' },
  { id: 'b4', name: 'Apple', logo: 'https://cdn.simpleicons.org/apple/F5F5F5' },
  { id: 'b5', name: 'Amazon', logo: 'https://cdn.simpleicons.org/amazon/F5F5F5' }
];

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/priyanshu-gupta-821218244/',
  twitter: 'https://twitter.com/priyanshug92769',
  behance: 'https://www.behance.net/priyanshugupta54',
  instagram: 'https://www.instagram.com/hello.priyanshugupta?igsh=MWI3Zmtub3NybWh5ZQ=='
};

export const BEHANCE_PROJECTS: BehanceProject[] = [
  {
    id: 'bp1',
    title: 'UI Redesign Big-Pig game',
    description: 'Ui Redesign of Lobby screen for the Big-Pig Game',
    image: 'https://res.cloudinary.com/de7omckc6/image/upload/v1772045445/Frame_2226_xcby4j.png',
    link: 'https://www.behance.net/gallery/202488535/Ui-Redesign-Big-Pig',
    tag: 'UI Redesign'
  },
  {
    id: 'bp2',
    title: 'UI Case Study (Pawfection)',
    description: 'A design system is a set of reusable components guided by clear standards to build digital products.',
    image: 'https://res.cloudinary.com/de7omckc6/image/upload/v1772047784/Cover_Page_udwol5.png',
    link: 'https://www.behance.net/gallery/196279037/UI-Case-Study-(Pawfection)',
    tag: 'UI Case Study'
  },
  {
    id: 'bp3',
    title: 'UX Case Study (Pawfection)',
    description: 'Your all-in-one pet care companion offering products, treatments, and expert guidance to keep your pet healthy and happy. 🐾',
    image: 'https://res.cloudinary.com/de7omckc6/image/upload/v1772047876/Frame_34278_dud0to.jpg',
    link: 'https://www.behance.net/gallery/180120411/Pawfection-Pet-Product-Purchasing-App-UX-Case-Study',
    tag: 'UX Case Study'
  }
];
