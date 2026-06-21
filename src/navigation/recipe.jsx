import InstructionsVideo from './instructions';
import './recipe.css';
import Instructions from './instructions';
import Cusine from './img/cooking-pot.svg'
import Origin from './img/user.svg'
import Category from './img/star.svg'
import PrepTime from './img/clock.svg'
import CookTime from './img/chef-hat(red).svg'

export default function Recipe() {
    return (
        <>

            <div className="hero-img">
                <p>Let's Cook</p>
                <h1 id="recipe-name">Fresh Salad with Tahini Sauce</h1>
            </div>

            <div className="recipe-info">
                <div className="info info-cusine">
                    <div className="img-info">
                        <img src={ Cusine } alt="" />
                    </div>
                    <div className="info-content">
                        <p className="info-tag-recipe">Cusine</p>
                        <p className="info-recipe cusine"></p>
                    </div>
                </div>
                <div className="info info-origin">
                    <div className="img-info">
                        <img src={ Origin } alt="" />
                    </div>
                    <div className="info-content">
                        <p className="info-tag-recipe">Origin</p>
                        <p className="info-recipe origin"></p>
                    </div>
                </div>
                <div className="info info-category">
                    <div className="img-info">
                        <img src={ Category } alt="" />
                    </div>
                    <div className="info-content">
                        <p className="info-tag-recipe">Category</p>
                        <p className="info-recipe category"></p>
                    </div>
                </div>
                <div className="info info-Prep-time">
                    <div className="img-info">
                        <img src={ PrepTime } alt="" />
                    </div>
                    <div className="info-content">
                        <p className="info-tag-recipe">Prep Time</p>
                        <p className="info-recipe">15 Minutes</p>
                    </div>
                </div>
                <div className="info info-cook-time">
                    <div className="img-info">
                        <img src={ CookTime } alt="" />
                    </div>
                    <div className="info-content">
                        <p className="info-tag-recipe">Cook Time</p>
                        <p className="info-recipe">10 Minutes</p>
                    </div>
                </div>
            </div>

            <div className="content-bout-recipe">
                <div className="content-card">
                    <div className="recipe-content">
                        <p>This foolproof recipe combines accessible ingredients with straightforward techniques to deliver maximum flavor with minimal fuss. Perfectly customizable and beginner-friendly, it strikes the ultimate balance between comfort and creativity. Whether you're cooking a quick weekday meal or entertaining guests, this reliable classic guarantees a delicious result every single time.</p>
                    </div>
                    <div className="tag-download-share">
                        <div className="recipe-tags">
                            <div>
                                <p>Tags</p>
                                <p className="about-tags">Mexican Food, Spicy, Tacos, Seafood, Featured Food</p>
                            </div>
                        </div>
                        <div className="recipe-pdf-download">
                            <div className="download-pdf-btn">
                                <div className="download-content">
                                    <p>Download Recipe PDF</p>
                                </div>
                                <div className="download-img">
                                    <img src="./img/chef-hat.svg" alt="" />
                                </div>
                            </div>
                            <div className="link-share">
                                <button><img src="./img/link.svg" alt="" /></button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="chef-image">
                    <img src="./img/Gemini_Generated_Image_kbnuxkbnuxkbnuxk.png" alt="" />
                </div>
            </div>

            <div className="ingredients-nutrition">
                <div className="ingredients">
                    <h2>Ingredients & Measurements</h2>
                    <div className="ingredients-list">
                        <ul className="list">
                            <li>1. 1 lb ground beef 70-80% lean</li>
                            <li>2. 2 tbsp olive oil</li>
                            <li>3. 1 tbsp smoked paprika</li>
                            <li>4. 1 tbsp cumin</li>
                            <li>5. 1/2 cayenne pepper</li>
                            <li>6. Salt and pepper to taste</li>
                            <li>7. 8 small flour tortillas</li>
                            <li>8. 1 cup shredded lettuce</li>
                            <li>9. 1 cup diced tomatoes</li>
                            <li>10. 1/2 cup chopped red onion</li>
                            <li>11. 1/4 cup chopped fresh cilantro</li>
                            <li>12. 1 avocado, sliced</li>
                            <li>13.</li>
                            <li>14.</li>
                            <li>15.</li>
                            <li>16.</li>
                            <li>17.</li>
                            <li>18.</li>
                            <li>19.</li>
                            <li>20.</li>
                        </ul>
                    </div>
                </div>
                <div className="nutritional-value">
                    <h2>Nutritional Info</h2>
                    <div>
                        <ul>
                            <li>Calories 320</li>
                            <li>Protien 25g</li>
                            <li>Fat 115g</li>
                            <li>Fiber 5g</li>
                            <li>Sugars 2g</li>
                            <li>Carbohydrates 20g</li>
                        </ul>
                    </div>
                </div>
            </div>

            <InstructionsVideo></InstructionsVideo>

            <div className="review">
                <div className="review-head">
                    <h1>Cooking <span>Reviews</span></h1>
                </div>
                <div className="review-img-content">
                    <div className="review-img">
                        <img src="./img/food3.jpg" />
                    </div>
                    <div className="review-content-person">
                        <div className="review-content">
                            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Natus laudantium saepe consequuntur
                                veniam blanditiis, distinctio, eius cupiditate nobis doloribus sunt perferendis reiciendis quasi
                                debitis dicta exercitationem facilis, est suscipit voluptatum.</p>
                        </div>
                        <div className="review-person">
                            <div className="person-img">
                                <img src="./img/Gemini_Generated_Image_kbnuxkbnuxkbnuxk.png" />
                            </div>
                            <div className="person-name-date">
                                <div className="person-name">
                                    <p>Thomas Alva Edison</p>
                                </div>
                                <div className="date">
                                    <p>13 April 2008</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-recipe">
                <div className="footer-container">
                    <div className="footer-company">
                        <h1>RECIPE<span>book</span></h1>
                        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Delectus aliquam consequatur nulla quos
                            tempora facere sed praesentium asperiores dicta voluptatum non officia?</p>
                    </div>
                    <div className="footer-patent">
                        <p>Copyright © 2026 Recipebook. All rights reserved.</p>
                    </div>
                </div>
                <div className="footer-card">
                    <div className="contact-support-company">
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

                    <div className="input-bttn">
                        <div className="input-elem">
                            <input type="text" className="email-site" placeholder="Enter your email address.." />
                        </div>
                        <button className="subscribe-bttn">Subscribe</button>
                    </div>
                </div>
            </div>
        </>
    );
}
