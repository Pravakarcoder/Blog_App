import axios from "axios";

const API_BASE_URL = "https://jsonplaceholder.typicode.com";

// Create axios instance with default config
export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export interface CreatePostData {
  title: string;
  body: string;
  userId: number;
}

export interface UpdatePostData {
  title: string;
  body: string;
}

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Get local posts from localStorage
const getLocalPosts = (): Post[] => {
  const posts = localStorage.getItem("localBlogPosts");
  return posts ? JSON.parse(posts) : [];
};

// Save local posts to localStorage
const saveLocalPosts = (posts: Post[]): void => {
  localStorage.setItem("localBlogPosts", JSON.stringify(posts));
};

// Get next available ID for local posts
const getNextLocalId = (): number => {
  const localPosts = getLocalPosts();
  return localPosts.length > 0
    ? Math.max(...localPosts.map((p) => p.id)) + 1
    : 10001;
};

// Blog Post API calls
export const postsApi = {
  getAll: async () => {
    // Fetch both JSONPlaceholder posts and local posts
    const [apiResponse] = await Promise.all([
      api.get<Post[]>("/posts"),
      delay(300),
    ]);

    const apiPosts = apiResponse.data.slice(0, 20); // Limit to 20 posts from API
    const localPosts = getLocalPosts();

    // Combine and sort by ID (newest first)
    return { data: [...localPosts, ...apiPosts].sort((a, b) => b.id - a.id) };
  },

  getById: async (id: number) => {
    // Check local posts first
    const localPosts = getLocalPosts();
    const localPost = localPosts.find((p) => p.id === id);

    if (localPost) {
      await delay(200);
      return { data: localPost };
    }

    // Fallback to API
    return api.get<Post>(`/posts/${id}`);
  },

  create: async (data: CreatePostData) => {
    await delay(500);

    const localPosts = getLocalPosts();
    const newPost: Post = {
      ...data,
      id: getNextLocalId(),
    };

    localPosts.unshift(newPost);
    saveLocalPosts(localPosts);

    return { data: newPost };
  },

  update: async (id: number, data: UpdatePostData) => {
    await delay(500);

    const localPosts = getLocalPosts();
    const index = localPosts.findIndex((p) => p.id === id);

    if (index !== -1) {
      localPosts[index] = { ...localPosts[index], ...data };
      saveLocalPosts(localPosts);
      return { data: localPosts[index] };
    }

    // If not in local posts, it's from API (can't actually update)
    // Return mock updated post
    return { data: { id, userId: 1, ...data } as Post };
  },

  delete: async (id: number) => {
    await delay(300);

    const localPosts = getLocalPosts();
    const filteredPosts = localPosts.filter((p) => p.id !== id);
    saveLocalPosts(filteredPosts);

    return { data: null };
  },
};
