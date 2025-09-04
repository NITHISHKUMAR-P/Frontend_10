import React, { useState } from "react";
import "./Restaurant.css";
const restaurants = [
 {
   id: 1,
   name: "Pizza Palace",
   image:
     "https://images.unsplash.com/photo-1601924928376-3c28f4c6e1c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
   menu: [
     {
       id: 1,
       name: "Margherita Pizza",
       image:
         "https://images.unsplash.com/photo-1601924994987-69f67532c7b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
     },
     {
       id: 2,
       name: "Pepperoni Pizza",
       image:
         "https://images.unsplash.com/photo-1601924638867-3ec4bb7e54ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
     },
     {
       id: 3,
       name: "Veggie Pizza",
       image:
         "https://images.unsplash.com/photo-1601924759644-0f2bfa493545?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
     }
   ]
 },
 {
   id: 2,
   name: "Burger Hub",
   image:
     "https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
   menu: [
     {
       id: 1,
       name: "Cheese Burger",
       image:
         "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
     },
     {
       id: 2,
       name: "Chicken Burger",
       image:
         "https://images.unsplash.com/photo-1571091718767-18b5b1465e80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
     },
     {
       id: 3,
       name: "Veggie Burger",
       image:
         "https://images.unsplash.com/photo-1617196039897-95d85f1e4cec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
     }
   ]
 },
 {
   id: 3,
   name: "Sushi World",
   image:
     "https://images.unsplash.com/photo-1579881235141-27f2e3c0b5fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
   menu: [
     {
       id: 1,
       name: "Salmon Sushi",
       image:
         "https://images.unsplash.com/photo-1562158070-57f72e04b7f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
     },
     {
       id: 2,
       name: "Ramen Bowl",
       image:
         "https://images.unsplash.com/photo-1617191519019-0b0a6e9c09d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
     },
     {
       id: 3,
       name: "Nigiri Sushi",
       image:
         "https://images.unsplash.com/photo-1608017996360-87b9d34658d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
     }
   ]
 }
];
const Restaurant = () => {
 const [bgImage, setBgImage] = useState(
   "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
 );
 const [hoveredRestaurant, setHoveredRestaurant] = useState(null);
 return (
<div
     className="restaurant-page"
     style={{ backgroundImage: `url(${bgImage})` }}
>
<h1 className="page-title">🍽️ Explore Restaurants</h1>
     {/* Restaurant Cards */}
<div className="restaurant-grid">
       {restaurants.map((res) => (
<div
           key={res.id}
           className="restaurant-card"
           onMouseEnter={() => {
             setBgImage(res.image);
             setHoveredRestaurant(res);
           }}
>
<h2>{res.name}</h2>
</div>
       ))}
</div>
     {/* Menu Section */}
     {hoveredRestaurant && (
<div className="menu-section">
<h2 className="menu-title">✨ {hoveredRestaurant.name} Menu</h2>
<div className="menu-grid">
           {hoveredRestaurant.menu.map((item) => (
<div key={item.id} className="menu-card">
<img src={item.image} alt={item.name} />
<h3>{item.name}</h3>
</div>
           ))}
</div>
</div>
     )}
     {/* Dark overlay */}
<div className="page-overlay"></div>
</div>
 );
};
export default Restaurant;