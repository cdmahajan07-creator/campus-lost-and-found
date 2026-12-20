export const CATEGORIES = [
  { name: 'Electronics', icon: '🎧' }, { name: 'ID & Cards', icon: '🪪' },
  { name: 'Books & Notes', icon: '📚' }, { name: 'Bags', icon: '🎒' },
  { name: 'Keys', icon: '🔑' }, { name: 'Clothing', icon: '🧥' },
  { name: 'Accessories', icon: '⌚' }, { name: 'Other', icon: '📦' },
]
export const iconFor = (c) => CATEGORIES.find((x) => x.name === c)?.icon ?? '📦'

export const LOCATIONS = ['Central Library', 'Canteen', 'Main Building', 'Block B Labs', 'Sports Ground', 'Auditorium', 'Hostel Gate', 'Bus Stop']

export const SAMPLE_ITEMS = [
  { id: 1, type: 'lost', name: 'Sony WH-1000XM4 headphones', category: 'Electronics', location: 'Central Library', date: '2026-12-17', description: 'Black over-ear headphones in a grey hard case. Left it on the third-floor reading desk near the window. A small sticker of a cat is on the case.', reporter: 'Aarav Kulkarni', email: 'aarav.kulkarni@campus.edu', phone: '+91 98220 41873', image: null },
  { id: 2, type: 'found', name: 'Student ID card (Third Year)', category: 'ID & Cards', location: 'Canteen', date: '2026-12-18', description: 'Found near the juice counter. Name starts with "Sne…". Handed over to the canteen manager as well, but happy to give it back directly.', reporter: 'Rohan Deshmukh', email: 'rohan.d@campus.edu', phone: '+91 98900 12345', image: null },
  { id: 3, type: 'lost', name: 'Blue Casio scientific calculator', category: 'Electronics', location: 'Block B Labs', date: '2026-12-16', description: 'Casio fx-991EX with my initials "PM" scratched on the back. Probably left in Lab 3 after the VLSI practical.', reporter: 'Priya Mehta', email: 'priya.mehta@campus.edu', phone: '+91 97654 33210', image: null },
  { id: 4, type: 'found', name: 'Black Wildcraft backpack', category: 'Bags', location: 'Bus Stop', date: '2026-12-19', description: 'Left on the bench at the campus bus stop. Contains notebooks and a water bottle. No ID inside. Describe a few of the contents to claim it.', reporter: 'Sanket Joshi', email: 'sanket.joshi@campus.edu', phone: '+91 99211 87654', image: null },
  { id: 5, type: 'lost', name: 'Hostel room key with red tag', category: 'Keys', location: 'Hostel Gate', date: '2026-12-19', description: 'Single brass key on a red keychain with room number 214. Lost between the hostel gate and the mess.', reporter: 'Kunal Pawar', email: 'kunal.pawar@campus.edu', phone: '+91 98500 76543', image: null },
  { id: 6, type: 'found', name: 'Digital Electronics textbook', category: 'Books & Notes', location: 'Auditorium', date: '2026-12-15', description: 'Morris Mano, 5th edition, with handwritten notes inside the front cover. Found on a seat after the guest lecture.', reporter: 'Isha Kamat', email: 'isha.kamat@campus.edu', phone: '+91 98765 09876', image: null },
  { id: 7, type: 'lost', name: 'Grey hooded jacket', category: 'Clothing', location: 'Sports Ground', date: '2026-12-14', description: 'Plain grey Decathlon hoodie, size M. Left on the bleachers after cricket practice.', reporter: 'Vedant Shinde', email: 'vedant.shinde@campus.edu', phone: '+91 97300 55512', image: null },
  { id: 8, type: 'found', name: 'Silver wrist watch', category: 'Accessories', location: 'Main Building', date: '2026-12-18', description: 'Analog watch with a steel strap, found in the washroom on the ground floor. Deposited with the security desk.', reporter: 'Meera Phadke', email: 'meera.phadke@campus.edu', phone: '+91 98230 66778', image: null },
  { id: 9, type: 'lost', name: 'Samsung Galaxy earbuds case', category: 'Electronics', location: 'Canteen', date: '2026-12-13', description: 'White charging case with a green silicone cover. The earbuds were inside.', reporter: 'Tanvi Gokhale', email: 'tanvi.gokhale@campus.edu', phone: '+91 99600 22143', image: null },
]
