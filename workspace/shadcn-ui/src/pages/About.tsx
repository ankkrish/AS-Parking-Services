import { Users, Award, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-16 lg:py-20">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">About AS Parking Services</h1>
            <p className="text-lg text-slate-300">
              Patna's trusted provider of professional parking management solutions since 2010. 
              Learn about our journey, mission, and the team behind our success.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1573167243872-43c6433b9d40?auto=format&fit=crop&q=80&w=600&h=400" 
                alt="AS Parking Services Office" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Our Story</h2>
              <p className="text-slate-600">
                AS Parking Services was founded in 2010 with a vision to transform the parking management
                experience in Patna. What started as a small operation managing a single commercial complex
                has grown into the city's leading parking management service provider.
              </p>
              <p className="text-slate-600">
                Our founder, Mr. Azfar Sajjad, recognized the growing need for organized parking solutions
                in the rapidly developing city. With his background in urban planning and management, he
                assembled a team of experts to create efficient parking systems that maximize space utilization
                while ensuring security and convenience.
              </p>
              <p className="text-slate-600">
                Today, AS Parking Services manages over 20 parking facilities across Bihar, serving
                commercial establishments, residential complexes, and events with our innovative and
                customer-centric approach.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Proprietor's Message */}
      <section className="py-16 bg-white">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-slate-50 p-8 rounded-lg shadow-md">
              <h2 className="text-3xl font-bold mb-6 text-center">A Message from Our Proprietor</h2>
              <div className="prose lg:prose-lg max-w-none text-slate-700">
                <p className="mb-4">
                  At A.S. Parking Services, we are passionate about making parking simple and stress-free. Our mission is to provide convenient, secure, and reliable parking solutions for all your needs. We understand the frustration of managing the parking in your commercial space, so we offer the manpower and management required to handle it with ease.
                </p>
                <p className="mb-4">
                  We differentiate ourselves through competitive pricing, round the clock support and availability and decades of experience handling multiple shopping malls and commercial spaces in Bihar. We pride ourselves on providing excellent customer service and ensuring your parking experience is seamless.
                </p>
                <p className="mb-6">
                  Our dedicated team is committed to providing the best possible parking solutions, and we're always working to improve our service. Ready to experience the difference? Connect with us today.
                </p>
                <div className="text-right">
                  <p className="font-semibold text-lg mb-0">Azfar Sajjad</p>
                  <p className="text-slate-600">Proprietor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 bg-slate-50">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Mission & Values</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We are driven by our commitment to excellence and guided by core values that define
              who we are and how we operate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-medium mb-4 flex items-center">
                <Award className="h-5 w-5 text-blue-700 mr-2" /> Our Mission
              </h3>
              <p className="text-slate-600">
                To provide safe, efficient, and user-friendly parking solutions that enhance urban mobility
                and improve the quality of life for residents and visitors in Patna through innovative
                technology and exceptional customer service.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-medium mb-4 flex items-center">
                <CheckCircle className="h-5 w-5 text-blue-700 mr-2" /> Our Vision
              </h3>
              <p className="text-slate-600">
                To be the leading parking management company in Bihar, setting industry standards for
                innovation, efficiency, and customer satisfaction while contributing to smart urban
                development.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-blue-700" />
              </div>
              <h4 className="text-lg font-medium mb-2">Customer First</h4>
              <p className="text-slate-600 text-sm">
                We prioritize the needs and satisfaction of our customers in every decision we make.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Award className="h-6 w-6 text-blue-700" />
              </div>
              <h4 className="text-lg font-medium mb-2">Excellence</h4>
              <p className="text-slate-600 text-sm">
                We strive for excellence in all aspects of our operations, from staff training to technology implementation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-blue-700" />
              </div>
              <h4 className="text-lg font-medium mb-2">Reliability</h4>
              <p className="text-slate-600 text-sm">
                We are committed to delivering consistent and dependable services that our clients can count on.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6 text-blue-700" />
              </div>
              <h4 className="text-lg font-medium mb-2">Integrity</h4>
              <p className="text-slate-600 text-sm">
                We conduct our business with honesty, transparency, and ethical standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Leadership</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Meet the visionary behind AS Parking Services.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="text-center max-w-md">
              <div className="mb-6 mx-auto w-64 h-64 overflow-hidden rounded-full">
                <img 
                  src="/assets/Azfar Sajjad.png" 
                  alt="Azfar Sajjad" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-medium">Azfar Sajjad</h3>
              <p className="text-blue-700 text-lg">Founder & Proprietor</p>
              <p className="text-slate-600 mt-4">
                With over 20 years of experience in urban planning and management, Azfar leads AS Parking Services with vision and expertise. His innovative approach to parking management has transformed the industry standards in Patna and beyond.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Proud Partners */}
      <section className="py-16 bg-slate-50">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Proud Partners</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We are honored to work with these esteemed locations across Bihar who trust our parking management services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
            <a 
              href="https://maps.app.goo.gl/kuKmNcs1y3ZLqgsLA" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="bg-white p-4 rounded-lg shadow-md h-full flex flex-col">
                <div className="flex-1 flex items-center justify-center mb-4 overflow-hidden rounded-md">
                  <img 
                    src="/assets/partners/PnM Mall.webp" 
                    alt="P & M Mall" 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-lg font-medium text-center group-hover:text-blue-700 transition-colors">P & M Mall</h4>
                <div className="mt-2 text-center text-sm text-slate-500 flex items-center justify-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  View on Maps
                </div>
              </div>
            </a>

            <a 
              href="https://maps.app.goo.gl/pKfrprh2mtEuy84Q6" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="bg-white p-4 rounded-lg shadow-md h-full flex flex-col">
                <div className="flex-1 flex items-center justify-center mb-4 overflow-hidden rounded-md">
                  <img 
                    src="/assets/partners/Khetan Market.jpg" 
                    alt="Khetan Market" 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-lg font-medium text-center group-hover:text-blue-700 transition-colors">Khetan Market</h4>
                <div className="mt-2 text-center text-sm text-slate-500 flex items-center justify-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  View on Maps
                </div>
              </div>
            </a>

            <a 
              href="https://maps.app.goo.gl/6uhugvYAXV1hV4zA9" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="bg-white p-4 rounded-lg shadow-md h-full flex flex-col">
                <div className="flex-1 flex items-center justify-center mb-4 overflow-hidden rounded-md">
                  <img 
                    src="/assets/partners/P Mall.webp" 
                    alt="P Mall, Exhibition Road" 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-lg font-medium text-center group-hover:text-blue-700 transition-colors">P Mall, Exhibition Road</h4>
                <div className="mt-2 text-center text-sm text-slate-500 flex items-center justify-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  View on Maps
                </div>
              </div>
            </a>

            <a 
              href="https://maps.app.goo.gl/vbih93BCJDRKsmSn9" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="bg-white p-4 rounded-lg shadow-md h-full flex flex-col">
                <div className="flex-1 flex items-center justify-center mb-4 overflow-hidden rounded-md">
                  <img 
                    src="/assets/partners/WestSide Jamal Road.jpeg" 
                    alt="Westside, New Dak Bunglow Road" 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-lg font-medium text-center group-hover:text-blue-700 transition-colors">Westside, New Dak Bunglow Road</h4>
                <div className="mt-2 text-center text-sm text-slate-500 flex items-center justify-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  View on Maps
                </div>
              </div>
            </a>

            <a 
              href="https://maps.app.goo.gl/bnADMzcLkDZCMVG49" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="bg-white p-4 rounded-lg shadow-md h-full flex flex-col">
                <div className="flex-1 flex items-center justify-center mb-4 overflow-hidden rounded-md">
                  <img 
                    src="/assets/partners/WestSide Raza Bazar.jpeg" 
                    alt="Westside, Raza Bazar" 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-lg font-medium text-center group-hover:text-blue-700 transition-colors">Westside, Raza Bazar</h4>
                <div className="mt-2 text-center text-sm text-slate-500 flex items-center justify-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  View on Maps
                </div>
              </div>
            </a>

            <a 
              href="https://maps.app.goo.gl/pDrjHJomL9fPvKyp7" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="bg-white p-4 rounded-lg shadow-md h-full flex flex-col">
                <div className="flex-1 flex items-center justify-center mb-4 overflow-hidden rounded-md">
                  <img 
                    src="/assets/partners/Zudio.webp" 
                    alt="Zudio, Boring Road" 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-lg font-medium text-center group-hover:text-blue-700 transition-colors">Zudio, Boring Road</h4>
                <div className="mt-2 text-center text-sm text-slate-500 flex items-center justify-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  View on Maps
                </div>
              </div>
            </a>

            <a 
              href="https://maps.app.goo.gl/8E8S7ZiCgSghve6o8" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="bg-white p-4 rounded-lg shadow-md h-full flex flex-col">
                <div className="flex-1 flex items-center justify-center mb-4 overflow-hidden rounded-md">
                  <img 
                    src="/assets/partners/K P Mall.jpg" 
                    alt="KP Mall" 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-lg font-medium text-center group-hover:text-blue-700 transition-colors">KP Mall</h4>
                <div className="mt-2 text-center text-sm text-slate-500 flex items-center justify-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  View on Maps
                </div>
              </div>
            </a>

            <a 
              href="https://maps.app.goo.gl/6pLJr5giZybTXYAg7" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="bg-white p-4 rounded-lg shadow-md h-full flex flex-col">
                <div className="flex-1 flex items-center justify-center mb-4 overflow-hidden rounded-md">
                  <img 
                    src="/assets/partners/Icon Plaza.jpeg" 
                    alt="Icon Plaza Mall, Muzaffarpur" 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-lg font-medium text-center group-hover:text-blue-700 transition-colors">Icon Plaza Mall, Muzaffarpur</h4>
                <div className="mt-2 text-center text-sm text-slate-500 flex items-center justify-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  View on Maps
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-700 text-white py-16">
        <div className="container max-w-screen-xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Growing Team</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
            We're always looking for talented individuals to join AS Parking Services. 
            Check out our current openings or send your resume.
          </p>
          <p className="text-xl font-bold mb-4">Call us: <a href="tel:+917484843180" className="underline hover:text-white">+91-7484843180</a></p>
          <Button size="lg" variant="outline" className="bg-white text-blue-700 hover:bg-blue-50" asChild>
            <Link to="/contact">Contact Us</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}