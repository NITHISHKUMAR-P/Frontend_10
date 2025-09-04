import React from "react";
import "./Home.css";
const Home = () => {
 return (
<div className="landing-container">
     {/* Animated background circles */}
<div className="bg-circle circle1"></div>
<div className="bg-circle circle2"></div>
<div className="bg-circle circle3"></div>
     {/* Hero Section */}
<div className="content">
<h1 className="title">
         Fresh <span>Food</span>, Fast <span>Delivery</span> 🚀
</h1>
<p className="subtitle">
         Get your favorite meals delivered hot & fresh at your doorstep.
</p>
<button className="cta-btn">🍔 Get Started</button>
</div>
     {/* Floating Food Icons */}
<div className="floating-food">
<span role="img" aria-label="pizza">🍕</span>
<span role="img" aria-label="burger">🍔</span>
<span role="img" aria-label="noodles">🍜</span>
<span role="img" aria-label="fries">🍟</span>
<span role="img" aria-label="taco">🌮</span>
</div>
</div>
 );
};
export default Home;