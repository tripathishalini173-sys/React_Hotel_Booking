import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";

// images
import deluxeImg from "./images/img1.png";
import suiteImg from "./images/img2.png";
import standardImg from './images/img3.png'

function App() {
  const rooms = [
    { title: "Deluxe Room", description: "A comfortable room with modern amenities.", price: 120, img: deluxeImg },
    { title: "Suite", description: "Spacious suite with a living area.", price: 220, img: suiteImg },
    { title: "Standard Room", description: "Cozy room with essential amenities.", price: 80, img: standardImg },
  ];

  const [bookingMessage, setBookingMessage] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactLoading, setContactLoading] = useState(false);

  // Handle booking form submission
  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.fullName.value.trim();
    const email = form.email.value.trim();
    const roomType = form.roomType.value;
    const checkIn = form.checkIn.value;
    const checkOut = form.checkOut.value;

    if (new Date(checkOut) <= new Date(checkIn)) {
      alert("Check-out date must be after check-in date.");
      return;
    }

    const bookingData = { name, email, roomType, checkIn, checkOut };

    try {
      const response = await fetch("http://localhost:4001/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      if (!response.ok) throw new Error(`Error: ${response.status}`);
      const result = await response.json();
      setBookingMessage(`Booking successful! Booking ID: ${result.id || "N/A"}`);
      form.reset();
    } catch (error) {
      console.error("Booking failed:", error);
      setBookingMessage("Booking failed. Please try again later.");
    }
  };

  // Handle contact form submission (send email)
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactLoading(true);
    const form = e.target;
    const name = form.contactName.value.trim();
    const email = form.contactEmail.value.trim();
    const message = form.contactMessage.value.trim();

    console.log(name,email,message);

    if (!name || !email || !message) {
      setContactMessage("Please fill in all fields.");
      setContactLoading(false);
      return;
    }

    const contactData = { name, email, message };

    try {
      const response = await fetch("http://localhost:4001/users/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData),
      });

      if (!response.ok) throw new Error(`Error: ${response.status}`);
      const result = await response.json();
      setContactMessage(`Message sent successfully! Thank you, ${name}.`);
      form.reset();
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setContactMessage("Failed to send message. Please try again later.");
    } finally {
      setContactLoading(false);
    }
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow">
        <div className="container">
          <a className="navbar-brand" href="#home">Hotel Luxuria-India</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#rooms">Rooms</a></li>
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#booking">Booking</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="bg-primary text-white text-center py-5" style={{ marginTop: "70px", width:"100%", height:"40vh"}}>
        <div className="container">
          <h1>Welcome to Hotel Luxuria</h1>
          <p className="lead">Experience luxury and comfort in the heart of Delhi city.</p>
          <a href="#booking" className="btn btn-light btn-lg mt-3">Book Now</a>
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className="bg-light py-5">
        <div className="container">
          <h2 className="text-center mb-5">Our Rooms</h2>
          <div className="row g-4">
            {rooms.map((room, index) => (
              <div className="col-md-4" key={index}>
                <div className="card shadow-sm h-100">
                  <img src={room.img} alt={room.title} className="card-img-top room-img" style={{ height: "230px", objectFit: "cover" }} />
                  <div className="card-body text-center">
                    <h5 className="card-title">{room.title}</h5>
                    <p className="card-text">{room.description}</p>
                    <p className="fw-bold">${room.price}/night</p>
                    <a href="#booking" className="btn btn-primary">Book Now</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-5">
        <div className="container">
          <h2 className="text-center mb-4">About Us</h2>
          <p>
            Hotel Luxuria has been offering top-notch hospitality services since 2020.
            Our dedicated staff ensures your stay is comfortable and memorable.
          </p>
          <p>
            Located in Delhi, India, with easy access to major attractions, our hotel is the perfect
            choice for both business and leisure travelers.
          </p>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="bg-light py-5">
        <div className="container">
          <h2 className="text-center mb-4">Book Your Stay</h2>
          <form onSubmit={handleBookingSubmit} className="mx-auto" style={{ maxWidth: "600px" }}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input type="text" name="fullName" className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input type="email" name="email" className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Room Type</label>
              <select name="roomType" className="form-select" required>
                <option value="">Select Room</option>
                {rooms.map((room, i) => <option key={i} value={room.title}>{room.title}</option>)}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Check-In Date</label>
              <input type="date" name="checkIn" className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Check-Out Date</label>
              <input type="date" name="checkOut" className="form-control" required />
            </div>
            <button type="submit" className="btn btn-success w-100">Book Now</button>
          </form>
          {bookingMessage && <div className="alert alert-success mt-3">{bookingMessage}</div>}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-white py-5">
        <div className="container">
          <h2 className="text-center mb-4">Contact Us</h2>
          <p className="text-center mb-4">Have questions? Reach out to us!</p>
          <form onSubmit={handleContactSubmit} className="mx-auto" style={{ maxWidth: "600px" }}>
            <div className="mb-3">
              <label className="form-label">Your Name</label>
              <input type="text" name="contactName" className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" name="contactEmail" className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea name="contactMessage" rows="4" className="form-control" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100" disabled={contactLoading}>
              {contactLoading ? "Sending..." : "Send Message"}
            </button>
          </form>
          {contactMessage && <div className="alert alert-success mt-3">{contactMessage}</div>}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3">All rights reserved.</footer>
    </div>
  );
}

export default App;
