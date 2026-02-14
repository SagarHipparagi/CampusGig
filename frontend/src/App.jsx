import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-white border-b border-border">
      <div className="max-w-container mx-auto px-24 py-16">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-semibold text-primary">CampusGig</div>
          <div className="flex items-center gap-40">
            <a href="#jobs" className="text-base text-secondary hover:text-primary transition-all">Browse Jobs</a>
            <a href="#categories" className="text-base text-secondary hover:text-primary transition-all">Categories</a>
            <a href="#about" className="text-base text-secondary hover:text-primary transition-all">About</a>
            <button className="bg-primary text-white px-24 py-10 rounded-lg text-base font-medium hover:opacity-90 transition-all">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <div className="bg-white pt-80 pb-80">
      <div className="max-w-container mx-auto px-24 text-center">
        <h1 className="text-5xl font-semibold text-primary mb-20 leading-tight">
          Find Your Perfect<br />Student Job in Bengaluru
        </h1>
        <p className="text-xl text-secondary mb-48 max-w-2xl mx-auto">
          Connect with local employers for flexible part-time opportunities
        </p>

        <div className="max-w-3xl mx-auto">
          <div className="flex gap-12 bg-white p-12 rounded-xl shadow-md">
            <input
              type="text"
              placeholder="Search for jobs, companies, or keywords..."
              className="flex-1 px-20 py-16 border-0 focus:outline-none text-base bg-transparent"
              style={{ minHeight: '56px' }}
            />
            <button className="bg-primary text-white px-40 py-16 rounded-lg text-base font-medium hover:opacity-90 transition-all">
              Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatsSection() {
  return (
    <div className="bg-gray-bg py-64">
      <div className="max-w-container mx-auto px-24">
        <div className="grid grid-cols-3 gap-40 max-w-4xl mx-auto text-center">
          <div>
            <div className="text-4xl font-semibold text-primary mb-8">200+</div>
            <div className="text-sm text-secondary">Active Jobs</div>
          </div>
          <div>
            <div className="text-4xl font-semibold text-primary mb-8">500+</div>
            <div className="text-sm text-secondary">Students Hired</div>
          </div>
          <div>
            <div className="text-4xl font-semibold text-primary mb-8">100+</div>
            <div className="text-sm text-secondary">Companies</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function JobCard({ title, company, location, date, pay, type, featured }) {
  return (
    <div className={`bg-white p-24 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer ${featured ? 'border-2 border-primary' : ''}`}>
      <div className="flex justify-between items-start mb-12">
        <div className="flex-1">
          <h3 className="text-xl font-medium text-primary mb-6">{title}</h3>
          <p className="text-base text-secondary mb-12">{company}</p>
          <div className="flex items-center gap-8 text-sm text-secondary">
            <span>{location}</span>
            <span>•</span>
            <span>{date}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xl font-semibold text-primary mb-4">₹{pay}/hr</div>
          <span className="inline-block bg-gray-bg px-12 py-4 rounded text-sm font-medium text-secondary">{type}</span>
        </div>
      </div>
      <div className="flex justify-end mt-16">
        <button className="text-primary text-base font-medium hover:underline">Apply →</button>
      </div>
    </div>
  );
}

function JobsSection() {
  const jobs = [
    {
      title: 'Campus Ambassador',
      company: 'TechCorp Solutions',
      location: 'HSR Layout',
      date: '2 days ago',
      pay: '200',
      type: 'Part-time',
      featured: true
    },
    {
      title: 'Content Writer',
      company: 'Digital Marketing Co',
      location: 'Koramangala',
      date: '3 days ago',
      pay: '250',
      type: 'Freelance',
      featured: false
    },
    {
      title: 'Event Coordinator',
      company: 'Events R Us',
      location: 'Indiranagar',
      date: '1 week ago',
      pay: '300',
      type: 'Weekend',
      featured: true
    },
    {
      title: 'Mathematics Tutor',
      company: 'EduLearn',
      location: 'Jayanagar',
      date: '4 days ago',
      pay: '350',
      type: 'Flexible',
      featured: false
    },
    {
      title: 'Social Media Intern',
      company: 'StartupHub',
      location: 'Whitefield',
      date: '5 days ago',
      pay: '180',
      type: 'Part-time',
      featured: false
    },
    {
      title: 'Graphic Designer',
      company: 'Creative Studio',
      location: 'MG Road',
      date: '1 week ago',
      pay: '280',
      type: 'Project-based',
      featured: false
    },
  ];

  return (
    <div id="jobs" className="py-80 bg-white">
      <div className="max-w-container mx-auto px-24">
        <div className="mb-48">
          <h2 className="text-3xl font-semibold text-primary mb-12">Latest Opportunities</h2>
          <p className="text-base text-secondary">Fresh job listings updated daily</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
          {jobs.map((job, idx) => (
            <JobCard key={idx} {...job} />
          ))}
        </div>

        <div className="text-center mt-48">
          <button className="bg-gray-bg text-primary px-32 py-12 rounded-lg text-base font-medium hover:bg-opacity-80 transition-all">
            View All Jobs
          </button>
        </div>
      </div>
    </div>
  );
}

function Categories() {
  const categories = [
    { name: 'Marketing', count: 45, icon: '📢' },
    { name: 'Teaching', count: 32, icon: '📚' },
    { name: 'Technology', count: 28, icon: '💻' },
    { name: 'Design', count: 19, icon: '🎨' },
    { name: 'Events', count: 24, icon: '🎉' },
    { name: 'Sales', count: 15, icon: '💼' },
  ];

  return (
    <div id="categories" className="py-80 bg-gray-bg">
      <div className="max-w-container mx-auto px-24">
        <div className="mb-48">
          <h2 className="text-3xl font-semibold text-primary mb-12">Browse by Category</h2>
          <p className="text-base text-secondary">Explore opportunities in your field of interest</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-16">
          {categories.map((cat, idx) => (
            <div key={idx} className="p-20 bg-white rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer text-center">
              <div className="text-3xl mb-12">{cat.icon}</div>
              <h3 className="text-base font-medium text-primary mb-4">{cat.name}</h3>
              <p className="text-sm text-secondary">{cat.count} jobs</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Student, RVCE',
      text: 'Found my first freelance gig within a week. The platform made it incredibly easy to connect with genuine employers.'
    },
    {
      name: 'Rahul Kumar',
      role: 'Student, Christ University',
      text: 'Perfect for balancing studies and earning. The flexible options are exactly what I needed as a student.'
    },
    {
      name: 'Anjali Desai',
      role: 'Student, MSRIT',
      text: 'Great experience! The jobs are legitimate and the application process is straightforward. Highly recommend!'
    },
  ];

  return (
    <div className="py-80 bg-white">
      <div className="max-w-container mx-auto px-24">
        <div className="mb-48 text-center">
          <h2 className="text-3xl font-semibold text-primary mb-12">What Students Say</h2>
          <p className="text-base text-secondary">Success stories from our community</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
          {testimonials.map((test, idx) => (
            <div key={idx} className="bg-white border border-border p-24 rounded-lg">
              <p className="text-base text-secondary mb-20 leading-relaxed">"{test.text}"</p>
              <div className="border-t border-border pt-16">
                <div className="text-base font-medium text-primary">{test.name}</div>
                <div className="text-sm text-secondary mt-4">{test.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-primary text-white py-64">
      <div className="max-w-container mx-auto px-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-48 mb-48">
          <div>
            <h3 className="text-xl font-semibold mb-16">CampusGig</h3>
            <p className="text-sm opacity-80 leading-relaxed">
              Connecting students with flexible job opportunities across Bengaluru
            </p>
          </div>
          <div>
            <h4 className="text-base font-medium mb-16">For Students</h4>
            <div className="space-y-8">
              <a href="#jobs" className="block text-sm opacity-80 hover:opacity-100">Browse Jobs</a>
              <a href="#" className="block text-sm opacity-80 hover:opacity-100">How It Works</a>
              <a href="#" className="block text-sm opacity-80 hover:opacity-100">Success Stories</a>
            </div>
          </div>
          <div>
            <h4 className="text-base font-medium mb-16">For Employers</h4>
            <div className="space-y-8">
              <a href="#" className="block text-sm opacity-80 hover:opacity-100">Post a Job</a>
              <a href="#" className="block text-sm opacity-80 hover:opacity-100">Pricing</a>
              <a href="#" className="block text-sm opacity-80 hover:opacity-100">Hire Talent</a>
            </div>
          </div>
          <div>
            <h4 className="text-base font-medium mb-16">Contact</h4>
            <p className="text-sm opacity-80 mb-8">contact@campusgig.in</p>
            <p className="text-sm opacity-80 mb-8">+91 80 1234 5678</p>
            <p className="text-sm opacity-80">Bengaluru, Karnataka</p>
          </div>
        </div>

        <div className="pt-24 border-t border-white border-opacity-20 text-center">
          <p className="text-sm opacity-80">© 2026 CampusGig. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <JobsSection />
      <Categories />
      <Testimonials />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Router>
  );
}

export default App;
