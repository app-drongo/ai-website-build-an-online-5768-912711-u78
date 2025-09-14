import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Gem, Heart, Crown, Star, Sparkles, Gift, Palette, Award, ShieldCheck } from 'lucide-react';

export default function ProductCollectionsFeatures1() {
  const collections = [
    {
      icon: Crown,
      title: 'Royal Heritage Collection',
      description:
        'Exquisite pieces inspired by vintage royal jewelry, featuring intricate metalwork and precious gemstones.',
      badge: 'Premium',
    },
    {
      icon: Heart,
      title: 'Romance & Elegance',
      description:
        'Delicate designs perfect for special moments, crafted with rose gold and romantic gemstone pairings.',
      badge: 'Bestseller',
    },
    {
      icon: Sparkles,
      title: 'Celestial Dreams',
      description:
        'Star and moon-inspired pieces that capture the magic of the night sky with sapphires and diamonds.',
      badge: 'New',
    },
    {
      icon: Gem,
      title: 'Birthstone Treasures',
      description:
        "Personalized jewelry featuring your birth month's gemstone in contemporary and classic settings.",
      badge: 'Custom',
    },
    {
      icon: Star,
      title: 'Minimalist Luxe',
      description:
        'Clean, modern designs that make a statement through simplicity and exceptional craftsmanship.',
      badge: 'Trending',
    },
    {
      icon: Gift,
      title: 'Bridal Heirloom',
      description:
        'Timeless wedding and engagement pieces designed to become cherished family treasures.',
      badge: 'Exclusive',
    },
    {
      icon: Palette,
      title: "Artisan's Choice",
      description:
        'One-of-a-kind pieces showcasing unique gemstone combinations and innovative design techniques.',
      badge: 'Limited',
    },
    {
      icon: Award,
      title: 'Signature Statement',
      description:
        'Bold, conversation-starting pieces that showcase exceptional gemstones and artistic vision.',
      badge: 'Featured',
    },
    {
      icon: ShieldCheck,
      title: 'Certified Authenticity',
      description:
        'Every piece comes with gemstone certification and lifetime craftsmanship guarantee.',
      badge: 'Guaranteed',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Collections
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Discover Your Perfect
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Handcrafted Treasure
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Each collection tells a unique story through carefully selected gemstones, masterful
            craftsmanship, and designs that celebrate your individual style.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection, index) => {
            const Icon = collection.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {collection.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {collection.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {collection.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">Ready to find your perfect piece?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Browse All Collections
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
