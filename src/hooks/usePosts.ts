import { useBlogStore } from '@/store/blogStore';
import { CreatePostData, UpdatePostData } from '@/services/api';

export const usePosts = () => {
  const { posts, currentPost, isLoading, error, fetchPosts, fetchPost, createPost, updatePost, deletePost } = useBlogStore();

  return {
    posts,
    currentPost,
    isLoading,
    error,
    fetchPosts,
    fetchPost,
    createPost: async (data: CreatePostData) => {
      return await createPost(data);
    },
    updatePost: async (id: number, data: UpdatePostData) => {
      return await updatePost(id, data);
    },
    deletePost: async (id: number) => {
      await deletePost(id);
    },
  };
};
