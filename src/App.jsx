import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const teamMembers = [
    {
      id: 1,
      name: "Shashwat Panigrahi",
      image: "https://i.pravatar.cc/300?img=12",
      description:
        "Building cutting-edge AI solutions for the real estate industry."
    },
    {
      id: 2,
      name: "Samuel E Katsaros",
      image: "https://i.pravatar.cc/300?img=11",
      description:
        "Managing financial operations and driving sustainable growth."
    },
    {
      id: 3,
      name: "Yusuf Fakhriddinov",
      image: "https://i.pravatar.cc/300?img=13",
      description:
        "Leading the vision and strategy for revolutionizing real estate with AI."
    }
  ];

  function bookCall(name) {
    alert("You are booking a call with " + name);
  }

  return (
    <div className="website">

      {/* Navigation */}
      <nav className="navbar">

        <h1 className="logo">BRIX</h1>

        <div className="nav-links">
          <a href="#what-we-do">What We Do</a>
          <a href="#pricing">Pricing</a>
          <a href="#team">Our Team</a>
        </div>

        <button className="demo-button">
          Try Demo ↗
        </button>

      </nav>

      {/* Team Section */}
      <section className="team-section" id="team">

        <h2>Team</h2>

        <div className="team-container">

          {teamMembers.map((member) => (

            <div className="team-card" key={member.id}>

              <img
                src={member.image}
                alt={member.name}
                className="profile-image"
              />

              <h3>{member.name}</h3>

              <p>{member.description}</p>

              <div className="social-icons">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                  in
                </a>

                <a href="https://x.com" target="_blank" rel="noreferrer">
                  𝕏
                </a>
              </div>

              <button
                className="book-button"
                onClick={() => bookCall(member.name)}
              >
                Book a call
              </button>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default App
