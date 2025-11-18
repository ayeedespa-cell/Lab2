import React from 'react';
import './EventPlanner.css'; // Import CSS file for styling

const EventPlanner = () => {
    return (
        <div className="event-planner-container">
            <header>
                <h1>Welcome to Event Planner</h1>
            </header>

            <section className='discription'>
                {/* Description Section */}
                <p>
                    Plan and organize your events effortlessly with event planner. From birthdays to corporate meetings, we've covered.
                </p>
                <button className="get-started-button">Get Started</button>
            </section>
            <section className="events_categories">
                {/* Social event types */}
                <ul>
                    <h2>Social Events</h2>
                    <li>Birthday Parties</li>
                    <li>Anniversary Celebrations</li>
                    <li>Wedding Receptions</li>
                    <li>Baby Showers</li>
                    <li>Graduation Parties</li>
                    <li>Family Reunions</li>
                </ul>
                {/* Entertainment-based event types */}
                <ul>
                    <h2>Entertainment events:</h2>
                    <li>Concerts</li>
                    <li>Music Festivals</li>
                    <li>Film Festivals</li>
                    <li>Comedy Shows</li>
                    <li>Art Exhibitions</li>
                    <li>Cultural events</li>
                </ul>
                {/* Community-focused event types */}    
                <ul>
                    <h2>Community Events</h2>
                    <li>Fundraising events</li>
                    <li>Charity galas</li>
                    <li>Volunteer drives</li>
                    <li>Nelghborhood block parties</li>
                    <li>Community festival</li>
                    <li>Cultural celebrations</li>
                </ul>
            </section>
            <section className="features">
                <h2>Features</h2>
                <ul>
                    <li>Easy event creation and management</li>
                    <li>Customizable event templates</li>
                    <li>Guest list management</li>
                    <li>Real-time Collaboration</li>
                    <li>Reminders and notifications</li>
                </ul>
            </section>
            <section className="testimonials">
                <h2>Testimonials</h2>
                <div className="testimonial">
                    <p>"Event Planner made organizing my wedding a breeze. Highly recommended!"</p>
                    <p className="author">- Emily Johnson</p>
                </div>
                <div className="testimonial">
                    <p>"I use Event Planner for all my corporate events. It saves me so much time and effort!"</p>
                    <p className="author">- John Smith</p>
                </div>
            </section>
            <section className="contact">
                <h2>Contact Us</h2>
                <form>
                    <input type="text" placeholder="Name" />
                    <input type="email" placeholder="Email" />
                    <textarea placeholder="Message"></textarea>
                    <button className="submit-button">Send</button>
                </form>
            </section>
    

        </div>
    );
};

export default EventPlanner;
