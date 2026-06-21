import './home.css';
import heroImg from './img/Gemini_Generated_Image_77bvq377bvq377bv.png'
import RandomRecipe from './HomeRecipe';
import FooterImg from './img/food3.jpg'

export default function Home() {
    return (
        <>
            <div>

                <div className="head-img" style={{ backgroundImage: `url(${heroImg})` }}>
                    <h1>Explore <br /> <span>Culinary</span> Insights</h1>
                </div>
            </div>


            <div>
                <div className="categories">
                    <h1>What to <span> Cook</span>?</h1>
                    <div className="categories-btns">
                        <p>Non-veg</p>
                        <p className="starters">Appetizers</p>
                        <p>Main Courses</p>
                        <p>Sides</p>
                        <p>Vegetarian Delights</p>
                        <p>Vegetarian</p>
                        <p>Desserts</p>
                        <p>SeaFood</p>
                        <p>Vegan</p>
                    </div>
                </div>
            </div>

            <RandomRecipe></RandomRecipe>

            <div>
                <div className="footer">
                <div className="footer-img">
                    <img src={FooterImg} alt="" />
                </div>
                <div className="footer-content">
                    <div className="sign-inContainer">
                        <div className="sign-inContent">
                            <h1>Recipe<span>Vault</span></h1>
                            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Delectus aliquam consequatur nulla quos
                                tempora facere sed praesentium asperiores dicta a voluptatum non officia, sequi dolore
                                repellendus maiores! A, culpa architecto?</p>
                        </div>
                        <div className="input-btn">
                            <div className="input-elem">
                                <input type="text" className="email-site" placeholder="Enter your email address.." />
                            </div>
                            <button className="subscribe-btn">Subscribe</button>
                        </div>
                    </div>
                    <div className="footer-contact-sec">
                        <div className="card comapny-card">
                            <h4>Company</h4>
                            <ul>
                                <li>About Us</li>
                                <li>Our Stories</li>
                                <li>Work with Us</li>
                                <li>User Testimonials</li>
                            </ul>
                        </div>
                        <div className=" card support-card">
                            <h4>Support</h4>
                            <ul>
                                <li>FAQ</li>
                                <li>Membership</li>
                                <li>User Policy</li>
                                <li>Customer Support</li>
                            </ul>
                        </div>
                        <div className="card contact-card">
                            <h4>Contact</h4>
                            <ul>
                                <li>Phone Number</li>
                                <li>Email Address</li>
                                <li>SOcial Media</li>
                                <li>Company Location</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </>
    );
}