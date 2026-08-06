import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LeadFormModal } from "@/components/LeadFormModal";
import { PlayCircle, Clock, BookOpen, Users, HelpCircle, MapPin, CheckCircle2, ChevronRight, GraduationCap } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-50 selection:bg-teal-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="relative w-10 h-10">
                <Image src="https://www.truesence.com/web/img/about/Truesense%20logo%20icon%20circle%20-01.webp" alt="Logo" fill className="object-contain" />
              </div>
              <span className="font-bold text-xl tracking-tight">FINTECHPRO</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="#" className="text-sm font-medium hover:text-teal-400 transition-colors">Home</Link>
              <Link href="#" className="text-sm font-medium text-slate-400 hover:text-teal-400 transition-colors">About us</Link>
              <Link href="#" className="text-sm font-medium text-slate-400 hover:text-teal-400 transition-colors">Courses</Link>
              <Link href="#" className="text-sm font-medium text-slate-400 hover:text-teal-400 transition-colors">Media</Link>
              <Link href="#" className="text-sm font-medium text-slate-400 hover:text-teal-400 transition-colors">Blog</Link>
              <Link href="#" className="text-sm font-medium text-slate-400 hover:text-teal-400 transition-colors">Contact us</Link>
            </div>
            <div className="flex items-center gap-4">
              <LeadFormModal>
                <Button className="bg-slate-800 hover:bg-slate-700 text-white rounded-full px-6">
                  Login / Sign Up
                </Button>
              </LeadFormModal>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
        <div className="absolute inset-0 bg-teal-900/10 blur-[100px] rounded-full" />
        <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
              <span className="text-teal-400">Master The Future</span><br />
              Of Fintech<br />
              In <span className="text-teal-400">30 Days</span>
            </h1>
            <p className="text-lg text-slate-400 max-w-xl">
              30 days to Fintech success — master digital finance, blockchain, and decentralized technologies.
            </p>
            <LeadFormModal>
              <Button size="lg" className="bg-teal-500 hover:bg-teal-600 text-white rounded-full px-8 py-6 text-lg font-bold group">
                Explore Courses
                <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </LeadFormModal>
          </div>
          <div className="relative h-[400px] lg:h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="https://cdn.corporatefinanceinstitute.com/assets/careers-in-fintech.jpeg"
              alt="Careers in Fintech"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* What Our Students Say */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">What Our <span className="text-teal-400">Students</span> Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="relative aspect-[9/16] bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 flex items-center justify-center group cursor-pointer">
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent z-10" />
                 <PlayCircle className="w-16 h-16 text-teal-500 z-20 group-hover:scale-110 transition-transform drop-shadow-lg" />
                 <span className="absolute bottom-6 left-6 z-20 font-medium">Student Story {item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Fintech Trends */}
      <section className="py-20 max-w-5xl mx-auto px-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl">
           <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-800">
             <h3 className="font-bold text-lg">Global Fintech Trends</h3>
             <div className="flex space-x-2">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
             </div>
           </div>
           <div className="relative aspect-video bg-slate-950 rounded-lg overflow-hidden border border-slate-800/50">
             <Image src="https://www.livemint.com/lm-img/img/2024/11/12/original/g72db17aef703bd44392c3860_1731427998380.jpg" alt="Live Market Chart" fill className="object-cover" />
           </div>
        </div>
      </section>

      {/* Advanced Online Trading Classes */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-4 pt-12">
               <div className="aspect-square rounded-2xl overflow-hidden relative shadow-lg">
                 <Image src="https://www.paymentsjournal.com/wp-content/uploads/2021/11/businessman-hold-fintech-financial-technology-concept-business-investment-banking-payment-cryptocurrency-investment-digital-money-business-concept-virtual-screen-2-scaled.jpg" alt="Fintech Business" fill className="object-cover" />
               </div>
               <div className="aspect-[4/3] rounded-2xl overflow-hidden relative shadow-lg">
                 <Image src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4_zxoA1PstnZv23gOyY9DsIo6q9RNC3uz2A&s" alt="Trading Screen" fill className="object-cover" />
               </div>
             </div>
             <div className="space-y-4">
               <div className="aspect-[4/3] rounded-2xl overflow-hidden relative shadow-lg">
                 <Image src="https://community.nasscom.in/sites/default/files/media/images/768.jpg" alt="Fintech Technology" fill className="object-cover" />
               </div>
               <div className="aspect-square rounded-2xl overflow-hidden relative shadow-lg">
                 <Image src="https://cdn1.expresscomputer.in/wp-content/uploads/2020/07/27125856/EC-Finance-FinTech-Technology-Digital-750.jpg" alt="Digital Finance" fill className="object-cover" />
               </div>
             </div>
          </div>
          <div className="space-y-8">
            <div>
              <span className="text-indigo-400 font-semibold tracking-wider text-sm uppercase">Welcome to FintechPro</span>
              <h2 className="text-4xl font-bold mt-2 leading-tight">
                Advanced <span className="bg-indigo-600 px-2 rounded-md">Fintech</span><br />
                <span className="bg-teal-500 text-slate-950 px-2 rounded-md">Education</span> Platform
              </h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              FintechPro was established by industry experts driven by a passion for financial technology and digital innovation. The future of finance is rapidly evolving, and we aim to keep you ahead of the curve. Our expert team has developed a comprehensive Fintech curriculum that helps beginners and professionals understand AI in finance, digital payments, and blockchain within months.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center bg-slate-900 p-6 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="text-teal-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Call Anytime 24/7</p>
                  <p className="font-bold">+91 89432 16966</p>
                </div>
              </div>
              <div className="space-y-2 text-sm font-medium">
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-400"/> Trusted by Students</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-400"/> Expert Instructor</div>
              </div>
            </div>
            <LeadFormModal>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-8 py-6 font-bold">
                Get More Info
              </Button>
            </LeadFormModal>
          </div>
        </div>
      </section>

      {/* 1500+ Students Section */}
      <section className="py-20 bg-slate-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 relative z-10">
            <span className="text-teal-400 font-semibold tracking-wider text-sm uppercase">Learn from the best</span>
            <h2 className="text-5xl font-extrabold leading-tight">
              1500+ Students.<br />
              <span className="text-teal-400">Expert Mentors.</span><br />
              Real Results.
            </h2>
            <div className="flex items-start gap-3 bg-slate-950/50 p-4 rounded-xl border border-slate-800 max-w-md">
              <span className="text-yellow-500 mt-1">★</span>
              <p className="text-sm text-slate-300">Learn the leading courses in financial technology with our industry-recognized certification.</p>
            </div>
            <LeadFormModal>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-8 py-6 font-bold">
                Get More Info
              </Button>
            </LeadFormModal>
          </div>
          <div className="relative aspect-video bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 flex items-center justify-center group cursor-pointer shadow-2xl z-10">
            <PlayCircle className="w-20 h-20 text-indigo-500 z-20 group-hover:scale-110 transition-transform" />
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-40 mix-blend-overlay group-hover:opacity-60 transition-opacity"></div>
          </div>
        </div>
      </section>

      {/* Master Core Fintech Strategies - Features */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-5xl mx-auto px-4 text-center mb-16">
           <span className="text-indigo-400 font-semibold tracking-wider text-sm uppercase">— Learn Fintech in 30 Days —</span>
           <h2 className="text-4xl font-bold mt-2">Master Core Fintech Strategies</h2>
        </div>
        
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-indigo-950/30 rounded-3xl p-8 md:p-12 border border-indigo-900/50 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
            <div className="space-y-12 flex-1">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-900 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-indigo-300" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">5hrs Recorded Class</h4>
                  <p className="text-slate-400 text-sm mt-2">Access 5 Hours Of Pre-Recorded Classes Anytime, With Quick Support.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-900 flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-indigo-300" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">4 Live Session</h4>
                  <p className="text-slate-400 text-sm mt-2">Participate In 4 Interactive Live Sessions, And Get Assistance.</p>
                </div>
              </div>
            </div>

            <div className="w-48 h-48 rounded-full bg-slate-900 border-4 border-teal-500 shadow-[0_0_50px_rgba(20,184,166,0.3)] flex items-center justify-center z-10 shrink-0">
               <HelpCircle className="w-20 h-20 text-white" />
            </div>

            <div className="space-y-12 flex-1">
               <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-900 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6 text-indigo-300" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Personalised Doubt Clearing</h4>
                  <p className="text-slate-400 text-sm mt-2">Get Your Questions Answered Personally With Fast Responses.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-900 flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6 text-indigo-300" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">1 Year Complete Support</h4>
                  <p className="text-slate-400 text-sm mt-2">Enjoy Complete Support For 1 Year, With Replies To Your Queries.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Most Popular Courses */}
      <section className="py-24 bg-slate-100 text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-indigo-600 font-bold tracking-wider text-sm uppercase">— Start Learning Now —</span>
            <h2 className="text-4xl font-bold mt-2">Most Popular Courses</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Course 1 */}
            <Card className="overflow-hidden border-2 border-indigo-100 hover:border-indigo-500 transition-colors bg-white rounded-2xl shadow-xl">
              <div className="aspect-video bg-slate-800 relative">
                <Image src="https://static.toiimg.com/thumb/msid-122292095,imgsize-149637,width-400,resizemode-4/122292095.jpg" alt="AI Course" fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-teal-500 text-white text-xs font-bold px-2 py-1 rounded-md z-10">AI</div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex text-yellow-400 text-sm">★★★★★ <span className="text-slate-400 ml-1">(5.0)</span></div>
                  <span className="text-indigo-600 font-bold text-sm">COMING SOON</span>
                </div>
                <h3 className="font-bold text-xl mb-6">AI in Finance & Algorithmic Trading</h3>
                <div className="flex items-center gap-4 text-sm text-slate-500 border-t pt-4">
                   <span className="flex items-center gap-1"><Clock className="w-4 h-4"/> --</span>
                   <span className="flex items-center gap-1"><BookOpen className="w-4 h-4"/> --</span>
                </div>
              </CardContent>
            </Card>

            {/* Course 2 */}
            <Card className="overflow-hidden border-2 border-indigo-100 hover:border-indigo-500 transition-colors bg-white rounded-2xl shadow-xl">
              <div className="aspect-video bg-slate-800 relative">
                <Image src="https://thumbs.dreamstime.com/b/business-person-analyzing-data-smartphone-graphic-graph-candle-charts-urban-night-skyline-background-scalp-holding-442561845.jpg" alt="Entry Level Course" fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-teal-500 text-white text-xs font-bold px-2 py-1 rounded-md z-10">ENTRY LEVEL</div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex text-yellow-400 text-sm">★★★★★ <span className="text-slate-400 ml-1">(5.0)</span></div>
                  <span className="text-indigo-600 font-bold text-sm">FREE Course</span>
                </div>
                <h3 className="font-bold text-xl mb-6">Fintech Fundamentals</h3>
                <div className="flex items-center gap-4 text-sm text-slate-500 border-t pt-4">
                   <span className="flex items-center gap-1"><Users className="w-4 h-4"/> Beginners</span>
                   <span className="flex items-center gap-1"><Clock className="w-4 h-4"/> 10M</span>
                   <span className="flex items-center gap-1"><BookOpen className="w-4 h-4"/> Recorded Sessions</span>
                </div>
              </CardContent>
            </Card>

            {/* Course 3 */}
            <Card className="overflow-hidden border-2 border-indigo-100 hover:border-indigo-500 transition-colors bg-white rounded-2xl shadow-xl">
              <div className="aspect-video bg-slate-800 relative">
                <Image src="https://assets.bizclikmedia.net/320/141db3813390c3bae317e3563735cb36:3099e5600104256ff9aa23425a152c48/fintech-ny-25-panels-fintech-strategies.png" alt="Basic Course" fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-teal-500 text-white text-xs font-bold px-2 py-1 rounded-md z-10">BASIC</div>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex text-yellow-400 text-sm">★★★★★ <span className="text-slate-400 ml-1">(5.0)</span></div>
                  <span className="text-indigo-600 font-bold text-sm"></span>
                </div>
                <h3 className="font-bold text-xl mb-6">Blockchain Basics</h3>
                <div className="flex items-center gap-4 text-sm text-slate-500 border-t pt-4">
                   <span className="flex items-center gap-1"><Users className="w-4 h-4"/> Beginners</span>
                   <span className="flex items-center gap-1"><Clock className="w-4 h-4"/> 60M</span>
                   <span className="flex items-center gap-1"><PlayCircle className="w-4 h-4"/> Live Class</span>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="mt-12 text-center">
            <LeadFormModal>
               <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-8 py-6 font-bold">
                 View All Courses
               </Button>
            </LeadFormModal>
          </div>
        </div>
      </section>

      {/* FAQ & Admission Process */}
      <section className="py-24 bg-white text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-12">
           <div className="lg:col-span-2 space-y-8">
             <div>
               <span className="text-indigo-600 font-bold tracking-wider text-sm uppercase">— Asked Questions</span>
               <h2 className="text-4xl font-bold mt-2">Basic FAQ Questions</h2>
             </div>
             
             <Accordion type="single" collapsible className="w-full space-y-4">
                <AccordionItem value="item-1" className="border rounded-lg px-4 bg-slate-50 data-[state=open]:bg-indigo-50 data-[state=open]:border-indigo-200">
                  <AccordionTrigger className="font-bold hover:no-underline py-4">What does the Fintech certification cover?</AccordionTrigger>
                  <AccordionContent className="text-slate-600 leading-relaxed pb-4">
                    The program covers digital banking, blockchain technology, AI in finance, and global payment systems to give you a complete understanding of modern financial technology.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border rounded-lg px-4 bg-slate-50 data-[state=open]:bg-indigo-50 data-[state=open]:border-indigo-200">
                  <AccordionTrigger className="font-bold hover:no-underline py-4">Is FintechPro suitable for complete beginners?</AccordionTrigger>
                  <AccordionContent className="text-slate-600 leading-relaxed pb-4">
                    Yes, we offer entry-level courses like Fintech Fundamentals designed specifically for beginners to build a strong foundation before advancing.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="border rounded-lg px-4 bg-indigo-900 text-white data-[state=open]:bg-indigo-900 data-[state=open]:border-indigo-900">
                  <AccordionTrigger className="font-bold hover:no-underline py-4 text-white">What is the duration of mentorship after completing a course?</AccordionTrigger>
                  <AccordionContent className="text-slate-200 leading-relaxed pb-4">
                    Upon course completion, students gain access to one year of dedicated mentorship, including industry analysis, strategic career guidance, and networking opportunities.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4" className="border rounded-lg px-4 bg-slate-50 data-[state=open]:bg-indigo-50 data-[state=open]:border-indigo-200">
                  <AccordionTrigger className="font-bold hover:no-underline py-4">Do I need any coding experience to join?</AccordionTrigger>
                  <AccordionContent className="text-slate-600 leading-relaxed pb-4">
                    No prior programming experience is necessary for most of our courses. Our curriculum starts from the basics and focuses on business and strategy.
                  </AccordionContent>
                </AccordionItem>
             </Accordion>
           </div>
           <div className="space-y-6">
              <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden text-center flex flex-col items-center justify-center min-h-[300px]">
                 <div className="absolute inset-0 bg-teal-900/20 blur-2xl"></div>
                 <div className="relative z-10 space-y-6">
                   <h3 className="text-3xl font-bold">Want to know<br/>more ?</h3>
                   <p className="text-slate-300 text-sm">Chat with our team to know more about the course details.</p>
                   <LeadFormModal>
                     <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-8 py-6 font-bold w-full">
                       Apply Today
                     </Button>
                   </LeadFormModal>
                 </div>
              </div>
              <div className="bg-slate-900 rounded-3xl p-8 text-white flex justify-between items-center">
                 <div>
                   <h4 className="font-bold text-lg mb-2">Admission Process</h4>
                   <p className="text-sm text-slate-300 flex items-center gap-2 hover:text-teal-400 transition-colors"><span className="underline">+91 89432 16966</span></p>
                   <p className="text-sm text-slate-300 flex items-center gap-2 mt-1">info@truesence.com</p>
                 </div>
                 <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center">
                   <Users className="text-slate-900 w-6 h-6" />
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50 text-slate-900">
         <div className="max-w-7xl mx-auto px-4 text-center mb-16">
            <span className="text-indigo-600 font-bold tracking-wider text-sm uppercase">— Our Testimonial —</span>
            <h2 className="text-4xl font-bold mt-2">Happy Students Feedback</h2>
         </div>
         <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
            {[
              { name: "Yathu R Nair", text: "FintechPro Made Financial Technology Easy To Understand. As A Complete Beginner, I Felt Supported Every Step Of The Way. Now, I Understand The Market!" },
              { name: "JASHID TC", text: "I Had Finance Experience But No Tech Skills. FintechPro Gave Me Strategy And Knowledge—My Career Prospects Have Improved Drastically." },
              { name: "Abdul Samad", text: "More Than Just Training, It Felt Like Joining A Real Tech Community. The Personal Guidance Made All The Difference." }
            ].map((testimonial, i) => (
              <div key={i} className="bg-slate-800 text-white rounded-3xl p-8 relative flex flex-col h-full">
                 <div className="text-4xl text-indigo-500 font-serif mb-4">"</div>
                 <p className="text-slate-300 flex-1">{testimonial.text}</p>
                 <div className="mt-8 bg-white text-slate-900 p-4 rounded-2xl flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-200 rounded-full shrink-0"></div>
                    <div>
                      <h4 className="font-bold">{testimonial.name}</h4>
                      <p className="text-xs text-slate-500">Fintech Student, 03 May 2025</p>
                    </div>
                 </div>
                 {/* Triangle pointer */}
                 <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[16px] border-l-transparent border-t-[16px] border-t-slate-800 border-r-[16px] border-r-transparent"></div>
              </div>
            ))}
         </div>
         <div className="flex justify-center gap-2 mt-12">
           <div className="w-2.5 h-2.5 rounded-full bg-indigo-600 border border-indigo-600"></div>
           <div className="w-2.5 h-2.5 rounded-full border border-slate-400"></div>
           <div className="w-2.5 h-2.5 rounded-full border border-slate-400"></div>
           <div className="w-2.5 h-2.5 rounded-full border border-slate-400"></div>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="relative w-10 h-10">
                  <Image src="https://www.truesence.com/web/img/about/Truesense%20logo%20icon%20circle%20-01.webp" alt="Logo" fill className="object-contain" />
                </div>
                <span className="font-bold text-xl tracking-tight">FINTECHPRO</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                The Leading Educational Platform For Digital Finance, Blockchain, And Next-Generation Technology Strategies.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-full bg-indigo-900/50 flex items-center justify-center text-indigo-400"><MapPin className="w-4 h-4"/></div>
                  <span>+91 894321 6966</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-full bg-indigo-900/50 flex items-center justify-center text-indigo-400"><MapPin className="w-4 h-4"/></div>
                  <span>info@truesence.com</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6 flex items-center gap-2">Course Links</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><Link href="#" className="hover:text-teal-400 transition-colors">› All Courses</Link></li>
                <li><Link href="#" className="hover:text-teal-400 transition-colors">› Fintech Foundations</Link></li>
                <li><Link href="#" className="hover:text-teal-400 transition-colors">› AI & Data Science</Link></li>
                <li><Link href="#" className="hover:text-teal-400 transition-colors">› Blockchain Pro</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 flex items-center gap-2">Quick Links</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><Link href="#" className="hover:text-teal-400 transition-colors">› Home</Link></li>
                <li><Link href="#" className="hover:text-teal-400 transition-colors">› About Us</Link></li>
                <li><Link href="#" className="hover:text-teal-400 transition-colors">› Courses</Link></li>
                <li><Link href="#" className="hover:text-teal-400 transition-colors">› Media</Link></li>
                <li><Link href="#" className="hover:text-teal-400 transition-colors">› Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-teal-400 transition-colors">› Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 flex items-center gap-2">Our Location</h4>
              <div className="aspect-video bg-slate-800 rounded-lg overflow-hidden relative border border-slate-700 flex items-center justify-center text-slate-500">
                 [ Google Map Placeholder ]
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-800 text-sm text-slate-500 gap-4">
             <p>Copyright © 2025 <span className="text-teal-500 font-medium">FintechPro</span>. Developed By <span className="text-teal-500 font-medium">Vyrox Technologies</span>.</p>
             <div className="flex gap-4">
               <Link href="#" className="hover:text-white transition-colors">Facebook</Link>
               <Link href="#" className="hover:text-white transition-colors">Instagram</Link>
               <Link href="#" className="hover:text-white transition-colors">Youtube</Link>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
