import { Utensils, Heart, Leaf, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const values = [
  {
    icon: Leaf,
    title: "Sustainability",
    description: "We source our ingredients locally and practice eco-friendly cooking methods to reduce our environmental impact."
  },
  {
    icon: Heart,
    title: "Fresh Ingredients",
    description: "Every dish is prepared with the freshest ingredients, ensuring authentic flavors and nutritional value."
  },
  {
    icon: Utensils,
    title: "Traditional Methods",
    description: "Our cooking techniques have been passed down through generations, preserving the authentic taste of India."
  },
  {
    icon: Award,
    title: "Community",
    description: "We believe in building strong community connections and supporting local farmers and suppliers."
  }
]

const team = [
  {
    name: "Chef Rajesh Kumar",
    role: "Head Chef",
    description: "With over 20 years of experience in Indian cuisine, Chef Rajesh brings authentic flavors from his hometown in Punjab.",
    image: "/images/chef-rajesh.jpg"
  },
  {
    name: "Priya Patel",
    role: "Founder & Owner",
    description: "Priya founded 7 Hills with a vision to share her grandmother's recipes and create a warm, welcoming space for all.",
    image: "/images/priya-patel.jpg"
  }
]

const galleryImages = [
  { src: "/images/gallery/restaurant-interior.jpg", alt: "Elegant restaurant interior with warm lighting" },
  { src: "/images/gallery/kitchen-action.jpg", alt: "Chefs preparing fresh dishes in our kitchen" },
  { src: "/images/gallery/spice-collection.jpg", alt: "Our extensive collection of authentic Indian spices" },
  { src: "/images/gallery/dining-experience.jpg", alt: "Guests enjoying their dining experience" },
  { src: "/images/gallery/tandoor-cooking.jpg", alt: "Fresh bread being prepared in our tandoor oven" },
  { src: "/images/gallery/community-event.jpg", alt: "Community gathering at our restaurant" }
]

export default function About() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-subtle">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 animate-fade-up">
            About 7 Hills
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Bringing authentic Indian flavors to your table through time-honored recipes and passionate hospitality
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-3xl md:text-4xl font-semibold">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  7 Hills Indian Restaurant was born from a dream to share the rich culinary heritage of India with our community. 
                  Founded in 2018 by Priya Patel, our restaurant is named after the seven hills of her ancestral hometown, 
                  each representing a different aspect of Indian culture and cuisine.
                </p>
                <p>
                  What started as a small family business has grown into a beloved dining destination, but we've never forgotten 
                  our roots. Every recipe in our kitchen comes from Priya's grandmother's handwritten cookbook, passed down 
                  through generations and carefully preserved to maintain their authentic flavors.
                </p>
                <p>
                  Our head chef, Rajesh Kumar, brings over two decades of experience from some of India's finest restaurants. 
                  Together with Priya, he ensures that every dish served represents the true essence of Indian cuisine – 
                  bold flavors, aromatic spices, and the warmth of home-cooked meals.
                </p>
              </div>
            </div>
            
            <Card className="shadow-elegant overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-square bg-muted flex items-center justify-center">
                  <p className="text-muted-foreground">Restaurant Story Image</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do, from sourcing ingredients to serving our guests
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={value.title} className="hover-lift border-0 shadow-elegant">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="inline-flex p-3 rounded-full bg-gradient-warm">
                    <value.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Gallery</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Take a visual journey through our restaurant, kitchen, and the experiences we create
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <Card key={index} className="hover-lift overflow-hidden border-0 shadow-elegant">
                <CardContent className="p-0">
                  <div className="aspect-square bg-muted flex items-center justify-center">
                    <p className="text-muted-foreground text-sm text-center px-4">{image.alt}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The passionate people behind the authentic flavors and warm hospitality at 7 Hills
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <Card key={member.name} className="hover-lift border-0 shadow-elegant">
                <CardContent className="p-0">
                  <div className="aspect-square bg-muted flex items-center justify-center">
                    <p className="text-muted-foreground">{member.name} Photo</p>
                  </div>
                  <div className="p-6 space-y-3">
                    <div>
                      <h3 className="font-semibold text-xl">{member.name}</h3>
                      <p className="text-primary font-medium">{member.role}</p>
                    </div>
                    <p className="text-muted-foreground">{member.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-warm text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Experience Our Story</h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            We invite you to be part of our continuing story. Join us for an authentic dining experience 
            that celebrates the rich traditions of Indian cuisine.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/menu" 
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-foreground font-medium rounded-md hover:bg-white/90 transition-colors"
            >
              View Our Menu
            </a>
            <a 
              href="tel:+919876543210" 
              className="inline-flex items-center justify-center px-6 py-3 border border-white text-white font-medium rounded-md hover:bg-white/10 transition-colors"
            >
              Make a Reservation
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}