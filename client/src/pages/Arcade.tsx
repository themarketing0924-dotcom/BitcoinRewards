import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Gamepad2, Search, Star, Clock, Bitcoin, Trophy, Gift, Play, Download } from "lucide-react";

interface Game {
  id: string;
  title: string;
  description: string;
  category: string;
  reward: string;
  rating: number;
  timeToReward: string;
  imageUrl: string;
  featured?: boolean;
  new?: boolean;
}

export default function Arcade() {
  const { t } = useTranslation();
  const { user, isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Games", icon: Gamepad2 },
    { id: "puzzle", name: "Puzzle", icon: "🧩" },
    { id: "strategy", name: "Strategy", icon: "♟️" },
    { id: "action", name: "Action", icon: "⚡" },
    { id: "casual", name: "Casual", icon: "🎲" },
    { id: "card", name: "Card", icon: "🃏" }
  ];

  const games: Game[] = [
    {
      id: "monopoly-go",
      title: "Monopoly GO!",
      description: "The classic board game reimagined for mobile with daily rewards and tournaments.",
      category: "strategy",
      reward: "Up to 5,000 sats",
      rating: 4.8,
      timeToReward: "7 days",
      imageUrl: "/games/monopoly-go.jpg",
      featured: true
    },
    {
      id: "coin-master",
      title: "Coin Master",
      description: "Spin the wheel, build your village, and raid friends in this addictive slot game.",
      category: "casual",
      reward: "Up to 3,000 sats",
      rating: 4.6,
      timeToReward: "5 days",
      imageUrl: "/games/coin-master.jpg",
      featured: true
    },
    {
      id: "solitaire-grand-harvest",
      title: "Solitaire Grand Harvest",
      description: "Classic solitaire with a farming twist. Plant crops and build your farm.",
      category: "card",
      reward: "Up to 2,500 sats",
      rating: 4.7,
      timeToReward: "3 days",
      imageUrl: "/games/solitaire-harvest.jpg",
      new: true
    },
    {
      id: "merge-dragons",
      title: "Merge Dragons!",
      description: "Merge everything to evolve dragons and heal the land in this relaxing puzzle game.",
      category: "puzzle",
      reward: "Up to 4,000 sats",
      rating: 4.5,
      timeToReward: "10 days",
      imageUrl: "/games/merge-dragons.jpg"
    },
    {
      id: "family-island",
      title: "Family Island",
      description: "Build your own stone age family farm on a tropical island paradise.",
      category: "strategy",
      reward: "Up to 3,500 sats",
      rating: 4.4,
      timeToReward: "7 days",
      imageUrl: "/games/family-island.jpg"
    },
    {
      id: "travel-town",
      title: "Travel Town",
      description: "Merge items to upgrade your town and complete travel-themed puzzles.",
      category: "puzzle",
      reward: "Up to 2,000 sats",
      rating: 4.6,
      timeToReward: "5 days",
      imageUrl: "/games/travel-town.jpg",
      new: true
    }
  ];

  const featuredGames = games.filter(game => game.featured);
  const filteredGames = games.filter(game => {
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         game.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || game.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <Gamepad2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">
              {t('arcade.loginRequired', '로그인이 필요합니다')}
            </h2>
            <p className="text-muted-foreground mb-6">
              {t('arcade.loginRequiredDesc', '게임을 플레이하고 비트코인을 얻으려면 로그인해 주세요')}
            </p>
            <Button onClick={() => window.location.href = '/api/login'}>
              {t('arcade.login', '로그인')}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-purple-600/10 dark:from-primary/20 dark:to-purple-600/20 py-16">
        <div className="container mx-auto px-4 text-center">
          <Gamepad2 className="h-16 w-16 text-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            BitBack Arcade
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Play 1,000+ mobile games and earn Bitcoin rewards. Complete milestones to unlock your earnings.
          </p>
          
          <div className="flex items-center justify-center gap-8 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">1,000+</div>
              <div className="text-sm text-muted-foreground">Games Available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">Up to 5,000</div>
              <div className="text-sm text-muted-foreground">Satoshis per game</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-500">Daily</div>
              <div className="text-sm text-muted-foreground">New rewards</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Featured Games */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-foreground">Featured Games</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredGames.map((game) => (
              <Card key={game.id} className="card-hover cursor-pointer overflow-hidden">
                <div className="relative">
                  <div className="h-48 bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                    <div className="text-6xl">🎮</div>
                  </div>
                  <Badge className="absolute top-4 left-4 bg-green-500">
                    <Star className="h-3 w-3 mr-1" />
                    Featured
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-foreground">{game.title}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm text-muted-foreground">{game.rating}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{game.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Bitcoin className="h-4 w-4 text-orange-500" />
                      <span className="font-semibold text-foreground">{game.reward}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{game.timeToReward}</span>
                    </div>
                  </div>
                  
                  <Button className="w-full">
                    <Play className="h-4 w-4 mr-2" />
                    Start Playing
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Search and Filters */}
        <section className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input 
                placeholder="Search games..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="gap-2"
              >
                {typeof category.icon === "string" ? (
                  <span>{category.icon}</span>
                ) : (
                  <category.icon className="h-4 w-4" />
                )}
                {category.name}
              </Button>
            ))}
          </div>
        </section>

        {/* All Games */}
        <section>
          <h2 className="text-3xl font-bold mb-6 text-foreground">All Games</h2>
          
          {filteredGames.length === 0 ? (
            <div className="text-center py-12">
              <Gamepad2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No games found matching your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGames.map((game) => (
                <Card key={game.id} className="card-hover cursor-pointer">
                  <div className="relative">
                    <div className="h-32 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                      <div className="text-4xl">🎮</div>
                    </div>
                    {game.new && (
                      <Badge className="absolute top-2 left-2 bg-green-500">New</Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-foreground">{game.title}</h3>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-yellow-500 fill-current" />
                        <span className="text-xs text-muted-foreground">{game.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{game.description}</p>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1">
                        <Bitcoin className="h-3 w-3 text-orange-500" />
                        <span className="text-sm font-semibold text-foreground">{game.reward}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{game.timeToReward}</span>
                      </div>
                    </div>
                    
                    <Button size="sm" className="w-full">
                      <Play className="h-3 w-3 mr-1" />
                      Play
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* How It Works */}
        <section className="mt-16">
          <Card className="bg-gradient-to-r from-primary/10 to-purple-600/10 dark:from-primary/20 dark:to-purple-600/20">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-8 text-center text-foreground">How BitBack Arcade Works</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Download className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">1. Download & Play</h3>
                  <p className="text-muted-foreground">Choose from 1,000+ mobile games and start playing on your phone.</p>
                </div>
                
                <div className="text-center">
                  <div className="bg-green-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Trophy className="h-8 w-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">2. Complete Milestones</h3>
                  <p className="text-muted-foreground">Reach specific levels or achievements to unlock your Bitcoin rewards.</p>
                </div>
                
                <div className="text-center">
                  <div className="bg-orange-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bitcoin className="h-8 w-8 text-orange-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">3. Earn Bitcoin</h3>
                  <p className="text-muted-foreground">Collect your rewards in Bitcoin automatically added to your wallet.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}