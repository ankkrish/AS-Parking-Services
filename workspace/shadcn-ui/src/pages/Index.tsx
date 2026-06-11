import { ArrowRight, Clock, ShieldCheck, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20 lg:py-32">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Professional Parking Solutions in Patna
              </h1>
              <p className="text-lg md:text-xl opacity-90 max-w-lg">
                AS Parking Services provides secure, efficient, and technology-driven
                parking management for commercial, residential, and event venues.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link to="/services">Our Services</Link>
                </Button>
                <Button size="lg" variant="outline" className="bg-white/10 text-white hover:bg-white/20" asChild>
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1545179605-1296651e9d43?auto=format&fit=crop&q=80&w=600&h=400" 
                  alt="Parking Services" 
                  className="w-full h-auto rounded-lg object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-slate-50">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We provide comprehensive parking management solutions with a focus on security, 
              efficiency, and customer satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <ShieldCheck className="h-6 w-6 text-blue-700" />
                </div>
                <h3 className="text-xl font-medium mb-2">Secure Facilities</h3>
                <p className="text-slate-600">
                  24/7 security monitoring, CCTV surveillance, and trained staff to ensure your 
                  vehicle's safety.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <Truck className="h-6 w-6 text-blue-700" />
                </div>
                <h3 className="text-xl font-medium mb-2">Convenient Access</h3>
                <p className="text-slate-600">
                  Strategically located facilities with easy entry and exit points, minimizing
                  wait times.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-blue-700" />
                </div>
                <h3 className="text-xl font-medium mb-2">Flexible Timing</h3>
                <p className="text-slate-600">
                  Offering flexible hours including 24/7 options for businesses and residential complexes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&q=80&w=600&h=500" 
                alt="Parking Services" 
                className="rounded-lg shadow-xl w-full h-auto object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Our Comprehensive Services</h2>
              <p className="text-slate-600">
                From commercial establishments to residential complexes and special events, 
                we offer tailored parking solutions to meet your specific needs.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-full mr-3 mt-1">
                    <ArrowRight className="h-4 w-4 text-blue-700" />
                  </div>
                  <div>
                    <h3 className="font-medium">Commercial Parking Management</h3>
                    <p className="text-slate-600 text-sm mt-1">
                      Solutions for malls, offices, hospitals, and other commercial establishments.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-full mr-3 mt-1">
                    <ArrowRight className="h-4 w-4 text-blue-700" />
                  </div>
                  <div>
                    <h3 className="font-medium">Residential Parking</h3>
                    <p className="text-slate-600 text-sm mt-1">
                      Organized parking systems for apartments, housing societies, and residential complexes.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-full mr-3 mt-1">
                    <ArrowRight className="h-4 w-4 text-blue-700" />
                  </div>
                  <div>
                    <h3 className="font-medium">Event Parking Management</h3>
                    <p className="text-slate-600 text-sm mt-1">
                      Temporary parking arrangements for events, exhibitions, and functions.
                    </p>
                  </div>
                </div>
              </div>
              
              <Button asChild>
                <Link to="/services">View All Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-700 text-white py-16">
        <div className="container max-w-screen-xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Optimize Your Parking Experience?</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
            Contact us today to discuss your parking management needs and get a customized solution.
          </p>
          <Button size="lg" variant="outline" className="bg-white text-blue-700 hover:bg-blue-50" asChild>
            <Link to="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}