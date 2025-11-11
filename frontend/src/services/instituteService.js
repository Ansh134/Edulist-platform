import api from './api';

// Professional stock photos for all 30 institutes (using Unsplash URLs)
const institutePhotos = {
  '1': 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80',
  '2': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvaw1ni1Ekd3jRyuPm-k5mh-flR2a22cEhWg&s',
  '3': 'https://akm-img-a-in.tosshub.com/indiatoday/images/story/202410/iit-bombay-and-iit-delhi-are-among-the-worlds-top-150-in-the-qs-world-university-ranking-2025-050625583-16x9_1.jpg?VersionId=ZxoHasJDJYvzGGvYoIDNd2hvWCoqviDe&size=690:388',
  '4': 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  '5': 'https://edumentor.co.in/wp-content/uploads/2023/11/Screenshot-2023-11-04-at-10.00.38.png',
  '6': 'https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80',
  '7': 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80',
  '8': 'https://www.qschina.cn/sites/default/files/profiles-slideshow/campus.jpg',
  '9': 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  '10': 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2053&q=80',
  '11': 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  '12': 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80',
  '13': 'https://www.onlinemanipal.com/wp-content/uploads/2023/03/Institute-MAHE-1.jpg',
  '14': 'https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80',
  '15': 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  '16': 'https://nidmp.ac.in/wp-content/uploads/2023/03/about-banner-v1.jpg',
  '17': 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80',
  '18': 'https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80',
  '19': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsItafNBuV6FH9MqSPkAaNxP_3O_waa5yFbA&s',
  '20': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIErRHqJEp6Va-Pvxmi8ceS8Co8PN0-gu4Gw&s',
  '21': 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80',
  '22': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZReNv5_KVy6HctzUoGmTDCMXrqaewapmWWg&s',
  '23': 'https://media.licdn.com/dms/image/v2/C4E1BAQGbx02OBWLF8g/company-background_10000/company-background_10000/0/1584478441666?e=2147483647&v=beta&t=4let_QFjZ-8JmHKOYlwYc3TPYjHv9CmvBclo_SmjZa8',
  '24': 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  '25': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTam8g_Odl8m2JFznwo2FSOrMd7OHjVPaSmFQ&s',
  '26': 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80',
  '27': 'https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80',
  '28': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo4ARnGmOQMeW2uZVzmH10LcJnieVgzMlkYw&s',
  '29': 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  '30': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEa_KBKUYEqPK4hKZlv_d-QXUab432v8XwjA&s'
};

// Additional photo URLs for gallery
const additionalPhotos = [
  'https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80',
  'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80',
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80',
  'https://images.unsplash.com/photo-1541336032412-2048a678540d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80'
];

