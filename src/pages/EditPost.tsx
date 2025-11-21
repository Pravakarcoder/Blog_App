import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { usePosts } from '@/hooks/usePosts';
import { BlogForm } from '@/components/blog/BlogForm';
import { PostFormData } from '@/lib/validations';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function EditPost() {
  const { id } = useParams<{ id: string }>();
  const { currentPost, isLoading, fetchPost, updatePost } = usePosts();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      fetchPost(Number(id));
    }
  }, [id, fetchPost]);

  const handleSubmit = async (data: PostFormData) => {
    try {
      if (id) {
        await updatePost(Number(id), {
          title: data.title,
          body: data.body,
        });
        toast.success('Post updated successfully!');
        navigate('/dashboard');
      }
    } catch (error) {
      toast.error('Failed to update post');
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
        {isLoading || !currentPost ? (
          <Skeleton className="h-96 w-full" />
        ) : (
          <BlogForm
            initialData={{ title: currentPost.title, body: currentPost.body }}
            onSubmit={handleSubmit}
            submitLabel="Update Post"
          />
        )}
      </div>
    </div>
  );
}
