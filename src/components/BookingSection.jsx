import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Phone, User, Users, Sparkles, MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '+918667799239'; 

const BookingSection = ({ selectedEvent }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventDate: '',
    location: '',
    eventType: 'Wedding',
    teamSize: '10 Members',
    notes: '',
  });

  useEffect(() => {
    if (selectedEvent) {
      setFormData((prev) => ({
        ...prev,
        eventType: selectedEvent.eventType || prev.eventType,
        teamSize: selectedEvent.teamSize || prev.teamSize,
      }));
    }
  }, [selectedEvent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = [
      'வணக்கம் NRK Chandamelam!',
      `பெயர்: ${formData.name}`,
      `தொலைபேசி: ${formData.phone}`,
      `தேதி: ${formData.eventDate}`,
      `இடம்: ${formData.location}`,
      `நிகழ்ச்சி: ${formData.eventType}`,
      `குழு: ${formData.teamSize}`,
      formData.notes ? `குறிப்பு: ${formData.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="booking" className="booking-section">
      <div className="section-container">
        <div className="booking-frame">
          <div className="booking-header">
            <h2>BOOK YOUR EVENT</h2>
            <p>Reserve NRK Chandamelam for your special date</p>
          </div>

          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="name">
                  <User size={15} /> Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="phone">
                  <Phone size={15} /> Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="eventDate">
                  <Calendar size={15} /> Event Date
                </label>
                <input
                  id="eventDate"
                  name="eventDate"
                  type="date"
                  value={formData.eventDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="location">
                  <MapPin size={15} /> Event Location
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="City / Temple / Venue"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="eventType">
                  <Sparkles size={15} /> Event Type
                </label>
                <select
                  id="eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                >
                  <option value="Wedding">Wedding</option>
                  <option value="Temple Festival">Temple Festival</option>
                  <option value="Inauguration">Inauguration</option>
                  <option value="Reception">Reception</option>
                  <option value="Family-Function">Family Function</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="teamSize">
                  <Users size={15} /> Team Size Needed
                </label>
                <select
                  id="teamSize"
                  name="teamSize"
                  value={formData.teamSize}
                  onChange={handleChange}
                >
                  <option value="6 Members">6 Members</option>
                  <option value="8 Members">8 Members</option>
                  <option value="10 Members">10 Members</option>
                  <option value="12+ Members">12+ Members</option>
                </select>
              </div>
            </div>

            <div className="form-field full-width">
              <label htmlFor="notes">Additional Notes (Optional)</label>
              <textarea
                id="notes"
                name="notes"
                rows="3"
                placeholder="Timing, procession details, or special requests..."
                value={formData.notes}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn-whatsapp">
              <MessageCircle size={20} /> Book via WhatsApp
            </button>
            <span className="booking-hint">
              Direct WhatsApp booking for instant confirmation
            </span>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;

