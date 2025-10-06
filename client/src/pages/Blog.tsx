import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Share2, Twitter, Facebook, ArrowRight } from "lucide-react";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
  imageUrl: string;
  featured?: boolean;
}

export default function Blog() {
  const { t } = useTranslation();

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: "Thesis*, 보상을 통해 비트코인 도입 확대 위해 BitBack 인수",
      excerpt: "Mezo, tBTC, Fold를 개발한 벤처 스튜디오인 Thesis*가 BitBack을 인수해 비트코인 기반 라이프스타일 경제를 구축했습니다.",
      author: "BitBack팀",
      date: "2025년 7월 2일",
      category: "공지사항",
      readTime: "5분 읽기",
      imageUrl: "/blog/thesis-bitback-acquisition.jpg",
      featured: true
    },
    {
      id: 2,
      title: "2024년 최고의 캐시백 앱 가이드",
      excerpt: "캐시백 앱으로 더 많은 돈을 절약하는 방법을 알아보세요. 비교 분석과 팁을 제공합니다.",
      author: "마케팅팀",
      date: "2024년 12월 15일",
      category: "가이드",
      readTime: "8분 읽기",
      imageUrl: "/blog/cashback-guide.jpg"
    },
    {
      id: 3,
      title: "비트코인으로 시작하는 투자 기초",
      excerpt: "비트코인 투자의 기본 원리와 리스크 관리 방법을 초보자도 이해할 수 있게 설명합니다.",
      author: "투자팀",
      date: "2024년 12월 10일",
      category: "교육",
      readTime: "12분 읽기",
      imageUrl: "/blog/bitcoin-basics.jpg"
    },
    {
      id: 4,
      title: "온라인 쇼핑에서 더 많은 혜택 받는 법",
      excerpt: "쿠폰, 캐시백, 포인트를 조합해서 최대한의 혜택을 얻는 전략을 공유합니다.",
      author: "쇼핑전문가",
      date: "2024년 12월 5일",
      category: "팁",
      readTime: "6분 읽기",
      imageUrl: "/blog/shopping-tips.jpg"
    }
  ];

  const featuredPost = blogPosts.find(post => post.featured);
  const otherPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-blue-600/10 dark:from-primary/20 dark:to-blue-600/20 py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                BitBack {t('blog.title', '블로그')}
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                {t('blog.subtitle', '비트코인, 캐시백, 그리고 스마트한 쇼핑에 대한 최신 소식과 인사이트를 확인하세요')}
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="icon">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Featured Post */}
        {featuredPost && (
          <section className="mb-16">
            <Card className="overflow-hidden card-hover group cursor-pointer">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <div className="h-64 md:h-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                    <div className="text-center text-white p-8">
                      <div className="text-6xl font-bold mb-4">thesis*</div>
                      <div className="text-2xl">BitBack</div>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <Badge className="bg-primary/20 text-primary dark:bg-primary/30 dark:text-primary-foreground">
                        {featuredPost.category}
                      </Badge>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-1" />
                        {featuredPost.date}
                      </div>
                    </div>
                    
                    <h2 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-primary transition-colors">
                      {featuredPost.title}
                    </h2>
                    
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">B</span>
                        </div>
                        <div>
                          <div className="font-medium">{featuredPost.author}</div>
                          <div className="text-sm text-muted-foreground">{featuredPost.readTime}</div>
                        </div>
                      </div>
                      
                      <Button variant="ghost" className="group-hover:bg-primary group-hover:text-white transition-colors">
                        {t('blog.readMore', '더 읽기')}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          </section>
        )}

        {/* Other Posts */}
        <section>
          <h2 className="text-3xl font-bold mb-8 text-foreground">{t('blog.latestPosts', '최신 포스트')}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherPosts.map((post) => (
              <Card key={post.id} className="card-hover group cursor-pointer overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-muted to-muted-foreground/20 flex items-center justify-center">
                  <div className="text-muted-foreground text-center">
                    <div className="text-2xl font-bold mb-2">{post.category}</div>
                    <div className="text-sm">{post.readTime}</div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className="text-xs bg-primary/20 text-primary dark:bg-primary/30 dark:text-primary-foreground">
                      {post.category}
                    </Badge>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3 mr-1" />
                      {post.date}
                    </div>
                  </div>
                  
                  <h3 className="font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-xs">
                          {post.author.charAt(0)}
                        </span>
                      </div>
                      <span className="text-xs font-medium">{post.author}</span>
                    </div>
                    
                    <Button variant="ghost" size="sm" className="text-xs">
                      {t('blog.readMore', '더 읽기')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="mt-16 bg-gradient-to-r from-primary/10 to-blue-600/10 dark:from-primary/20 dark:to-blue-600/20 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4 text-foreground">
            {t('blog.newsletter.title', '뉴스레터 구독')}
          </h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            {t('blog.newsletter.description', '최신 소식과 캐시백 팁을 이메일로 받아보세요')}
          </p>
          <div className="flex max-w-md mx-auto gap-2">
            <input 
              type="email" 
              placeholder={t('blog.newsletter.placeholder', '이메일 주소')}
              className="flex-1 px-4 py-2 rounded-lg border border-border bg-background text-foreground"
            />
            <Button>
              {t('blog.newsletter.subscribe', '구독')}
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}