import { Link } from "react-router-dom"
import { Star, Users, Leaf, Clock, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import heroImage from "@/assets/hero-restaurant.jpg"

const highlights = [
  {
    icon: Leaf,
    title: "Authentic Spices",
    description: "Traditional spices sourced directly from India for authentic flavors"
  },
  {
    icon: Users,
    title: "Family Recipes",
    description: "Time-honored recipes passed down through generations"
  },
  {
    icon: Leaf,
    title: "Vegan & Jain Options",
    description: "Extensive vegetarian, vegan, and Jain-friendly menu"
  },
  {
    icon: Clock,
    title: "Fast Takeaway",
    description: "Quick service for takeaway orders without compromising quality"
  }
]

const popularDishes = [
  {
    id: "biryani-chicken",
    name: "Chicken Biryani",
    price: 420,
    image: "/images/chicken-biryani.jpg",
    isVeg: false,
    description: "Aromatic basmati rice with tender chicken and spices"
  },
  {
    id: "dal-makhani",
    name: "Dal Makhani", 
    price: 280,
    image: "/images/dal-makhani.jpg",
    isVeg: true,
    description: "Slow-cooked black lentils in rich, creamy sauce"
  },
  {
    id: "paneer-tikka",
    name: "Paneer Tikka",
    price: 320,
    image: "/images/paneer-tikka.jpg", 
    isVeg: true,
    description: "Grilled cottage cheese with aromatic herbs and spices"
  }
]

const testimonials = [
  {
    name: "Priya Sharma",
    rating: 5,
    comment: "Absolutely authentic flavors! The best Indian restaurant in the city."
  },
  {
    name: "Raj Patel", 
    rating: 5,
    comment: "The spice levels are perfect and the service is outstanding."
  },
  {
    name: "Anita Gupta",
    rating: 5,
    comment: "Feels like home-cooked food. Highly recommend the dal makhani!"
  }
]

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center text-white space-y-6 px-4">
          <h1 className="font-display text-5xl md:text-7xl font-bold animate-fade-up">
            7 Hills Indian Restaurant
          </h1>
          <p className="text-xl md:text-2xl font-light animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Authentic flavors from the land of seven hills
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <Button size="lg" className="shadow-warm hover:shadow-elegant transition-all duration-300" asChild>
              <Link to="/menu">View Menu</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-foreground" asChild>
              <a href="tel:+919876543210">Reserve by Phone</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Why Choose 7 Hills?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experience the perfect blend of traditional Indian cuisine and modern dining
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((highlight, index) => (
              <Card key={highlight.title} className="hover-lift border-0 shadow-elegant">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="inline-flex p-3 rounded-full bg-gradient-warm">
                    <highlight.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg">{highlight.title}</h3>
                  <p className="text-muted-foreground text-sm">{highlight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Popular Dishes</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Taste our most loved dishes, prepared with authentic spices and fresh ingredients
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularDishes.map((dish) => (
              <Card key={dish.id} className="hover-lift overflow-hidden border-0 shadow-elegant">
                <div className="aspect-video bg-muted" />
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg">{dish.name}</h3>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-primary">₹{dish.price}</span>
                      {dish.isVeg && (
                        <div className="w-4 h-4 border-2 border-green-600 flex items-center justify-center">
                          <div className="w-2 h-2 bg-green-600 rounded-full" />
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">{dish.description}</p>
                  <Button variant="outline" size="sm" className="w-full">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Button size="lg" variant="outline" asChild>
              <Link to="/menu">View Full Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">Visit Us</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Location</h3>
                    <p className="text-muted-foreground">
                      123 Hill Street<br />
                      Bangalore, Karnataka 560001
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Hours</h3>
                    <p className="text-muted-foreground">
                      Monday - Sunday<br />
                      11:00 AM - 10:00 PM
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Contact</h3>
                    <p className="text-muted-foreground">
                      <a href="tel:+919876543210" className="hover:text-primary transition-colors">
                        +91 98765 43210
                      </a>
                    </p>
                    <p className="text-muted-foreground mt-1">
                      <a href="https://wa.me/919876543210" className="hover:text-primary transition-colors">
                        WhatsApp Order
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <Card className="shadow-elegant">
              <CardContent className="p-0">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground">Google Maps Embed</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">What Our Guests Say</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Read what our valued customers have to say about their dining experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-elegant border-0">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.comment}"</p>
                  <p className="font-semibold">{testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gradient-warm text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Stay Updated</h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for special offers, new menu items, and exclusive events
          </p>
          
          <div className="max-w-md mx-auto flex space-x-4">
            <Input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
            />
            <Button variant="secondary" className="shrink-0">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}