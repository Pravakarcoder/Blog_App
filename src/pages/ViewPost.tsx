import { useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { usePosts } from '@/hooks/usePosts';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function ViewPost() {
  const { id } = useParams<{ id: string }>();
  const { currentPost, isLoading, fetchPost, deletePost } = usePosts();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      fetchPost(Number(id));
    }
  }, [id, fetchPost]);

  const handleDelete = async () => {
    try {
      if (id) {
        await deletePost(Number(id));
        toast.success('Post deleted successfully');
        navigate('/dashboard');
      }
    } catch (error) {
      toast.error('Failed to delete post');
    }
  };

  if (isLoading || !currentPost) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-8 max-w-4xl">
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 sm:px-6 py-6 sm:py-8 max-w-4xl">
        <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
            <ArrowLeft className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
            Back
          </Button>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button asChild variant="outline" size="sm" className="flex-1 sm:flex-none">
              <Link to={`/edit/${id}`}>
                <Edit className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                Edit
              </Link>
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm" className="flex-1 sm:flex-none">
                  <Trash2 className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your blog post.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl sm:text-3xl lg:text-4xl leading-tight">{currentPost.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm sm:prose-base prose-gray dark:prose-invert max-w-none">
              <div 
                className="text-foreground leading-relaxed text-base sm:text-lg"
                dangerouslySetInnerHTML={{ __html: currentPost.body }}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
