import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { usePosts } from '@/hooks/usePosts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { PenSquare, BookOpen, Shield, Zap, Eye, ArrowRight } from 'lucide-react';

export default function Home() {
  const { isAuthenticated } = useAuth();
  const { posts, isLoading, fetchPosts } = usePosts();

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const recentPosts = posts.slice(0, 6);
  const getUserName = (userId: number) => `User ${userId}`;
  const getUserInitial = (userId: number) => `U${userId}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Hero Section */}
      <section className="container px-4 sm:px-6 py-12 sm:py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium">
            <Zap className="h-3 w-3 sm:h-4 sm:w-4" />
            Modern Blog Platform
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight px-4">
            Share Your Stories
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              With The World
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            A powerful, intuitive platform for writers and bloggers. Create, edit, and manage your content with ease.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-4 px-4">
            {isAuthenticated ? (
              <>
                <Button asChild size="lg" className="text-lg px-8">
                  <Link to="/dashboard">Go to Dashboard</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg px-8">
                  <Link to="/create">
                    <PenSquare className="mr-2 h-5 w-5" />
                    Write New Post
                  </Link>
                </Button>
              </>
            ) : (
              <>
                <Button asChild size="lg" className="text-lg px-8">
                  <Link to="/register">Get Started Free</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg px-8">
                  <Link to="/login">Sign In</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container px-4 sm:px-6 py-12 sm:py-16 md:py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12">
            Everything You Need to Blog
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <PenSquare className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Content Creation</h3>
              <p className="text-muted-foreground">
                Write and publish your posts with our intuitive editor. No distractions, just pure writing.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Content Management</h3>
              <p className="text-muted-foreground">
                Organize, edit, and delete your posts effortlessly. Full control over your content.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
              <p className="text-muted-foreground">
                Your content is protected with JWT authentication and secure data handling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Posts Section */}
      <section className="container px-4 sm:px-6 py-12 sm:py-16 md:py-20">
        <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
          <div className="text-center space-y-3 sm:space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Recent Stories</h2>
            <p className="text-muted-foreground text-base sm:text-lg">
              Discover the latest articles from our community
            </p>
          </div>

          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-64 w-full" />
              ))}
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {recentPosts.map((post) => (
                  <Card key={post.id} className="h-full flex flex-col transition-all hover:shadow-lg hover:scale-[1.02]">
                    <CardHeader className="space-y-3">
                      <Link
                        to={`/user/${post.userId}`}
                        className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                      >
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                            {getUserInitial(post.userId)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">{getUserName(post.userId)}</span>
                      </Link>
                      <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <p className="text-muted-foreground line-clamp-3">{post.body}</p>
                    </CardContent>
                    <div className="p-6 pt-0">
                      <Button asChild variant="ghost" className="w-full">
                        <Link to={`/blog/${post.id}`}>
                          <Eye className="mr-2 h-4 w-4" />
                          Read More
                        </Link>
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
              <div className="text-center pt-4">
                <Button asChild size="lg" variant="outline">
                  <Link to="/blog">
                    View All Articles
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="container px-4 sm:px-6 py-12 sm:py-16 md:py-20">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary to-accent p-6 sm:p-8 md:p-12 rounded-xl sm:rounded-2xl text-center text-primary-foreground">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Ready to Start Writing?</h2>
            <p className="text-base sm:text-lg mb-6 sm:mb-8 opacity-90">
              Join our community of writers and share your stories today.
            </p>
            <Button asChild size="lg" variant="secondary" className="text-base sm:text-lg px-6 sm:px-8">
              <Link to="/register">Create Your Account</Link>
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}
