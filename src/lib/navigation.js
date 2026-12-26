/** Main navigation. Groups with links open a mega-menu with a photograph. */
export const navigation = [
  {
    label: "About",
    href: "/about",
    intro: "A Spirit-filled parish of the Redeemed Christian Church of God, in the heart of Exeter.",
    image: "aboutStory",
    links: [
      { label: "Our story", href: "/about", description: "Who we are and what we believe" },
      { label: "Leadership", href: "/leadership", description: "Our pastors and parish team" },
      { label: "Plan your visit", href: "/contact", description: "Times, parking and what to expect" },
    ],
  },
  {
    label: "Ministries",
    href: "/ministries",
    intro: "Every ministry is open. You do not need an invitation — only an interest.",
    image: "welcome",
    links: [],
  },
  {
    label: "Media",
    href: "/sermons",
    intro: "Every service streamed live and kept for you to revisit.",
    image: "sermonThumb",
    links: [
      { label: "Watch live", href: "/live", description: "Sunday 10:00am and Wednesday 6:30pm" },
      { label: "Sermons", href: "/sermons", description: "The full message archive" },
      { label: "Gallery", href: "/gallery", description: "Life at Glory House in pictures" },
    ],
  },
  {
    label: "Events",
    href: "/events",
    intro: "Services, conventions, outreach days and the gatherings in between.",
    image: "band1",
    links: [],
  },
  {
    label: "Get involved",
    href: "/prayer",
    intro: "Pray with us, give, or find your place to serve.",
    image: "band2",
    links: [
      { label: "Prayer request", href: "/prayer", description: "Answered around the clock" },
      { label: "Give online", href: "/give", description: "Tithes, offerings and Gift Aid" },
      { label: "Join a ministry", href: "/ministries", description: "Find your people" },
    ],
  },
];
