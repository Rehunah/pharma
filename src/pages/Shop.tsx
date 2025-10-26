import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Search, Plus, Minus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  inStock: boolean;
}

const products: Product[] = [
  { id: 1, name: "Pain Relief Tablets", price: 12.99, image: "/placeholder.svg", category: "Pain Relief", inStock: true },
  { id: 2, name: "Vitamin D3 Capsules", price: 15.99, image: "/placeholder.svg", category: "Vitamins", inStock: true },
  { id: 3, name: "Cough Syrup", price: 8.99, image: "/placeholder.svg", category: "Cold & Flu", inStock: true },
  { id: 4, name: "Allergy Relief", price: 18.99, image: "/placeholder.svg", category: "Allergies", inStock: true },
  { id: 5, name: "Multivitamin Pack", price: 24.99, image: "/placeholder.svg", category: "Vitamins", inStock: true },
  { id: 6, name: "First Aid Kit", price: 29.99, image: "/placeholder.svg", category: "First Aid", inStock: false },
  { id: 7, name: "Blood Pressure Monitor", price: 45.99, image: "/placeholder.svg", category: "Devices", inStock: true },
  { id: 8, name: "Thermometer Digital", price: 12.99, image: "/placeholder.svg", category: "Devices", inStock: true },
];

const categories = ["All", "Pain Relief", "Vitamins", "Cold & Flu", "Allergies", "First Aid", "Devices"];

const Shop = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState<{ [key: number]: number }>({});
  const { toast } = useToast();

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (productId: number) => {
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
    toast({
      title: "Added to cart",
      description: "Product has been added to your cart",
    });
  };

  const updateQuantity = (productId: number, delta: number) => {
    setCart((prev) => {
      const newQuantity = (prev[productId] || 0) + delta;
      if (newQuantity <= 0) {
        const { [productId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [productId]: newQuantity };
    });
  };

  const cartItemsCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-4 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold">
            Pharmez
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link to="/shop" className="hover:text-secondary transition-colors">
              Shop
            </Link>
          </nav>
          <Link to="/checkout">
            <Button variant="secondary" size="sm" className="relative">
              <ShoppingCart className="h-4 w-4" />
              {cartItemsCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-destructive">
                  {cartItemsCount}
                </Badge>
              )}
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop Our Products</h1>
          <p className="text-lg mb-8 opacity-90">Quality medicines and health products delivered to your door</p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Input
              type="text"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 text-foreground bg-background"
            />
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-muted relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {!product.inStock && (
                  <Badge className="absolute top-2 right-2 bg-destructive">Out of Stock</Badge>
                )}
              </div>
              <CardContent className="p-4">
                <Badge variant="outline" className="mb-2">
                  {product.category}
                </Badge>
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">${product.price}</span>
                  {product.inStock && (
                    <div>
                      {cart[product.id] ? (
                        <div className="flex items-center gap-2">
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(product.id, -1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="font-semibold w-8 text-center">{cart[product.id]}</span>
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(product.id, 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      ) : (
                        <Button size="sm" onClick={() => addToCart(product.id)}>
                          Add to Cart
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
