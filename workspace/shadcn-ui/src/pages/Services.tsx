import { Check, ShieldCheck, Clock, Users, Truck, Briefcase, Calendar, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-16 lg:py-20">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">Our Parking Services</h1>
            <p className="text-lg text-slate-300">
              Comprehensive parking management solutions tailored to meet the specific 
              needs of commercial, residential, and event venues in Patna.
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Commercial Parking */}
            <Card className="shadow-lg">
              <CardHeader>
                <div className="bg-blue-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                  <Briefcase className="h-7 w-7 text-blue-700" />
                </div>
                <CardTitle>Commercial Parking</CardTitle>
                <CardDescription>Solutions for businesses and public spaces</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 mb-4">
                  We provide comprehensive parking management for commercial establishments
                  including malls, offices, hospitals, and more. Our solutions optimize space
                  utilization while ensuring security and convenience.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span>Multi-level parking management</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span>Automated ticketing systems</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span>CCTV surveillance and security</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span>Monthly subscription options</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" asChild>
                  <Link to="/contact">Get a Quote</Link>
                </Button>
              </CardFooter>
            </Card>

            {/* Residential Parking */}
            <Card className="shadow-lg">
              <CardHeader>
                <div className="bg-blue-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                  <Building className="h-7 w-7 text-blue-700" />
                </div>
                <CardTitle>Residential Parking</CardTitle>
                <CardDescription>For apartments and housing complexes</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 mb-4">
                  Our residential parking solutions help housing societies and apartment complexes
                  manage their parking efficiently. We implement systems that ensure residents have
                  secure and designated parking spaces.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span>Resident permit systems</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span>Visitor management</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span>24/7 security personnel</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span>Digital allocation systems</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" asChild>
                  <Link to="/contact">Get a Quote</Link>
                </Button>
              </CardFooter>
            </Card>

            {/* Event Parking */}
            <Card className="shadow-lg">
              <CardHeader>
                <div className="bg-blue-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                  <Calendar className="h-7 w-7 text-blue-700" />
                </div>
                <CardTitle>Event Parking</CardTitle>
                <CardDescription>Temporary solutions for events</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 mb-4">
                  Our event parking management services ensure smooth traffic flow and organized
                  parking for exhibitions, weddings, corporate events, concerts, and other gatherings.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span>Temporary infrastructure setup</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span>Traffic management</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span>Valet parking options</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    <span>Pre-event planning</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" asChild>
                  <Link to="/contact">Get a Quote</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-slate-50">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Additional Services</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Beyond our core parking management solutions, we offer specialized services
              to enhance your parking experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Valet Parking */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <Users className="h-6 w-6 text-blue-700" />
                </div>
                <h3 className="text-xl font-medium">Valet Parking</h3>
              </div>
              <p className="text-slate-600 mb-4">
                Our professional valet services add a touch of luxury and convenience to your
                business or event. Trained staff ensure smooth operation and customer satisfaction.
              </p>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start text-sm">
                  <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Professional uniformed staff</span>
                </li>
                <li className="flex items-start text-sm">
                  <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Insurance coverage</span>
                </li>
                <li className="flex items-start text-sm">
                  <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Digital ticket management</span>
                </li>
              </ul>
            </div>

            {/* Parking Consultation */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <Briefcase className="h-6 w-6 text-blue-700" />
                </div>
                <h3 className="text-xl font-medium">Parking Consultation</h3>
              </div>
              <p className="text-slate-600 mb-4">
                We offer expert consultation on parking layout design, optimization, and technology
                implementation for new constructions or existing facilities looking to improve.
              </p>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start text-sm">
                  <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Space optimization analysis</span>
                </li>
                <li className="flex items-start text-sm">
                  <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Traffic flow assessment</span>
                </li>
                <li className="flex items-start text-sm">
                  <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Technology integration planning</span>
                </li>
              </ul>
            </div>

            {/* Parking Technology */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <ShieldCheck className="h-6 w-6 text-blue-700" />
                </div>
                <h3 className="text-xl font-medium">Parking Technology</h3>
              </div>
              <p className="text-slate-600 mb-4">
                We implement modern parking technologies including automated gates, digital payment
                systems, and mobile apps to enhance the parking experience.
              </p>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start text-sm">
                  <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>License plate recognition systems</span>
                </li>
                <li className="flex items-start text-sm">
                  <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Digital payment solutions</span>
                </li>
                <li className="flex items-start text-sm">
                  <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Automated entry/exit systems</span>
                </li>
              </ul>
            </div>

            {/* Maintenance Services */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <Truck className="h-6 w-6 text-blue-700" />
                </div>
                <h3 className="text-xl font-medium">Maintenance Services</h3>
              </div>
              <p className="text-slate-600 mb-4">
                We provide regular maintenance of parking facilities including cleaning, line marking,
                equipment servicing, and infrastructure repairs.
              </p>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start text-sm">
                  <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Regular cleaning and sweeping</span>
                </li>
                <li className="flex items-start text-sm">
                  <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Line marking and signage maintenance</span>
                </li>
                <li className="flex items-start text-sm">
                  <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                  <span>Equipment servicing and repairs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Process</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We follow a systematic approach to deliver tailored parking solutions that meet
              your specific requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-700">1</span>
              </div>
              <h3 className="text-xl font-medium mb-2">Consultation</h3>
              <p className="text-slate-600 text-sm">
                We assess your needs and understand your specific requirements.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-700">2</span>
              </div>
              <h3 className="text-xl font-medium mb-2">Planning</h3>
              <p className="text-slate-600 text-sm">
                We develop a customized solution that addresses your challenges.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-700">3</span>
              </div>
              <h3 className="text-xl font-medium mb-2">Implementation</h3>
              <p className="text-slate-600 text-sm">
                We execute the plan with minimal disruption to your operations.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-700">4</span>
              </div>
              <h3 className="text-xl font-medium mb-2">Management</h3>
              <p className="text-slate-600 text-sm">
                We provide ongoing management and support for optimal performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-700 text-white py-16">
        <div className="container max-w-screen-xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Parking Experience?</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
            Contact our team today to discuss how we can create a customized parking solution for you.
          </p>
          <Button size="lg" variant="outline" className="bg-white text-blue-700 hover:bg-blue-50" asChild>
            <Link to="/contact">Request a Free Quote</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}