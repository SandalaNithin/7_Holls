import { useState, useMemo } from "react"
import { Search, Filter, ChevronUp, Leaf, Flame } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BackToTop } from "@/components/ui/back-to-top"
import menuData from "@/data/menu.json"

type MenuItem = {
  id: string
  name: string
  category: string
  price: number
  isVeg: boolean
  diet: string[]
  spiceLevel: string
  tags: string[]
  allergens: string[]
  description: string
  image: string
}

type MenuCategory = {
  id: string
  label: string
}

const dietFilters = ["All", "Veg", "Non-Veg", "Vegan", "Jain"]
const spiceFilters = ["All", "Mild", "Medium", "Hot"]
const sortOptions = [
  { value: "recommended", label: "Recommended" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" }
]

const getSpiceIcon = (level: string) => {
  const count = level === "Mild" ? 1 : level === "Medium" ? 2 : 3
  return Array.from({ length: count }, (_, i) => (
    <Flame key={i} className="h-3 w-3 fill-red-500 text-red-500" />
  ))
}

export default function Menu() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [dietFilter, setDietFilter] = useState("All")
  const [spiceFilter, setSpiceFilter] = useState("All")
  const [sortBy, setSortBy] = useState("recommended")
  const [notes, setNotes] = useState<Record<string, string>>({})

  const categories: MenuCategory[] = [
    { id: "all", label: "All Items" },
    ...menuData.categories
  ]

  const filteredAndSortedItems = useMemo(() => {
    let filtered = menuData.items.filter((item: MenuItem) => {
      // Category filter
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false
      
      // Search filter
      if (searchTerm && !item.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
          !item.description.toLowerCase().includes(searchTerm.toLowerCase())) return false
      
      // Diet filter
      if (dietFilter !== "All") {
        if (dietFilter === "Veg" && !item.isVeg) return false
        if (dietFilter === "Non-Veg" && item.isVeg) return false
        if (dietFilter === "Vegan" && !item.diet.includes("Vegan")) return false
        if (dietFilter === "Jain" && !item.diet.includes("Jain")) return false
      }
      
      // Spice filter
      if (spiceFilter !== "All" && item.spiceLevel !== spiceFilter) return false
      
      return true
    })

    // Sort
    if (sortBy === "price-low") {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === "price-high") {
      filtered.sort((a, b) => b.price - a.price)
    } else {
      // Recommended: Bestseller and Chef's Special first
      filtered.sort((a, b) => {
        const aScore = (a.tags.includes("Bestseller") ? 2 : 0) + (a.tags.includes("Chef's Special") ? 1 : 0)
        const bScore = (b.tags.includes("Bestseller") ? 2 : 0) + (b.tags.includes("Chef's Special") ? 1 : 0)
        return bScore - aScore
      })
    }

    return filtered
  }, [searchTerm, selectedCategory, dietFilter, spiceFilter, sortBy])

  const scrollToCategory = (categoryId: string) => {
    const element = document.getElementById(`category-${categoryId}`)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-subtle">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 animate-fade-up">
            Our Menu
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Discover authentic Indian flavors crafted with traditional spices and time-honored recipes
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="sticky top-16 z-40 bg-background/95 backdrop-blur border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search dishes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 lg:gap-4 items-center">
              <Select value={dietFilter} onValueChange={setDietFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {dietFilters.map((diet) => (
                    <SelectItem key={diet} value={diet}>{diet}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={spiceFilter} onValueChange={setSpiceFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {spiceFilters.map((spice) => (
                    <SelectItem key={spice} value={spice}>{spice}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="py-4 bg-muted/20">
        <div className="container mx-auto px-4">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 mb-4">
              {categories.map((category) => (
                <TabsTrigger key={category.id} value={category.id} className="text-sm">
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Results count */}
          <div className="mb-6">
            <p className="text-muted-foreground">
              Showing {filteredAndSortedItems.length} dish{filteredAndSortedItems.length !== 1 ? 'es' : ''}
              {searchTerm && ` for "${searchTerm}"`}
            </p>
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedItems.map((item: MenuItem) => (
              <Card key={item.id} className="hover-lift overflow-hidden border-0 shadow-elegant">
                <CardContent className="p-0">
                  {/* Image */}
                  <div className="aspect-video bg-muted relative">
                    <div className="absolute top-4 left-4 flex gap-2">
                      {item.isVeg ? (
                        <div className="w-6 h-6 border-2 border-green-600 flex items-center justify-center bg-white rounded">
                          <div className="w-3 h-3 bg-green-600 rounded-full" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 border-2 border-red-600 flex items-center justify-center bg-white rounded">
                          <div className="w-3 h-3 bg-red-600 rounded-full" />
                        </div>
                      )}
                    </div>
                    
                    {item.tags.length > 0 && (
                      <div className="absolute top-4 right-4 flex flex-col gap-1">
                        {item.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant={tag === "Bestseller" ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex">{getSpiceIcon(item.spiceLevel)}</div>
                          <span className="text-xs text-muted-foreground">{item.spiceLevel}</span>
                        </div>
                      </div>
                      <span className="font-bold text-lg text-primary">₹{item.price}</span>
                    </div>

                    <p className="text-muted-foreground text-sm">{item.description}</p>

                    {/* Allergens */}
                    {item.allergens.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {item.allergens.map((allergen) => (
                          <Badge key={allergen} variant="outline" className="text-xs">
                            {allergen}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {/* Notes */}
                    <div className="space-y-2">
                      <Input
                        type="text"
                        placeholder="Add note (no onion, extra spicy)..."
                        value={notes[item.id] || ""}
                        onChange={(e) => setNotes(prev => ({ ...prev, [item.id]: e.target.value }))}
                        className="text-sm"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* No results */}
          {filteredAndSortedItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No dishes found matching your criteria.</p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm("")
                  setDietFilter("All")
                  setSpiceFilter("All")
                  setSelectedCategory("all")
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Category Anchors (for quick navigation) */}
      <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
        <div className="bg-background/95 backdrop-blur rounded-lg border p-2 space-y-1">
          {menuData.categories.map((category) => (
            <Button
              key={category.id}
              variant="ghost"
              size="sm"
              onClick={() => scrollToCategory(category.id)}
              className="text-xs"
            >
              {category.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}