export type Review = {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  source?: string;
};

export const initialReviews: Review[] = [
  {
    id: "r1",
    name: "Sarah Al-Balushi",
    rating: 5,
    text: "Absolutely loved the traditional Omani breakfast here! The karak tea was perfect, and the atmosphere is so cozy and authentic. A must-visit in Muscat!",
    date: "2025-09-12",
    source: "Google",
  },
  {
    id: "r2",
    name: "Ahmed Al-Rashdi",
    rating: 5,
    text: "Best harees and shuwa in Muscat. The staff are very welcoming, and the heritage-inspired interior makes you feel right at home. Highly recommend!",
    date: "2025-08-28",
    source: "TripAdvisor",
  },
  {
    id: "r3",
    name: "Emily Watson",
    rating: 4,
    text: "Wonderful experience as a tourist. The luqaimat and Omani halwa were divine. The only reason for 4 stars is it can get quite busy at brunch time.",
    date: "2025-08-15",
    source: "Google",
  },
  {
    id: "r4",
    name: "Mohammed Al-Kindi",
    rating: 5,
    text: "Great coffee, great desserts, and a fantastic tea selection. The karak here is the best I've had. The place has such a warm, historic feel.",
    date: "2025-07-30",
    source: "Google",
  },
  {
    id: "r5",
    name: "Fatima Al-Harthi",
    rating: 5,
    text: "We had a family dinner and everything was exceptional — from the meshakek to the kunafa. The service was attentive and the prices very reasonable.",
    date: "2025-07-22",
    source: "Instagram",
  },
  {
    id: "r6",
    name: "James Carter",
    rating: 4,
    text: "A hidden gem in Muscat. The ambiance is romantic yet casual. Perfect spot for dates or quiet evenings. The Omani kahwa was authentic and delicious.",
    date: "2025-07-10",
    source: "Google",
  },
  {
    id: "r7",
    name: "Noor Al-Siyabi",
    rating: 5,
    text: "Trendy yet traditional — Dukanah captures the soul of Omani hospitality. Every dish is prepared with care. The breakfast platter is a must!",
    date: "2025-06-18",
    source: "Google",
  },
  {
    id: "r8",
    name: "Priya Sharma",
    rating: 5,
    text: "Visited during my trip to Oman and this was the highlight of my food tour. The sambosas were crispy and flavorful, and the mint lemonade so refreshing!",
    date: "2025-06-05",
    source: "TripAdvisor",
  },
];
