import { useNavigate } from 'react-router-dom';
import { usePosts } from '@/hooks/usePosts';
import { useAuth } from '@/hooks/useAuth';
import { BlogForm } from '@/components/blog/BlogForm';
import { PostFormData } from '@/lib/validations';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CreatePost() {
  const { createPost } = usePosts();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (data: PostFormData) => {
    try {
      await createPost({
        title: data.title,
        body: data.body,
        userId: user?.id || 1,
      });
      toast.success('Post created successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Failed to create post');
      throw error;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 sm:px-6 py-6 sm:py-8 max-w-3xl">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-4 sm:mb-6">
          <ArrowLeft className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
          Back
        </Button>
        <BlogForm onSubmit={handleSubmit} submitLabel="Create Post" />
      </div>
    </div>
  );
}
