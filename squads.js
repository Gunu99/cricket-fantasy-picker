/* Plain name lists only. Role: WK / BAT / AR / BOWL. Credits are rough fan estimates (editable in the app).
   Squads are approximate and may be out of date: users can edit, add and remove players. */
window.SQUADS = [
  { id: "ind", name: "India", short: "IND", group: "International", players: [
    "Rohit Sharma|BAT|9.5", "Virat Kohli|BAT|10.5", "Shubman Gill|BAT|10", "Yashasvi Jaiswal|BAT|9.5",
    "Shreyas Iyer|BAT|9", "Suryakumar Yadav|BAT|9.5", "Tilak Varma|BAT|8.5", "Rinku Singh|BAT|8",
    "KL Rahul|WK|9.5", "Rishabh Pant|WK|9.5", "Sanju Samson|WK|9", "Ishan Kishan|WK|8.5", "Dhruv Jurel|WK|8",
    "Hardik Pandya|AR|10", "Ravindra Jadeja|AR|9.5", "Axar Patel|AR|9", "Washington Sundar|AR|8.5",
    "Shivam Dube|AR|8.5", "Nitish Kumar Reddy|AR|8", "Abhishek Sharma|AR|8.5",
    "Jasprit Bumrah|BOWL|10", "Mohammed Siraj|BOWL|9", "Arshdeep Singh|BOWL|9", "Kuldeep Yadav|BOWL|9",
    "Varun Chakravarthy|BOWL|8.5", "Mohammed Shami|BOWL|8.5", "Harshit Rana|BOWL|8", "Prasidh Krishna|BOWL|8", "Ravi Bishnoi|BOWL|8"
  ]},
  { id: "aus", name: "Australia", short: "AUS", group: "International", players: [
    "Travis Head|BAT|10", "Steve Smith|BAT|9.5", "Marnus Labuschagne|BAT|8.5", "Usman Khawaja|BAT|8.5", "Jake Fraser-McGurk|BAT|8",
    "Alex Carey|WK|8.5", "Josh Inglis|WK|8.5",
    "Mitchell Marsh|AR|9.5", "Glenn Maxwell|AR|9", "Cameron Green|AR|9", "Marcus Stoinis|AR|8.5",
    "Pat Cummins|BOWL|9.5", "Mitchell Starc|BOWL|9.5", "Josh Hazlewood|BOWL|9", "Adam Zampa|BOWL|8.5", "Nathan Lyon|BOWL|8.5", "Xavier Bartlett|BOWL|8"
  ]},
  { id: "eng", name: "England", short: "ENG", group: "International", players: [
    "Joe Root|BAT|10", "Harry Brook|BAT|9.5", "Ben Duckett|BAT|9", "Zak Crawley|BAT|8.5",
    "Jos Buttler|WK|9.5", "Phil Salt|WK|9", "Jamie Smith|WK|8.5",
    "Ben Stokes|AR|10", "Liam Livingstone|AR|8.5", "Will Jacks|AR|8.5", "Sam Curran|AR|8.5", "Jacob Bethell|AR|8",
    "Jofra Archer|BOWL|9", "Mark Wood|BOWL|8.5", "Adil Rashid|BOWL|8.5", "Brydon Carse|BOWL|8", "Gus Atkinson|BOWL|8"
  ]},
  { id: "pak", name: "Pakistan", short: "PAK", group: "International", players: [
    "Babar Azam|BAT|10", "Fakhar Zaman|BAT|8.5", "Saim Ayub|BAT|8.5", "Abdullah Shafique|BAT|8", "Saud Shakeel|BAT|8",
    "Mohammad Rizwan|WK|9.5", "Usman Khan|WK|8",
    "Salman Ali Agha|AR|8.5", "Shadab Khan|AR|8.5", "Mohammad Nawaz|AR|8", "Faheem Ashraf|AR|8",
    "Shaheen Afridi|BOWL|9.5", "Naseem Shah|BOWL|8.5", "Haris Rauf|BOWL|8.5", "Abrar Ahmed|BOWL|8.5", "Hasan Ali|BOWL|8"
  ]},
  { id: "sa", name: "South Africa", short: "SA", group: "International", players: [
    "Aiden Markram|BAT|9", "Temba Bavuma|BAT|8.5", "Tristan Stubbs|BAT|8.5", "David Miller|BAT|8.5", "Dewald Brevis|BAT|8",
    "Quinton de Kock|WK|9", "Heinrich Klaasen|WK|9.5", "Ryan Rickelton|WK|8.5",
    "Marco Jansen|AR|9", "Wiaan Mulder|AR|8.5", "Corbin Bosch|AR|8",
    "Kagiso Rabada|BOWL|9.5", "Anrich Nortje|BOWL|8.5", "Keshav Maharaj|BOWL|8.5", "Lungi Ngidi|BOWL|8.5", "Tabraiz Shamsi|BOWL|8", "Gerald Coetzee|BOWL|8"
  ]},
  { id: "nz", name: "New Zealand", short: "NZ", group: "International", players: [
    "Kane Williamson|BAT|9.5", "Daryl Mitchell|BAT|9", "Finn Allen|BAT|8.5", "Will Young|BAT|8", "Glenn Phillips|BAT|8.5",
    "Devon Conway|WK|9", "Tom Latham|WK|8.5", "Tim Seifert|WK|8",
    "Rachin Ravindra|AR|9", "Mitchell Santner|AR|8.5", "Michael Bracewell|AR|8",
    "Trent Boult|BOWL|9", "Matt Henry|BOWL|9", "Lockie Ferguson|BOWL|8.5", "Kyle Jamieson|BOWL|8.5", "Ish Sodhi|BOWL|8", "Jacob Duffy|BOWL|8"
  ]},
  { id: "csk", name: "Chennai Super Kings", short: "CSK", group: "IPL", players: [
    "Ruturaj Gaikwad|BAT|9", "Devon Conway|BAT|8.5", "Rahul Tripathi|BAT|8", "Dewald Brevis|BAT|8",
    "MS Dhoni|WK|9",
    "Shivam Dube|AR|8.5", "Ravindra Jadeja|AR|9", "Sam Curran|AR|8.5", "Ravichandran Ashwin|AR|8.5", "Rachin Ravindra|AR|8.5",
    "Matheesha Pathirana|BOWL|8.5", "Noor Ahmad|BOWL|8.5", "Khaleel Ahmed|BOWL|8", "Anshul Kamboj|BOWL|7.5"
  ]},
  { id: "mi", name: "Mumbai Indians", short: "MI", group: "IPL", players: [
    "Rohit Sharma|BAT|9.5", "Suryakumar Yadav|BAT|9.5", "Tilak Varma|BAT|8.5",
    "Ryan Rickelton|WK|8.5", "Robin Minz|WK|7.5",
    "Hardik Pandya|AR|9.5", "Will Jacks|AR|8.5", "Corbin Bosch|AR|8", "Naman Dhir|AR|7.5", "Mitchell Santner|AR|8",
    "Jasprit Bumrah|BOWL|10", "Trent Boult|BOWL|9", "Deepak Chahar|BOWL|8.5", "Ashwani Kumar|BOWL|7.5", "Karn Sharma|BOWL|7.5"
  ]},
  { id: "rcb", name: "Royal Challengers Bengaluru", short: "RCB", group: "IPL", players: [
    "Virat Kohli|BAT|10", "Rajat Patidar|BAT|8.5", "Devdutt Padikkal|BAT|8", "Tim David|BAT|8.5",
    "Phil Salt|WK|9", "Jitesh Sharma|WK|8.5",
    "Liam Livingstone|AR|8.5", "Krunal Pandya|AR|8.5", "Romario Shepherd|AR|8", "Jacob Bethell|AR|8",
    "Josh Hazlewood|BOWL|9", "Bhuvneshwar Kumar|BOWL|8.5", "Yash Dayal|BOWL|8", "Suyash Sharma|BOWL|7.5", "Rasikh Salam|BOWL|7.5"
  ]},
  { id: "kkr", name: "Kolkata Knight Riders", short: "KKR", group: "IPL", players: [
    "Ajinkya Rahane|BAT|8.5", "Rinku Singh|BAT|8.5", "Angkrish Raghuvanshi|BAT|8", "Manish Pandey|BAT|7.5",
    "Quinton de Kock|WK|9", "Rahmanullah Gurbaz|WK|8",
    "Sunil Narine|AR|9", "Andre Russell|AR|9", "Venkatesh Iyer|AR|8.5", "Ramandeep Singh|AR|7.5",
    "Varun Chakravarthy|BOWL|8.5", "Harshit Rana|BOWL|8", "Anrich Nortje|BOWL|8", "Vaibhav Arora|BOWL|7.5", "Spencer Johnson|BOWL|7.5"
  ]},
  { id: "srh", name: "Sunrisers Hyderabad", short: "SRH", group: "IPL", players: [
    "Travis Head|BAT|10", "Aniket Verma|BAT|7.5", "Abhinav Manohar|BAT|7.5",
    "Heinrich Klaasen|WK|9.5", "Ishan Kishan|WK|8.5",
    "Abhishek Sharma|AR|9", "Nitish Kumar Reddy|AR|8.5", "Kamindu Mendis|AR|8",
    "Pat Cummins|BOWL|9", "Mohammed Shami|BOWL|8.5", "Harshal Patel|BOWL|8", "Adam Zampa|BOWL|8", "Jaydev Unadkat|BOWL|7.5", "Rahul Chahar|BOWL|7.5", "Simarjeet Singh|BOWL|7.5"
  ]},
  { id: "rr", name: "Rajasthan Royals", short: "RR", group: "IPL", players: [
    "Yashasvi Jaiswal|BAT|9.5", "Riyan Parag|BAT|8.5", "Shimron Hetmyer|BAT|8.5", "Nitish Rana|BAT|8", "Vaibhav Suryavanshi|BAT|8", "Shubham Dubey|BAT|7.5",
    "Sanju Samson|WK|9.5", "Dhruv Jurel|WK|8",
    "Wanindu Hasaranga|AR|8.5",
    "Jofra Archer|BOWL|9", "Sandeep Sharma|BOWL|8", "Maheesh Theekshana|BOWL|8", "Tushar Deshpande|BOWL|7.5", "Akash Madhwal|BOWL|7.5", "Kumar Kartikeya|BOWL|7.5"
  ]}
];
