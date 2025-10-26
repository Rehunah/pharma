import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Package, Clock, Shield } from "lucide-react";

const Index = () => {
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
          <Link to="/shop">
            <Button variant="secondary" size="sm">
              Shop Now
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-2 text-sm">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-secondary animate-pulse"></span>
                Health
              </span>
              <span>•</span>
              <span>Trust</span>
              <span>•</span>
              <span>Online</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Instant Pharmacy Access For You
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Order prescription and over-the-counter medicines online with confidence.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop">
                <Button size="lg" variant="secondary">
                  Shop Now
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Upload Prescription
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-accent">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-full mb-4">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Easy Shopping</h3>
              <p className="text-muted-foreground">Browse and order with just a few clicks</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-full mb-4">
                <Package className="h-8 w-8" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">Get your medicines delivered quickly</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-full mb-4">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="font-semibold text-lg mb-2">24/7 Support</h3>
              <p className="text-muted-foreground">We're here whenever you need us</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-full mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Trusted Quality</h3>
              <p className="text-muted-foreground">Only genuine and certified products</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">Shop our wide range of quality health products</p>
          <Link to="/shop">
            <Button size="lg" variant="secondary">
              Browse Products
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
