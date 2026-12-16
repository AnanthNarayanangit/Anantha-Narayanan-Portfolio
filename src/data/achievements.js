export const achievements = [
  {
    slug: "blaze-a-trail",
    index: "01",
    title: "Blaze-a-Trail Hackathon",
    status: "Winner",
    hasDetailPage: true,
    proof: {
      available: true,
      certificates: [],
      images: [
        {
          src: "/achievements/hackathon-win/photo-1.jpg",
          caption: "Blaze-a-Trail Hackathon — Winning Team",
        },
        {
          src: "/achievements/hackathon-win/photo-2.jpg",
          caption: "First Hackathon Win Milestone",
        },
      ],
    },
    story: {
      available: true,
      content:
        "Every developer remembers their first breakthrough, and securing my first win at the Blaze-a-Trail Hackathon remains one of the most defining milestones of my journey so far. Walking into a high-pressure environment with tight deadlines, constant debugging, and rapid prototyping pushed us to turn raw ideas into a working, impactful solution under the clock.\n\nThis victory would not have been possible without an incredible team. A huge thank you to Avinash, RS Abishek, Beryl, and Aadhijah—for the late-night brainstorming, seamless collaboration, problem-solving under pressure, and unwavering energy from the first commit to the final pitch. Building alongside teammates who bring both technical grit and shared momentum made all the difference.\n\nMore than just a trophy, this win validated my ability to build end-to-end systems rapidly and set the foundation for every project and competition I have taken on since.",
    },
  },
  {
    slug: null,
    index: "02",
    title: "3X International Certified",
    status: "Achievement",
    hasDetailPage: false,
    proof: {
      available: false,
      certificates: [],
      images: [],
    },
    story: {
      available: false,
      content: "",
    },
  },
];

export const getAchievementBySlug = (slug) =>
  achievements.find((item) => item.slug === slug);