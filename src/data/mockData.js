const avatar = (seed) =>
  `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(seed)}`

export const currentUser = {
  name: 'Alex Rivera',
  handle: 'alexrivera',
  avatar: avatar('alexrivera'),
}

export const initialPosts = [
  {
    id: '1',
    author: 'Maya Chen',
    handle: 'mayac',
    avatar: avatar('mayac'),
    time: '2h',
    content:
      'Shipped a new dashboard for our community metrics. Small teams win when feedback loops are tight — what’s one metric you watch every week?',
    likes: 128,
    comments: 24,
    reposts: 9,
    liked: false,
  },
  {
    id: '2',
    author: 'Jordan Lee',
    handle: 'jordanlee',
    avatar: avatar('jordanlee'),
    time: '5h',
    content:
      'Hot take: the best “social” feature is still threaded comments with context. Algorithms are optional; clarity isn’t.',
    likes: 342,
    comments: 61,
    reposts: 44,
    liked: true,
  },
  {
    id: '3',
    author: 'Sam Okonkwo',
    handle: 'samok',
    avatar: avatar('samok'),
    time: '1d',
    content:
      'PingUp night mode when? 😄 Loving the calm layout on desktop — feels like a workspace, not a slot machine.',
    likes: 89,
    comments: 12,
    reposts: 3,
    liked: false,
  },
]

export const trendingTopics = [
  { tag: 'WebDesign', posts: '12.4k posts' },
  { tag: 'React', posts: '8.1k posts' },
  { tag: 'IndieHackers', posts: '5.6k posts' },
  { tag: 'PingUpTips', posts: '2.2k posts' },
]

export const whoToFollow = [
  { name: 'Riley Park', handle: 'rileyp', avatar: avatar('rileyp') },
  { name: 'Casey Morgan', handle: 'caseym', avatar: avatar('caseym') },
  { name: 'Taylor Brooks', handle: 'taylorb', avatar: avatar('taylorb') },
]
