import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePosts } from '@/hooks/usePosts';
import { authService, User } from '@/services/auth';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Search, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { Post } from '@/services/api';

const POSTS_PER_PAGE = 9;

export default function PublicBlog() {
  const { posts, isLoading, fetchPosts } = usePosts();
  const [searchQuery, setSearchQuery] = useState('');
  const [userCache, setUserCache] = useState<Record<number, User>>({});
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // Load user data for all unique authors
  useEffect(() => {
    const loadUsers = async () => {
      const uniqueUserIds = [...new Set(posts.map(p => p.userId))];
      const newUserCache: Record<number, User> = { ...userCache };
      
      for (const userId of uniqueUserIds) {
        if (!newUserCache[userId]) {
          const user = await authService.getUserById(userId);
          if (user) {
            newUserCache[userId] = user;
          }
        }
      }
      
      setUserCache(newUserCache);
    };
    
    if (posts.length > 0) {
      loadUsers();
    }
  }, [posts]);

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.body.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination logic
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const endIndex = startIndex + POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

  // Reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const getUser = (userId: number): User => {
    return userCache[userId] || { id: userId, name: `User ${userId}`, email: `user${userId}@example.com` };
  };

  const getUserInitials = (user: User) => {
    return user.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="text-center space-y-3 sm:space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">Discover Stories</h1>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto px-4">
            Explore amazing content from our community of writers
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-2xl mx-auto px-4 sm:px-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Posts Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-7xl mx-auto">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-64 w-full" />
              </div>
            ))}
          </div>
        ) : paginatedPosts.length === 0 ? (
          <div className="text-center py-12">
            <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-muted flex items-center justify-center">
              <Search className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No posts found</h3>
            <p className="text-muted-foreground">Try a different search term</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-7xl mx-auto">
              {paginatedPosts.map((post) => {
              const author = getUser(post.userId);
              return (
                <Card key={post.id} className="h-full flex flex-col transition-all hover:shadow-lg hover:scale-[1.02]">
                  <CardHeader className="space-y-4">
                    <Link
                      to={`/user/${post.userId}`}
                      className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                    >
                      <Avatar>
                        <AvatarImage src={author.profilePicture} />
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {getUserInitials(author)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{author.name}</p>
                        <p className="text-xs text-muted-foreground">Author</p>
                      </div>
                    </Link>
                    <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                  </CardHeader>
                <CardContent className="flex-1">
                  <div 
                    className="text-muted-foreground line-clamp-4 prose prose-sm dark:prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: post.body }}
                  />
                </CardContent>
                <CardFooter>
                  <Button asChild variant="outline" className="w-full">
                    <Link to={`/blog/${post.id}`}>
                      <Eye className="mr-2 h-4 w-4" />
                      Read Article
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mt-6 sm:mt-8 px-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="w-full sm:w-auto"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="ml-1">Previous</span>
              </Button>
              
              <div className="flex items-center gap-1 overflow-x-auto max-w-full pb-2 sm:pb-0">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className="min-w-[36px] sm:min-w-[40px] flex-shrink-0"
                  >
                    {page}
                  </Button>
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="w-full sm:w-auto"
              >
                <span className="mr-1">Next</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}
          </>
        )}
      </div>
    </div>
  );
}
