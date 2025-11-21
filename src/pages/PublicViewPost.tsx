import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { usePosts } from '@/hooks/usePosts';
import { authService, User as UserType } from '@/services/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowLeft, User } from 'lucide-react';

export default function PublicViewPost() {
  const { id } = useParams<{ id: string }>();
  const { currentPost, isLoading, fetchPost } = usePosts();
  const navigate = useNavigate();
  const [author, setAuthor] = useState<UserType | null>(null);

  useEffect(() => {
    if (id) {
      fetchPost(Number(id));
    }
  }, [id, fetchPost]);

  useEffect(() => {
    const loadAuthor = async () => {
      if (currentPost) {
        const user = await authService.getUserById(currentPost.userId);
        setAuthor(user);
      }
    };
    loadAuthor();
  }, [currentPost]);

  const getUserInitials = (user: UserType) => {
    return user.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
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
      <div className="container px-4 sm:px-6 py-6 sm:py-8 max-w-4xl space-y-4 sm:space-y-6">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
          Back
        </Button>

        <Card>
          <CardHeader className="space-y-3 sm:space-y-4">
            {author && (
              <Link
                to={`/user/${currentPost.userId}`}
                className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity w-fit"
              >
                <Avatar className="h-10 w-10 sm:h-12 sm:w-12">
                  <AvatarImage src={author.profilePicture} />
                  <AvatarFallback className="bg-primary text-primary-foreground text-sm sm:text-base">
                    {getUserInitials(author)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm sm:text-base font-medium">{author.name}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">Author</p>
                </div>
              </Link>
            )}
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

        {/* More from this author */}
        {author && (
          <div className="pt-8">
            <Button asChild variant="outline">
              <Link to={`/user/${currentPost.userId}`}>
                <User className="mr-2 h-4 w-4" />
                View More from {author.name}
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
