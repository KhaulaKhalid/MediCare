import { useState } from "react";
import "../styles/BookAppointment.css";
              
     function BookAppointment() {
    const [formData, setFormData] = useState({
                  name: "",
                  email: "",
                  phone: "",
                  department: "",
                  date: "",
                  time: "",
                  message: "",
                });
              
                const handleChange = (e) => {
                  setFormData({ ...formData, [e.target.name]: e.target.value });
                };
              
                const handleSubmit = (e) => {
                  e.preventDefault();
                  console.log(formData);
                  alert("Appointment request submitted! We'll contact you soon.");
                };
              
                return (
                  <div className="booking-page">
                    <div className="booking-header">
                      <h1 className="booking-title">Book an Appointment</h1>
                      <p className="booking-subtitle">
                        Fill out the form below and our team will get back to you shortly.
                      </p>
                    </div>
              
                    <div className="booking-card">
                      <form className="booking-form" onSubmit={handleSubmit}>
                        <div className="booking-row">
                          <div>
                            <label className="booking-label">Full Name</label>
                            <input
                              type="text"
                              name="name"
                              placeholder="Enter your full name"
                              className="booking-input"
                              value={formData.name}
                              onChange={handleChange}
                              required
                            />
                          </div>
                          <div>
                            <label className="booking-label">Email</label>
                            <input
                              type="email"
                              name="email"
                              placeholder="Enter your email"
                              className="booking-input"
                              value={formData.email}
                              onChange={handleChange}
                              required
                            />
                          </div>
                        </div>
              
                        <div className="booking-row">
                          <div>
                            <label className="booking-label">Phone</label>
                            <input
                              type="text"
                              name="phone"
                              placeholder="Enter your phone number"
                              className="booking-input"
                              value={formData.phone}
                              onChange={handleChange}
                              required
                            />
                          </div>
                          <div>
                            <label className="booking-label">Department</label>
                            <select
                              name="department"
                              className="booking-select"
                              value={formData.department}
                              onChange={handleChange}
                              required
                            >
                              <option value="">Select Department</option>
                              <option value="physiotherapy">Physiotherapy</option>
                              <option value="nursing">Nursing Care</option>
                              <option value="emergency">Emergency Care</option>
                              <option value="checkup">General Checkup</option>
                            </select>
                          </div>
                        </div>
              
                        <div className="booking-row">
                          <div>
                            <label className="booking-label">Preferred Date</label>
                            <input
                              type="date"
                              name="date"
                              className="booking-input"
                              value={formData.date}
                              onChange={handleChange}
                              required
                            />
                          </div>
                          <div>
                            <label className="booking-label">Preferred Time</label>
                            <input
                              type="time"
                              name="time"
                              className="booking-input"
                              value={formData.time}
                              onChange={handleChange}
                              required
                            />
                          </div>
                        </div>
              
                        <div>
                          <label className="booking-label">Message (Optional)</label>
                          <textarea
                            name="message"
                            placeholder="Tell us more about your condition or requirements"
                            rows="4"
                            className="booking-textarea"
                            value={formData.message}
                            onChange={handleChange}
                          ></textarea>
                        </div>
              
                        <button type="submit" className="booking-btn">
                          Confirm Appointment
                        </button>
                      </form>
                    </div>
                  </div>
                );
              }
 export default BookAppointment;