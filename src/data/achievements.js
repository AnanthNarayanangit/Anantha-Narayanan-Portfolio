export const achievements = [
  {
    slug: "blaze-a-trail",
    index: "01",
    title: "Blaze-a-Trail Hackathon",
    status: "Winner",
    hasDetailPage: true,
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
