import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePosts } from '@/hooks/usePosts';
import { useAuth } from '@/hooks/useAuth';
import { authService, User } from '@/services/auth';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Eye, ArrowLeft, PenSquare, Twitter, Linkedin, Github, Globe, Edit } from 'lucide-react';

export default function UserProfile() {
  const { userId } = useParams<{ userId: string }>();
  const { posts, isLoading, fetchPosts } = usePosts();
  const { currentUser } = useAuth();
  const [profileUser, setProfileUser] = useState<User | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  useEffect(() => {
    const loadProfile = async () => {
      if (userId) {
        setLoadingProfile(true);
        const user = await authService.getUserById(Number(userId));
        setProfileUser(user);
        setLoadingProfile(false);
      }
    };
    loadProfile();
  }, [userId]);

  const userPosts = posts.filter((post) => post.userId === Number(userId));
  const isOwnProfile = currentUser?.id === Number(userId);
  
  const getUserInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/blog">
            <ArrowLeft className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
            Back to Blog
          </Link>
        </Button>

        {/* User Profile Header */}
        {loadingProfile ? (
          <div className="text-center space-y-4">
            <Skeleton className="h-24 w-24 rounded-full mx-auto" />
            <Skeleton className="h-10 w-64 mx-auto" />
            <Skeleton className="h-6 w-48 mx-auto" />
          </div>
        ) : profileUser ? (
          <Card className="max-w-3xl mx-auto">
            <CardContent className="pt-4 sm:pt-6">
              <div className="flex flex-col md:flex-row gap-4 sm:gap-6">
                <Avatar className="h-20 w-20 sm:h-24 sm:w-24 mx-auto md:mx-0">
                  <AvatarImage src={profileUser.profilePicture} />
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl sm:text-3xl">
                    {getUserInitials(profileUser.name)}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 text-center md:text-left space-y-2 sm:space-y-3">
                  <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-2 sm:gap-3">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">{profileUser.name}</h1>
                    {isOwnProfile && (
                      <Button variant="outline" size="sm" asChild className="w-full sm:w-auto">
                        <Link to="/edit-profile">
                          <Edit className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                          Edit Profile
                        </Link>
                      </Button>
                    )}
                  </div>
                  
                  {profileUser.bio && (
                    <p className="text-sm sm:text-base text-muted-foreground">{profileUser.bio}</p>
                  )}
                  
                  <div className="flex items-center justify-center md:justify-start gap-1 sm:gap-2 flex-wrap">
                    <Badge variant="secondary">
                      {userPosts.length} {userPosts.length === 1 ? 'article' : 'articles'}
                    </Badge>
                    
                    {profileUser.socialLinks?.twitter && (
                      <Button variant="ghost" size="sm" asChild>
                        <a href={`https://twitter.com/${profileUser.socialLinks.twitter.replace('@', '')}`} target="_blank" rel="noopener noreferrer">
                          <Twitter className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    
                    {profileUser.socialLinks?.github && (
                      <Button variant="ghost" size="sm" asChild>
                        <a href={`https://github.com/${profileUser.socialLinks.github}`} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    
                    {profileUser.socialLinks?.linkedin && (
                      <Button variant="ghost" size="sm" asChild>
                        <a href={`https://linkedin.com/in/${profileUser.socialLinks.linkedin}`} target="_blank" rel="noopener noreferrer">
                          <Linkedin className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    
                    {profileUser.socialLinks?.website && (
                      <Button variant="ghost" size="sm" asChild>
                        <a href={profileUser.socialLinks.website} target="_blank" rel="noopener noreferrer">
                          <Globe className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold">User Not Found</h1>
            <p className="text-muted-foreground">This user does not exist</p>
          </div>
        )}

        {/* User's Posts */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Published Articles</h2>
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-48 w-full" />
              ))}
            </div>
          ) : userPosts.length === 0 ? (
            <div className="text-center py-12">
              <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-muted flex items-center justify-center">
                <PenSquare className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No articles yet</h3>
              <p className="text-muted-foreground">This user hasn't published any articles</p>
            </div>
          ) : (
            <div className="space-y-4">
              {userPosts.map((post) => (
                <Card key={post.id} className="transition-all hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-2xl">{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground line-clamp-3">{post.body}</p>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant="outline">
                      <Link to={`/blog/${post.id}`}>
                        <Eye className="mr-2 h-4 w-4" />
                        Read Full Article
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