// Extract the institutes array from the mock data
const institutes = [
  {
    _id: '1',
    name: 'Delhi Public School',
    category: 'school',
    type: 'School',
    description: 'One of the leading schools in the city with excellent academic records and state-of-the-art infrastructure.',
    address: {
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110001'
    },
    contact: {
      phone: '+91 11 23234545',
      email: 'info@dps.edu.in',
      website: 'www.dps.edu.in'
    },
    rating: {
      average: 4.5,
      count: 120
    },
    fees: 85000,
    students: 4200,
    established: 1949,
    facilities: ['Library', 'Sports', 'Laboratory', 'Computer Lab', 'Auditorium'],
    courses: ['CBSE Primary', 'Science Stream', 'Commerce Stream', 'Arts Stream'],
    image: '🏫',
    photos: [
      institutePhotos['1'],
      additionalPhotos[0],
      additionalPhotos[1]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '2',
    name: 'St. Xavier College',
    category: 'college',
    type: 'Arts & Science College',
    description: 'Premier institution for higher education with excellent faculty and research facilities.',
    address: {
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001'
    },
    contact: {
      phone: '+91 22 22620606',
      email: 'admission@stxaviers.edu',
      website: 'www.stxaviers.edu'
    },
    rating: {
      average: 4.2,
      count: 85
    },
    fees: 65000,
    students: 5000,
    established: 1869,
    facilities: ['Library', 'Hostel', 'Sports', 'Cafeteria', 'Research Lab'],
    courses: ['B.Sc Computer Science', 'B.A Economics', 'B.Com', 'M.Sc Physics'],
    image: '🎓',
    photos: [
      institutePhotos['2'],
      additionalPhotos[2],
      additionalPhotos[3]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '3',
    name: 'IIT Bombay',
    category: 'engineering',
    type: 'Engineering College',
    description: 'Premier engineering institute known for its research and academic excellence in technical education.',
    address: {
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400076'
    },
    contact: {
      phone: '+91 22 25722545',
      email: 'info@iitb.ac.in',
      website: 'www.iitb.ac.in'
    },
    rating: {
      average: 4.9,
      count: 200
    },
    fees: 220000,
    students: 11000,
    established: 1958,
    facilities: ['Hostel', 'Library', 'Sports Complex', 'Research Center', 'Incubation Center'],
    courses: ['B.Tech Computer Science', 'B.Tech Mechanical', 'M.Tech', 'PhD'],
    image: '🔬',
    photos: [
      institutePhotos['3'],
      additionalPhotos[4],
      additionalPhotos[0]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '4',
    name: 'Christ University',
    category: 'university',
    type: 'Private University',
    description: 'Renowned private university offering professional courses with excellent placement records and international collaborations.',
    address: {
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560029'
    },
    contact: {
      phone: '+91 80 40129000',
      email: 'mail@christuniversity.in',
      website: 'www.christuniversity.in'
    },
    rating: {
      average: 4.5,
      count: 150
    },
    fees: 195000,
    students: 18000,
    established: 1969,
    facilities: ['Hostel', 'Library', 'Sports', 'Auditorium', 'Computer Center'],
    courses: ['BBA', 'BCA', 'B.Com', 'MBA', 'MCA'],
    image: '✝️',
    photos: [
      institutePhotos['4'],
      additionalPhotos[1],
      additionalPhotos[2]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '5',
    name: 'National Institute of Fashion Technology',
    category: 'design',
    type: 'Fashion Institute',
    description: 'Leading fashion institute producing top designers and fashion professionals with industry connections.',
    address: {
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110016'
    },
    contact: {
      phone: '+91 11 26542100',
      email: 'admissions@nift.ac.in',
      website: 'www.nift.ac.in'
    },
    rating: {
      average: 4.5,
      count: 95
    },
    fees: 180000,
    students: 1500,
    established: 1986,
    facilities: ['Design Studio', 'Textile Lab', 'Library', 'Fashion Studio', 'Computer Lab'],
    courses: ['Fashion Design', 'Textile Design', 'Fashion Communication', 'Accessory Design'],
    image: '👗',
    photos: [
      institutePhotos['5'],
      additionalPhotos[3],
      additionalPhotos[4]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '6',
    name: 'Symbiosis International University',
    category: 'university',
    type: 'Deemed University',
    description: 'Multidisciplinary university known for its diverse courses and international collaborations with global universities.',
    address: {
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411042'
    },
    contact: {
      phone: '+91 20 25671905',
      email: 'registrar@symbiosis.ac.in',
      website: 'www.siu.edu.in'
    },
    rating: {
      average: 4.4,
      count: 180
    },
    fees: 350000,
    students: 25000,
    established: 1971,
    facilities: ['Hostel', 'Library', 'Sports Complex', 'Medical Center', 'Auditorium'],
    courses: ['Management', 'Law', 'Design', 'Health Sciences', 'Engineering'],
    image: '🌍',
    photos: [
      institutePhotos['6'],
      additionalPhotos[0],
      additionalPhotos[1]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '7',
    name: 'Amity University',
    category: 'university',
    type: 'Private University',
    description: 'One of India\'s leading private research universities with state-of-the-art infrastructure and global partnerships.',
    address: {
      city: 'Noida',
      state: 'Uttar Pradesh',
      pincode: '201313'
    },
    contact: {
      phone: '+91 120 4392000',
      email: 'admission@amity.edu',
      website: 'www.amity.edu'
    },
    rating: {
      average: 4.2,
      count: 220
    },
    fees: 280000,
    students: 125000,
    established: 2005,
    facilities: ['Hostel', 'Library', 'Sports Complex', 'Research Center', 'Incubation Center'],
    courses: ['Engineering', 'Management', 'Law', 'Biotechnology', 'Architecture'],
    image: '🏛️',
    photos: [
      institutePhotos['7'],
      additionalPhotos[2],
      additionalPhotos[3]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '8',
    name: 'Vellore Institute of Technology',
    category: 'engineering',
    type: 'Deemed University',
    description: 'Premier engineering institute with strong industry connections and research focus across multiple disciplines.',
    address: {
      city: 'Vellore',
      state: 'Tamil Nadu',
      pincode: '632014'
    },
    contact: {
      phone: '+91 416 2242111',
      email: 'info@vit.ac.in',
      website: 'www.vit.ac.in'
    },
    rating: {
      average: 4.3,
      count: 190
    },
    fees: 320000,
    students: 37500,
    established: 1984,
    facilities: ['Hostel', 'Library', 'Sports Complex', 'Research Park', 'Innovation Center'],
    courses: ['Engineering', 'Science', 'Management', 'Law', 'Design'],
    image: '🔧',
    photos: [
      institutePhotos['8'],
      additionalPhotos[4],
      additionalPhotos[0]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '9',
    name: 'National Law School of India University',
    category: 'law',
    type: 'Law School',
    description: 'India\'s premier law school known for producing top legal professionals, judges, and legal scholars.',
    address: {
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560072'
    },
    contact: {
      phone: '+91 80 23213160',
      email: 'registrar@nls.ac.in',
      website: 'www.nls.ac.in'
    },
    rating: {
      average: 4.8,
      count: 75
    },
    fees: 240000,
    students: 800,
    established: 1987,
    facilities: ['Law Library', 'Moot Court', 'Hostel', 'Research Center', 'Legal Aid Clinic'],
    courses: ['BA LLB', 'LLM', 'PhD in Law', 'Executive Programs'],
    image: '⚖️',
    photos: [
      institutePhotos['9'],
      additionalPhotos[1],
      additionalPhotos[2]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '10',
    name: 'AIIMS Delhi',
    category: 'medical',
    type: 'Medical College',
    description: 'Premier medical institute and hospital, consistently ranked as India\'s best medical college with world-class facilities.',
    address: {
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110029'
    },
    contact: {
      phone: '+91 11 26588500',
      email: 'info@aiims.edu',
      website: 'www.aiims.edu'
    },
    rating: {
      average: 4.9,
      count: 160
    },
    fees: 15000,
    students: 1200,
    established: 1956,
    facilities: ['Hospital', 'Research Center', 'Library', 'Hostel', 'Sports Complex'],
    courses: ['MBBS', 'MD', 'MS', 'DM', 'MCh'],
    image: '🏥',
    photos: [
      institutePhotos['10'],
      additionalPhotos[3],
      additionalPhotos[4]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '11',
    name: 'Indian Institute of Management Bangalore',
    category: 'management',
    type: 'Business School',
    description: 'Top-ranked business school in India known for its rigorous academic programs, excellent faculty, and outstanding placements.',
    address: {
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560076'
    },
    contact: {
      phone: '+91 80 26993000',
      email: 'admissions@iimb.ac.in',
      website: 'www.iimb.ac.in'
    },
    rating: {
      average: 4.8,
      count: 110
    },
    fees: 2400000,
    students: 1100,
    established: 1973,
    facilities: ['Library', 'Hostel', 'Sports Complex', 'Incubation Center', 'Executive Center'],
    courses: ['MBA', 'PGP', 'Fellow Programme', 'Executive MBA'],
    image: '📊',
    photos: [
      institutePhotos['11'],
      additionalPhotos[0],
      additionalPhotos[1]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '12',
    name: 'SRM Institute of Science and Technology',
    category: 'engineering',
    type: 'Deemed University',
    description: 'Multi-disciplinary university with strong focus on research and innovation across engineering and health sciences.',
    address: {
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '603203'
    },
    contact: {
      phone: '+91 44 27417000',
      email: 'admissions@srmist.edu.in',
      website: 'www.srmist.edu.in'
    },
    rating: {
      average: 4.1,
      count: 210
    },
    fees: 450000,
    students: 55000,
    established: 1985,
    facilities: ['Hostel', 'Library', 'Research Center', 'Hospital', 'Sports Complex'],
    courses: ['Engineering', 'Medicine', 'Management', 'Science', 'Architecture'],
    image: '🔭',
    photos: [
      institutePhotos['12'],
      additionalPhotos[2],
      additionalPhotos[3]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '13',
    name: 'Manipal Academy of Higher Education',
    category: 'university',
    type: 'Deemed University',
    description: 'Internationally recognized university with comprehensive health sciences and engineering programs and global partnerships.',
    address: {
      city: 'Manipal',
      state: 'Karnataka',
      pincode: '576104'
    },
    contact: {
      phone: '+91 820 2922400',
      email: 'registrar@manipal.edu',
      website: 'www.manipal.edu'
    },
    rating: {
      average: 4.4,
      count: 170
    },
    fees: 520000,
    students: 28000,
    established: 1953,
    facilities: ['Hospital', 'Library', 'Research Center', 'Hostel', 'Sports Complex'],
    courses: ['Medicine', 'Engineering', 'Dentistry', 'Pharmacy', 'Nursing'],
    image: '🎯',
    photos: [
      institutePhotos['13'],
      additionalPhotos[4],
      additionalPhotos[0]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '14',
    name: 'Loyola College',
    category: 'college',
    type: 'Arts & Science College',
    description: 'Autonomous college known for academic excellence, vibrant campus life, and strong industry connections.',
    address: {
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600034'
    },
    contact: {
      phone: '+91 44 28178200',
      email: 'principal@loyolacollege.edu',
      website: 'www.loyolacollege.edu'
    },
    rating: {
      average: 4.6,
      count: 130
    },
    fees: 45000,
    students: 12000,
    established: 1925,
    facilities: ['Library', 'Hostel', 'Sports', 'Auditorium', 'Research Center'],
    courses: ['B.Sc', 'B.A', 'B.Com', 'BBA', 'M.Sc'],
    image: '📚',
    photos: [
      institutePhotos['14'],
      additionalPhotos[1],
      additionalPhotos[2]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '15',
    name: 'Birla Institute of Technology and Science',
    category: 'engineering',
    type: 'Deemed University',
    description: 'Institute of Eminence known for its integrated first degree programs, research output, and industry collaborations.',
    address: {
      city: 'Pilani',
      state: 'Rajasthan',
      pincode: '333031'
    },
    contact: {
      phone: '+91 1596 242159',
      email: 'info@bits-pilani.ac.in',
      website: 'www.bits-pilani.ac.in'
    },
    rating: {
      average: 4.7,
      count: 145
    },
    fees: 480000,
    students: 12500,
    established: 1964,
    facilities: ['Hostel', 'Library', 'Research Park', 'Sports Complex', 'Innovation Center'],
    courses: ['B.E', 'M.Sc', 'PhD', 'MBA', 'Integrated Programs'],
    image: '🔬',
    photos: [
      institutePhotos['15'],
      additionalPhotos[3],
      additionalPhotos[4]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '16',
    name: 'National Institute of Design',
    category: 'design',
    type: 'Design Institute',
    description: 'Premier design school nurturing creative professionals and design thinkers with national and international recognition.',
    address: {
      city: 'Ahmedabad',
      state: 'Gujarat',
      pincode: '380007'
    },
    contact: {
      phone: '+91 79 26623692',
      email: 'admissions@nid.edu',
      website: 'www.nid.edu'
    },
    rating: {
      average: 4.6,
      count: 85
    },
    fees: 320000,
    students: 800,
    established: 1961,
    facilities: ['Design Studio', 'Workshop', 'Library', 'Exhibition Space', 'Computer Lab'],
    courses: ['Product Design', 'Communication Design', 'Textile Design', 'Animation'],
    image: '🎨',
    photos: [
      institutePhotos['16'],
      additionalPhotos[0],
      additionalPhotos[1]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '17',
    name: 'Jawaharlal Nehru University',
    category: 'university',
    type: 'Public University',
    description: 'Renowned for social sciences and humanities programs with strong research orientation and diverse academic environment.',
    address: {
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110067'
    },
    contact: {
      phone: '+91 11 26704000',
      email: 'registrar@jnu.ac.in',
      website: 'www.jnu.ac.in'
    },
    rating: {
      average: 4.5,
      count: 120
    },
    fees: 18000,
    students: 8000,
    established: 1969,
    facilities: ['Library', 'Hostel', 'Research Center', 'Sports Complex', 'Auditorium'],
    courses: ['Social Sciences', 'International Studies', 'Languages', 'Sciences', 'Arts'],
    image: '🌐',
    photos: [
      institutePhotos['17'],
      additionalPhotos[2],
      additionalPhotos[3]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '18',
    name: 'The Doon School',
    category: 'school',
    type: 'Boarding School',
    description: 'Elite all-boys boarding school known for its academic excellence, leadership development, and holistic education approach.',
    address: {
      city: 'Dehradun',
      state: 'Uttarakhand',
      pincode: '248001'
    },
    contact: {
      phone: '+91 135 2526400',
      email: 'info@doonschool.com',
      website: 'www.doonschool.com'
    },
    rating: {
      average: 4.7,
      count: 95
    },
    fees: 1200000,
    students: 600,
    established: 1935,
    facilities: ['Boarding', 'Sports Complex', 'Library', 'Arts Center', 'Science Lab'],
    courses: ['ICSE', 'ISC', 'Science', 'Commerce', 'Humanities'],
    image: '🏰',
    photos: [
      institutePhotos['18'],
      additionalPhotos[4],
      additionalPhotos[0]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '19',
    name: 'SP Jain Institute of Management and Research',
    category: 'management',
    type: 'Business School',
    description: 'Premier B-school with global recognition, strong corporate connections, and innovative management programs.',
    address: {
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400058'
    },
    contact: {
      phone: '+91 22 26237475',
      email: 'admissions@spjimr.org',
      website: 'www.spjimr.org'
    },
    rating: {
      average: 4.6,
      count: 105
    },
    fees: 2200000,
    students: 600,
    established: 1981,
    facilities: ['Library', 'Hostel', 'Executive Center', 'Research Center', 'Sports'],
    courses: ['MBA', 'PGDM', 'Executive MBA', 'Global MBA', 'FPM'],
    image: '💼',
    photos: [
      institutePhotos['19'],
      additionalPhotos[1],
      additionalPhotos[2]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '20',
    name: 'Welham Girls School',
    category: 'school',
    type: 'Boarding School',
    description: 'Prestigious all-girls boarding school focusing on holistic education, empowerment, and academic excellence.',
    address: {
      city: 'Dehradun',
      state: 'Uttarakhand',
      pincode: '248001'
    },
    contact: {
      phone: '+91 135 2657440',
      email: 'info@welhamgirls.com',
      website: 'www.welhamgirls.com'
    },
    rating: {
      average: 4.5,
      count: 80
    },
    fees: 980000,
    students: 550,
    established: 1957,
    facilities: ['Boarding', 'Sports', 'Library', 'Arts Studio', 'Science Lab'],
    courses: ['ICSE', 'ISC', 'Science', 'Commerce', 'Arts'],
    image: '👩‍🎓',
    photos: [
      institutePhotos['20'],
      additionalPhotos[3],
      additionalPhotos[4]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '21',
    name: 'Mayo College',
    category: 'school',
    type: 'Boarding School',
    description: 'One of India\'s oldest and most prestigious boarding schools with excellent academic and sports facilities.',
    address: {
      city: 'Ajmer',
      state: 'Rajasthan',
      pincode: '305001'
    },
    contact: {
      phone: '+91 145 2661349',
      email: 'info@mayocollege.com',
      website: 'www.mayocollege.com'
    },
    rating: {
      average: 4.6,
      count: 90
    },
    fees: 1100000,
    students: 850,
    established: 1875,
    facilities: ['Boarding', 'Sports Complex', 'Equestrian', 'Swimming Pool', 'Library'],
    courses: ['CBSE', 'Science', 'Commerce', 'Arts'],
    image: '🎯',
    photos: [
      institutePhotos['21'],
      additionalPhotos[0],
      additionalPhotos[1]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '22',
    name: 'IIM Ahmedabad',
    category: 'management',
    type: 'Business School',
    description: 'Premier management institute consistently ranked as India\'s top business school with global recognition.',
    address: {
      city: 'Ahmedabad',
      state: 'Gujarat',
      pincode: '380015'
    },
    contact: {
      phone: '+91 79 66323456',
      email: 'admissions@iima.ac.in',
      website: 'www.iima.ac.in'
    },
    rating: {
      average: 4.9,
      count: 130
    },
    fees: 2500000,
    students: 1000,
    established: 1961,
    facilities: ['Library', 'Hostel', 'Executive Center', 'Research Center', 'Sports Complex'],
    courses: ['MBA', 'PGP', 'FPM', 'Executive Programs'],
    image: '📈',
    photos: [
      institutePhotos['22'],
      additionalPhotos[2],
      additionalPhotos[3]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '23',
    name: 'BITS Pilani - Goa Campus',
    category: 'engineering',
    type: 'Deemed University',
    description: 'Premier engineering campus with beautiful location and excellent academic programs in technology and sciences.',
    address: {
      city: 'Goa',
      state: 'Goa',
      pincode: '403726'
    },
    contact: {
      phone: '+91 832 2580300',
      email: 'info@bits-goa.ac.in',
      website: 'www.bits-goa.ac.in'
    },
    rating: {
      average: 4.5,
      count: 110
    },
    fees: 460000,
    students: 3000,
    established: 2004,
    facilities: ['Hostel', 'Library', 'Research Center', 'Sports Complex', 'Beach Access'],
    courses: ['B.E', 'M.Sc', 'PhD', 'Integrated Programs'],
    image: '🏖️',
    photos: [
      institutePhotos['23'],
      additionalPhotos[4],
      additionalPhotos[0]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '24',
    name: 'Lady Shri Ram College',
    category: 'college',
    type: 'Arts & Science College',
    description: 'Premier women\'s college known for academic excellence, vibrant campus life, and strong placement records.',
    address: {
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110024'
    },
    contact: {
      phone: '+91 11 26434459',
      email: 'principal@lsr.edu.in',
      website: 'www.lsr.edu.in'
    },
    rating: {
      average: 4.7,
      count: 115
    },
    fees: 42000,
    students: 2500,
    established: 1956,
    facilities: ['Library', 'Hostel', 'Sports', 'Auditorium', 'Computer Center'],
    courses: ['Economics', 'Psychology', 'Mathematics', 'Commerce', 'English'],
    image: '👑',
    photos: [
      institutePhotos['24'],
      additionalPhotos[1],
      additionalPhotos[2]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '25',
    name: 'Narayana Medical College',
    category: 'medical',
    type: 'Medical College',
    description: 'Leading private medical college with modern hospital facilities and comprehensive medical education programs.',
    address: {
      city: 'Nellore',
      state: 'Andhra Pradesh',
      pincode: '524003'
    },
    contact: {
      phone: '+91 861 2311666',
      email: 'admissions@narayanamedical.org',
      website: 'www.narayanamedical.org'
    },
    rating: {
      average: 4.3,
      count: 95
    },
    fees: 1800000,
    students: 800,
    established: 2000,
    facilities: ['Hospital', 'Library', 'Hostel', 'Research Center', 'Sports Complex'],
    courses: ['MBBS', 'MD', 'MS', 'BDS', 'Nursing'],
    image: '⚕️',
    photos: [
      institutePhotos['25'],
      additionalPhotos[3],
      additionalPhotos[4]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '26',
    name: 'DAV Public School',
    category: 'school',
    type: 'School',
    description: 'Chain of schools known for quality education, value-based learning, and excellent academic results.',
    address: {
      city: 'Chandigarh',
      state: 'Punjab',
      pincode: '160022'
    },
    contact: {
      phone: '+91 172 2741345',
      email: 'info@davchd.com',
      website: 'www.davchd.com'
    },
    rating: {
      average: 4.4,
      count: 140
    },
    fees: 60000,
    students: 3500,
    established: 1975,
    facilities: ['Library', 'Sports', 'Laboratory', 'Computer Lab', 'Auditorium'],
    courses: ['CBSE', 'Science', 'Commerce', 'Arts'],
    image: '📖',
    photos: [
      institutePhotos['26'],
      additionalPhotos[0],
      additionalPhotos[1]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '27',
    name: 'Pearl Academy',
    category: 'design',
    type: 'Design Institute',
    description: 'Leading design institute offering fashion, communication, and interior design programs with industry exposure.',
    address: {
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110016'
    },
    contact: {
      phone: '+91 11 47192700',
      email: 'admissions@pearlacademy.com',
      website: 'www.pearlacademy.com'
    },
    rating: {
      average: 4.3,
      count: 88
    },
    fees: 280000,
    students: 1200,
    established: 1993,
    facilities: ['Design Studio', 'Computer Lab', 'Library', 'Fashion Studio', 'Workshop'],
    courses: ['Fashion Design', 'Interior Design', 'Communication Design', 'Business'],
    image: '💎',
    photos: [
      institutePhotos['27'],
      additionalPhotos[2],
      additionalPhotos[3]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '28',
    name: 'Ryan International School',
    category: 'school',
    type: 'School',
    description: 'Network of schools providing quality education with focus on holistic development and global exposure.',
    address: {
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400063'
    },
    contact: {
      phone: '+91 22 26870500',
      email: 'info@ryaninternational.org',
      website: 'www.ryaninternational.org'
    },
    rating: {
      average: 4.2,
      count: 160
    },
    fees: 75000,
    students: 2800,
    established: 1976,
    facilities: ['Sports Complex', 'Library', 'Laboratory', 'Auditorium', 'Swimming Pool'],
    courses: ['CBSE', 'ICSE', 'IGCSE', 'Science', 'Commerce'],
    image: '🌐',
    photos: [
      institutePhotos['28'],
      additionalPhotos[4],
      additionalPhotos[0]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '29',
    name: 'Army Public School',
    category: 'school',
    type: 'School',
    description: 'Network of schools run by Indian Army providing quality education with discipline and national values.',
    address: {
      city: 'Delhi Cantonment',
      state: 'Delhi',
      pincode: '110010'
    },
    contact: {
      phone: '+91 11 25691329',
      email: 'apsdha@yahoo.com',
      website: 'www.apsdha.com'
    },
    rating: {
      average: 4.5,
      count: 125
    },
    fees: 45000,
    students: 3200,
    established: 1953,
    facilities: ['Sports Ground', 'Library', 'Laboratory', 'Auditorium', 'Computer Lab'],
    courses: ['CBSE', 'Science', 'Commerce', 'Arts'],
    image: '🎖️',
    photos: [
      institutePhotos['29'],
      additionalPhotos[1],
      additionalPhotos[2]
    ],
    verified: true,
    status: 'approved'
  },
  {
    _id: '30',
    name: 'Mount Litera Zee School',
    category: 'school',
    type: 'School',
    description: 'Modern school chain with innovative teaching methods and focus on 21st century skills development.',
    address: {
      city: 'Indore',
      state: 'Madhya Pradesh',
      pincode: '452001'
    },
    contact: {
      phone: '+91 731 2571300',
      email: 'info@mlzs.in',
      website: 'www.mlzs.in'
    },
    rating: {
      average: 4.1,
      count: 110
    },
    fees: 68000,
    students: 2000,
    established: 2004,
    facilities: ['Smart Classes', 'Library', 'Sports', 'Laboratory', 'Activity Center'],
    courses: ['CBSE', 'Science', 'Commerce', 'Arts'],
    image: '🏔️',
    photos: [
      institutePhotos['30'],
      additionalPhotos[3],
      additionalPhotos[4]
    ],
    verified: true,
    status: 'approved'
  }
];

export const instituteService = {
  // Get all institutes with filters
  getInstitutes: (filters = {}) => {
    console.log('Filters received:', filters);
    
    let filteredInstitutes = [...institutes];
    
    // Apply search filter
    if (filters.search && filters.search.trim() !== '') {
      const searchTerm = filters.search.toLowerCase().trim();
      filteredInstitutes = filteredInstitutes.filter(inst => {
        const nameMatch = inst.name.toLowerCase().includes(searchTerm);
        const descriptionMatch = inst.description.toLowerCase().includes(searchTerm);
        const cityMatch = inst.address.city.toLowerCase().includes(searchTerm);
        const stateMatch = inst.address.state.toLowerCase().includes(searchTerm);
        const courseMatch = inst.courses.some(course => 
          course.toLowerCase().includes(searchTerm)
        );
        
        return nameMatch || descriptionMatch || cityMatch || stateMatch || courseMatch;
      });
    }
    
    // Apply category filter
    if (filters.category && filters.category !== '') {
      filteredInstitutes = filteredInstitutes.filter(inst => 
        inst.category === filters.category
      );
    }
    
    // Apply city filter
    if (filters.city && filters.city.trim() !== '') {
      const cityTerm = filters.city.toLowerCase().trim();
      filteredInstitutes = filteredInstitutes.filter(inst => 
        inst.address.city.toLowerCase().includes(cityTerm)
      );
    }
    
    // Apply rating filter
    if (filters.minRating && filters.minRating !== '') {
      const minRating = parseFloat(filters.minRating);
      filteredInstitutes = filteredInstitutes.filter(inst => 
        inst.rating.average >= minRating
      );
    }
    
    console.log('Filtered results:', filteredInstitutes.length);
    
    return Promise.resolve({
      institutes: filteredInstitutes,
      totalPages: Math.ceil(filteredInstitutes.length / 10),
      currentPage: 1,
      total: filteredInstitutes.length
    });
  },

  // Get single institute
  getInstitute: (id) => {
    const institute = institutes.find(inst => inst._id === id);
    return Promise.resolve(institute);
  },

  // Get institutes by category
  getInstitutesByCategory: (category) => {
    const filteredInstitutes = institutes.filter(inst => inst.category === category);
    return Promise.resolve(filteredInstitutes);
  },

  // Search institutes
  searchInstitutes: (query) => {
    if (!query || query.trim() === '') {
      return Promise.resolve([]);
    }
    
    const searchTerm = query.toLowerCase().trim();
    
    const searchResults = institutes.filter(inst => {
      const nameMatch = inst.name.toLowerCase().includes(searchTerm);
      const descriptionMatch = inst.description.toLowerCase().includes(searchTerm);
      const cityMatch = inst.address.city.toLowerCase().includes(searchTerm);
      const stateMatch = inst.address.state.toLowerCase().includes(searchTerm);
      const categoryMatch = inst.category.toLowerCase().includes(searchTerm);
      const typeMatch = inst.type.toLowerCase().includes(searchTerm);
      
      // Search in courses array
      const courseMatch = inst.courses.some(course => 
        course.toLowerCase().includes(searchTerm)
      );
      
      // Search in facilities array
      const facilityMatch = inst.facilities.some(facility =>
        facility.toLowerCase().includes(searchTerm)
      );

      return nameMatch || descriptionMatch || cityMatch || stateMatch || 
             categoryMatch || typeMatch || courseMatch || facilityMatch;
    });
    
    console.log('Search query:', query);
    console.log('Search results:', searchResults.length);
    
    return Promise.resolve(searchResults);
  },

  // Get featured institutes
  getFeaturedInstitutes: () => {
    const featured = institutes.slice(0, 6);
    return Promise.resolve(featured);
  },

  // Get institutes by location
  getInstitutesByLocation: (city) => {
    const locationInstitutes = institutes.filter(inst => 
      inst.address.city.toLowerCase() === city.toLowerCase()
    );
    return Promise.resolve(locationInstitutes);
  }
};