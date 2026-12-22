const blogs = [
  {
    id: "understanding-through-failures",
    title: "Understanding Doesn't Start With Courses. It Starts When Things Break.",
    date: "24/05/2026",
    source: "thoughts_of_linga",
    thoughtOrigin: "Software Engineering",
    trigger:
      "Building full-stack systems and observing failures, contract drift, debugging challenges, and AI-assisted development workflows.",
    principle: "Theory introduces systems. Failures reveal them.",
    applicableTo: [
      "Backend APIs",
      "Full Stack Applications",
      "AI Systems",
      "Production Software",
      "Distributed Systems"
    ],
    externalUrl:
      "https://thoughts-of-linga.hashnode.dev/understanding-through-failures"
  },
  {
    id: "from-a-300-hour-requirement-to-an-infosys-springboard-internship-shortlist",
    title: "From a 300+ Hour Requirement to an Infosys Springboard Internship Shortlist",
    date: "29/05/2026",
    source: "thoughts_of_linga",
    thoughtOrigin: "Learning & Career Development",
    trigger:
      "Facing a 300+ hour learning requirement, academic constraints, deadlines, uncertainty, and a demanding internship learning path.",
    principle:
      "Effort creates possibilities, even when outcomes remain uncertain.",
    applicableTo: [
      "Learning Programs",
      "Certification Journeys",
      "Career Development",
      "Research Projects",
      "Long-Term Goals"
    ],
    externalUrl:
      "https://thoughts-of-linga.hashnode.dev/from-a-300-hour-requirement-to-an-infosys-springboard-internship-shortlist"
  },
  {
    id: "between-fear-and-blind-trust-ai-adoption",
    title: "Between Fear and Blind Trust: The Two Extremes of AI Adoption",
    date: "30/05/2026",
    source: "thoughts_of_linga",
    thoughtOrigin: "AI-Assisted Development",
    trigger:
      "Observing two extreme reactions to AI adoption: fear of replacement and blind dependence on generated output.",
    principle:
      "Use AI aggressively, but never outsource responsibility.",
    applicableTo: [
      "AI Systems",
      "Software Engineering",
      "Startup Products",
      "Enterprise Applications",
      "Developer Tools"
    ],
    externalUrl:
      "https://thoughts-of-linga.hashnode.dev/between-fear-and-blind-trust-the-two-extremes-of-ai-adoption"
  },
  {
    id: "my-code-worked-the-logic-did-not",
    title: "My Code Worked. The Logic Didn't.",
    date: "31/05/2026",
    source: "thoughts_of_linga",
    thoughtOrigin: "Software Engineering",
    trigger:
      "Modifying an OpenAI embeddings function from a single-input workflow to a multiple-input workflow without initially reconsidering the output contract.",
    principle:
      "Successful execution does not guarantee requirement satisfaction.",
    applicableTo: [
      "Backend APIs",
      "Frontend Applications",
      "Database Systems",
      "Cloud Systems",
      "AI Systems"
    ],
    externalUrl:
      "https://thoughts-of-linga.hashnode.dev/my-code-worked-the-logic-did-not"
  },
  {
    id: "stop-buying-internships-start-becoming-internship-ready",
    title: "Stop Buying Internships. Start Becoming Internship-Ready.",
    date: "31/05/2026",
    source: "thoughts_of_linga",
    thoughtOrigin: "Internships & Career Development",
    trigger:
      "Observing the confusion between genuine internship opportunities and training programs marketed as internships.",
    principle:
      "Trust should be earned through capability, not purchased through enrollment.",
    applicableTo: [
      "Internships",
      "Hiring",
      "Professional Reputation",
      "Consulting",
      "Open Source Contributions"
    ],
    externalUrl:
      "https://thoughts-of-linga.hashnode.dev/stop-buying-internships-start-becoming-internship-ready"
  },
  {
    id: "how-i-learned-that-internships-are-earned-not-bought",
    title: "How I Learned That Internships Are Earned, Not Bought",
    date: "31/05/2026",
    source: "thoughts_of_linga",
    thoughtOrigin: "Internships & Capability",
    trigger:
      "Experiencing opportunities built on trust, capability, consistency, and demonstrated effort rather than enrollment fees.",
    principle:
      "Capability attracts opportunities.",
    applicableTo: [
      "Internships",
      "Career Growth",
      "Professional Networking",
      "Leadership Opportunities",
      "Technical Communities"
    ],
    externalUrl:
      "https://thoughts-of-linga.hashnode.dev/how-i-learned-that-internships-are-earned-not-bought"
  },
  {
    id: "software-engineering-is-more-like-batting-than-coding",
    title: "Software Engineering Is More Like Batting Than Coding",
    date: "05/06/2026",
    source: "thoughts_of_linga",
    thoughtOrigin: "Software Engineering & Systems Thinking",
    trigger:
      "Reflecting on cricket, particularly how batters and bowlers observe patterns, anticipate situations, adapt, and make decisions under uncertainty.",
    principle:
      "Engineering is not merely execution. It is the ability to read situations, anticipate possibilities, and make appropriate decisions.",
    applicableTo: [
      "Software Engineering",
      "System Design",
      "Software Architecture",
      "Production Systems",
      "Decision-Making"
    ],
    externalUrl:
      "https://thoughts-of-linga.hashnode.dev/software-engineering-is-more-like-batting-than-coding"
  },
  {
    id: "day-365-a-year-of-learning-unlearning-and-becoming",
    title: "Day 365: A Year of Learning, Unlearning, and Becoming",
    date: "17/06/2026",
    source: "thoughts_of_linga",
    thoughtOrigin: "Learning & Personal Development",
    trigger:
      "Reflecting on a year of consistent learning, technical exploration, failures, teaching, community experiences, and changing approaches to understanding technology.",
    principle:
      "Progress is not measured only by completed courses or achievements. It is also reflected in how understanding and thinking evolve.",
    applicableTo: [
      "Continuous Learning",
      "Engineering Education",
      "Career Development",
      "Technical Communities",
      "Personal Growth"
    ],
    externalUrl:
      "https://thoughts-of-linga.hashnode.dev/day-365-a-year-of-learning-unlearning-and-becoming"
  },
  {
    id: "before-learning-data-structures-and-algorithms-i-wanted-to-know-one-thing",
    title: "Before Learning Data Structures and Algorithms, I Wanted to Know One Thing.",
    date: "29/06/2026",
    source: "thoughts_of_linga",
    thoughtOrigin: "Computer Science Fundamentals",
    trigger:
      "Beginning the Data Structures and Algorithms journey and questioning why software companies place importance on DSA before diving into implementation details.",
    principle:
      "DSA is fundamentally about organizing and processing data efficiently to build scalable, resource-conscious software, not about memorizing interview patterns.",
    applicableTo: [
      "Software Engineering",
      "System Design",
      "Backend Development",
      "Technical Interviews",
      "Computer Science Education"
    ],
    externalUrl:
      "https://thoughts-of-linga.hashnode.dev/before-learning-data-structures-and-algorithms-i-wanted-to-know-one-thing"
  },
  {
    id: "accepted-isnt-the-end-of-learning",
    title: "Accepted Isn't the End of Learning",
    date: "23/07/2026",
    source: "thoughts_of_linga",
    thoughtOrigin: "DSA & Code Review",
    trigger:
      "Comparing two accepted solutions to the same LeetCode problem and realizing that identical correctness and complexity can still conceal different levels of implementation quality.",
    principle:
      "An accepted solution confirms correctness against test cases, not that the learning or optimization process is complete.",
    applicableTo: [
      "Data Structures and Algorithms",
      "Code Review",
      "Algorithm Optimization",
      "Problem Solving",
      "Software Engineering"
    ],
    externalUrl:
      "https://thoughts-of-linga.hashnode.dev/accepted-isn-t-the-end-of-learning"
  },
  {
    id: "i-used-to-think-accepted-meant-i-was-done-learning",
    title: "I Used to Think \"Accepted\" Meant I Was Done Learning",
    date: "07/08/2026",
    source: "thoughts_of_linga",
    thoughtOrigin: "DSA & Problem Solving",
    trigger:
      "Solving the Matrix Diagonal Sum problem and discovering a more thoughtful way to prevent duplicate processing after reviewing another accepted solution.",
    principle:
      "Passing test cases is not the end of learning. Reviewing alternative solutions reveals better ways to reason about problems.",
    applicableTo: [
      "Data Structures and Algorithms",
      "Algorithm Design",
      "Code Review",
      "Problem Solving",
      "Continuous Learning"
    ],
    externalUrl:
      "https://thoughts-of-linga.hashnode.dev/i-used-to-think-accepted-meant-i-was-done-learning"
  },
  {
    id: "i-didnt-solve-todays-hard-leetcode-problem-yet-it-taught-me-what-dsa-really-is",
    title: "I Didn't Solve Today's Hard LeetCode Problem. Yet It Taught Me What DSA Really Is.",
    date: "07/08/2026",
    source: "thoughts_of_linga",
    thoughtOrigin: "DSA & Engineering Thinking",
    trigger:
      "Encountering a difficult LeetCode problem that required unfamiliar concepts and questioning whether copying an accepted solution would actually develop problem-solving ability.",
    principle:
      "The thinking that produces an algorithm matters more than simply reproducing its implementation.",
    applicableTo: [
      "Data Structures and Algorithms",
      "Algorithmic Thinking",
      "Problem Solving",
      "Computer Science Education",
      "Engineering Mindset"
    ],
    externalUrl:
      "https://thoughts-of-linga.hashnode.dev/i-didn-t-solve-today-s-hard-leetcode-problem-yet-it-taught-me-what-dsa-really-is"
  },
  {
    id: "software-engineering-is-more-about-judgment-than-writing-code",
    title: "Software Engineering Is More About Judgment Than Writing Code: What Cricket Taught Me About Engineering",
    date: "22/12/2026",
    source: "thoughts_of_linga",
    thoughtOrigin: "Software Engineering & Engineering Judgment",
    trigger:
      "Connecting cricket's batter-bowler decision-making, pattern recognition, anticipation, and adaptation with engineering decisions about architecture, databases, security, production systems, and AI-assisted development.",
    principle:
      "Capability tells us what we can do. Engineering judgment helps us decide what we should do.",
    applicableTo: [
      "Software Engineering",
      "AI-Assisted Development",
      "Software Architecture",
      "Database Design",
      "Application Security",
      "Production Systems",
      "Engineering Decision-Making"
    ],
    externalUrl:
      "https://thoughts-of-linga.hashnode.dev/software-engineering-is-more-about-judgment-than-writing-code-what-cricket-taught-me-about-engineering"
  }
];

export default blogs;