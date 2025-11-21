import { create } from 'zustand';
import { postsApi, Post, CreatePostData, UpdatePostData } from '@/services/api';

interface BlogState {
  posts: Post[];
  currentPost: Post | null;
  isLoading: boolean;
  error: string | null;
  fetchPosts: () => Promise<void>;
  fetchPost: (id: number) => Promise<void>;
  createPost: (data: CreatePostData) => Promise<Post>;
  updatePost: (id: number, data: UpdatePostData) => Promise<Post>;
  deletePost: (id: number) => Promise<void>;
}

export const useBlogStore = create<BlogState>((set, get) => ({
  posts: [],
  currentPost: null,
  isLoading: false,
  error: null,

  fetchPosts: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await postsApi.getAll();
      set({ posts: response.data, isLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch posts', isLoading: false });
      throw error;
    }
  },

  fetchPost: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      const response = await postsApi.getById(id);
      set({ currentPost: response.data, isLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch post', isLoading: false });
      throw error;
    }
  },

  createPost: async (data: CreatePostData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await postsApi.create(data);
      set((state) => ({
        posts: [response.data, ...state.posts],
        isLoading: false,
      }));
      return response.data;
    } catch (error) {
      set({ error: 'Failed to create post', isLoading: false });
      throw error;
    }
  },

  updatePost: async (id: number, data: UpdatePostData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await postsApi.update(id, data);
      set((state) => ({
        posts: state.posts.map((post) => (post.id === id ? response.data : post)),
        currentPost: response.data,
        isLoading: false,
      }));
      return response.data;
    } catch (error) {
      set({ error: 'Failed to update post', isLoading: false });
      throw error;
    }
  },

  deletePost: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      await postsApi.delete(id);
      set((state) => ({
        posts: state.posts.filter((post) => post.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: 'Failed to delete post', isLoading: false });
      throw error;
    }
  },
}));
