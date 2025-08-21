import { Link } from "react-router-dom"
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-xl">7 Hills Indian Restaurant</h3>
            <p className="text-muted-foreground text-sm">
              Authentic flavors from the land of seven hills. Experience traditional Indian cuisine with modern hospitality.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="sm" className="p-2">
                <Facebook className="h-4 w-4" />
                <span className="sr-only">Facebook</span>
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Instagram className="h-4 w-4" />
                <span className="sr-only">Instagram</span>
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Twitter className="h-4 w-4" />
                <span className="sr-only">Twitter</span>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-muted-foreground hover:text-foreground transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <a href="#reservations" className="text-muted-foreground hover:text-foreground transition-colors">
                  Reservations
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                <div>
                  <p className="text-foreground">123 Hill Street</p>
                  <p className="text-muted-foreground">Bangalore, Karnataka 560001</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <a href="tel:+919876543210" className="text-foreground hover:text-primary transition-colors">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a href="mailto:info@7hillsrestaurant.com" className="text-foreground hover:text-primary transition-colors">
                  info@7hillsrestaurant.com
                </a>
              </div>
            </div>
          </div>

          {/* Hours & Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold">Hours</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-foreground">Mon-Sun: 11:00 AM - 10:00 PM</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold">Newsletter</h4>
              <p className="text-xs text-muted-foreground">Get updates on new dishes and special offers</p>
              <div className="flex space-x-2">
                <Input 
                  type="email" 
                  placeholder="Your email" 
                  className="text-sm"
                />
                <Button size="sm" variant="default">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Order Online Section */}
        <div className="mt-8 pt-8 border-t">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div>
              <p className="text-sm font-medium">Order Online</p>
              <p className="text-xs text-muted-foreground">Available on popular delivery platforms</p>
            </div>
            <div className="flex space-x-4">
              <Button variant="outline" size="sm">
                Swiggy
              </Button>
              <Button variant="outline" size="sm">
                Zomato
              </Button>
              <Button variant="outline" size="sm">
                WhatsApp Order
              </Button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t text-center">
          <p className="text-xs text-muted-foreground">
            © 2024 7 Hills Indian Restaurant. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}