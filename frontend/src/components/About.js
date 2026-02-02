import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  const teamMembers = [
    {
      name: "Priya Sharma",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300",
      description: "Passionate about creating memorable events"
    },
    {
      name: "Rahul Verma",
      role: "Event Director",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300",
      description: "Expert in corporate and wedding events"
    },
    {
      name: "Anjali Patel",
      role: "Creative Director",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300",
      description: "Bringing creativity to every celebration"
    }
  ];

  const features = [
    {
      icon: "🎯",
      title: "Personalized Planning",
      description: "Every event is tailored to your unique vision and requirements"
    },
    {
      icon: "💎",
      title: "Premium Quality",
      description: "We work with the best vendors and venues to ensure excellence"
    },
    {
      icon: "🤝",
      title: "Trusted Partners",
      description: "Network of 500+ verified vendors across multiple cities"
    },
    {
      icon: "📱",
      title: "Easy Management",
      description: "Digital platform for seamless event planning and tracking"
    },
    {
      icon: "💰",
      title: "Best Prices",
      description: "Competitive pricing without compromising on quality"
    },
    {
      icon: "🎉",
      title: "Memorable Experiences",
      description: "Creating unforgettable moments that last a lifetime"
    }
  ];

  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h1 className="about-hero-title">About EventHub</h1>
            <p className="about-hero-subtitle">
              Your trusted partner in creating extraordinary events and unforgettable memories
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2 className="story-title">Our Story</h2>
              <p className="story-description">
                Founded in 2020, EventHub started with a simple mission: to make event planning 
                effortless and enjoyable for everyone. What began as a small team of passionate 
                event planners has now grown into India's leading event discovery platform.
              </p>
              <p className="story-description">
                We believe that every event tells a unique story, and we're here to help you 
                tell yours in the most beautiful way possible. From intimate gatherings to 
                grand celebrations, we've helped thousands of clients create memories that last a lifetime.
              </p>
              <div className="story-stats">
                <div className="story-stat">
                  <h3>10,000+</h3>
                  <p>Events Organized</p>
                </div>
                <div className="story-stat">
                  <h3>50+</h3>
                  <p>Cities Covered</p>
                </div>
                <div className="story-stat">
                  <h3>98%</h3>
                  <p>Client Satisfaction</p>
                </div>
              </div>
            </div>
            <div className="story-image">
              <img 
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600" 
                alt="Our Story" 
                className="story-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose EventHub?</h2>
            <p className="section-subtitle">We make event planning simple, enjoyable, and memorable</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">The passionate people behind your perfect events</p>
          </div>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image-wrapper">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="team-image"
                  />
                </div>
                <div className="team-content">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-description">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2 className="mission-title">Our Mission & Vision</h2>
              <div className="mission-cards">
                <div className="mission-card">
                  <h3>🎯 Mission</h3>
                  <p>
                    To revolutionize event planning by providing innovative solutions that 
                    make organizing events accessible, affordable, and enjoyable for everyone.
                  </p>
                </div>
                <div className="mission-card">
                  <h3>👁️ Vision</h3>
                  <p>
                    To become the world's most trusted event platform, connecting people 
                    through unforgettable experiences and celebrations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Create Something Amazing?</h2>
            <p className="cta-subtitle">
              Join thousands of happy clients who have made their events unforgettable with EventHub
            </p>
            <div className="cta-buttons">
              <Link to="/events" className="btn btn-primary">
                Browse Events
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
