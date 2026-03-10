import React, { useState } from "react";
import "./Home1.css";

import cake from "./assets/macron.jpg";
import small from "./assets/small.jpg";
import occasion from "./assets/Occasion.jpg";
import cup from "./assets/cup.jpg";
import back from "./assets/back2.jpg";
import sec from "./assets/sec.jpg";
import secd from "./assets/sec3.jpg";
import map from './assets/map.png'
import dealer from "./assets/deal.png";
import vegan from "./assets/vegan.png";
import lemon from "./assets/lemon.png";
import wedding from "./assets/wedding.png";
import fruit from "./assets/fruit.png";
import named from "./assets/unnamed.png";
import bun from "./assets/bun.png";
import b1 from "./assets/b1.png";
import b2 from "./assets/b2.png";
import b3 from "./assets/b3.png";
import b4 from "./assets/b4.png";
import b5 from "./assets/b5.png";
import b6 from "./assets/b6.png";

import limit from "./assets/limit.png"

import c1 from "./assets/c1.png"
import c2 from "./assets/c2.png"
import c3 from "./assets/c3.png"

export default function Home1() {

  const [open, setOpen] = useState(null);

  const offerData = [
  { name: "Pancakes", icon: "🥞" },
  { name: "Muffin", icon: "🥐" },
  { name: "Pumpkin cakes", icon: "🎃" },
  { name: "Cupcakes", icon: "🍣" },
  { name: "Normal Cakes", icon: "🎂" },
  { name: "Birthday Cake", icon: "🥞" }
];


  const toggle = (index) => {
    setOpen(open === index ? null : index);
  };

  const accordionData = [
    {
      title: "Where buy our Cake?",
      content: (
        <div className="map-box">
          <img src={map} alt="world map" className="map-image" />

          <div className="country-grid">
            <p> Germany (26)</p>
            <p> France (19)</p>
            <p> Italy (54)</p>
            <p> England (76)</p>
            <p> Canada (61)</p>
            <p> Brazil (46)</p>
            <p> Russia (17)</p>
            <p> Africa (92)</p>
            <p> USA (124)</p>
            <p> Denmark (23)</p>
            <p> Finland (41)</p>
            <p> Asia (101)</p>
          </div>
        </div>
      ),
    },
    {
      title: "Become our dealer",
      content: (
        <div className="dealer-box">

          <div className="dealer-top">
            <img src={dealer} alt="cupcake" className="dealer-img"/>

            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p>
          </div>

          <p className="dealer-bottom">
           five centuries, Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries.
          </p>

        </div>
      ),
    },
    {
      title: "Get your discount",
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    },
  ];

return (
<>
  {/* HERO */}
  <section className="hero">
    <div className="hero-overlay">
      <h4>Cakes & Pizza</h4>
      <h1>Welcome To Bakery</h1>
      <p>The Best Coffee In INDIA</p>

      <div className="hero-buttons">
        <button className="btn-primary">About Us</button>
        <button className="btn-secondary">Subscribe Now</button>
      </div>
    </div>
  </section>


  {/* CARDS + PARTY */}
  <section
    className="cards-bg"
    style={{ backgroundImage: `url(${named})` }}
  >

    <div className="cards-section">
      {[cake, small, occasion, cup].map((img, i) => (
        <div className="card" key={i}>
          <img src={img} alt="" />
          <div className="card-overlay">
            <h2>Cake Item</h2>
            <p>Lorem Ipsum is simply</p>
            <button>More details »</button>
          </div>
        </div>
      ))}
    </div>

    <div className="party-section">
      <img src={sec} alt="cupcake" className="party-icon"/>
      <h2 className="party-title">
        It's a party and you're invited
      </h2>
      <p className="party-text">
        Join DesignZone <b>Bakery™</b> to earn Gold level benefits like free Cakes.
      </p>
      <span className="party-sub">
        Exclusive deals on Cakes.
      </span>
    </div>

  </section>


  {/* OFFER */}
  <section className="offer-section" style={{backgroundImage:`url(${back})`}}>
    <div className="offer-overlay"></div>

    <div className="offer-container">

      <h2 className="offer-title">
        What Do We Offer For You?
        <br/>
        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
      </h2>

      <div className="offer-grid">

        <div className="offer-image">
          <img src={secd} alt="pancake"/>
        </div>

        <div className="offer-items">
          {offerData.map((item, i) => (
            <div className="offer-item" key={i}>
              <div className="icon">{item.icon}</div>
              <div>
                <h3>{item.name}</h3>
                <p>Lorem Ipsum is dummy</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  </section>


  {/* DELIVERY */}
  <section className="delivery-section" style={{backgroundImage:`url(${named})`}}>

    <div className="delivery-container">

      <div className="delivery-left">
        <h2>Sale and Delivery Points</h2>
        <p className="subtitle">Where to buy our high quality Cake</p>
        <div className="underline"></div>

        <p>Lorem Ipsum is simply dummy text...</p>
        <p>First and foremost I am a chef...</p>
        <p>Lorem Ipsum is simply dummy text...</p>

        <button className="start">Get Started ››</button>
      </div>


      <div className="delivery-right" style={{backgroundImage:`url(${named})`}}>
        {accordionData.map((item, index) => (
          <div key={index} className={`accordion ${open === index ? "active" : ""}`}>

            <div className="accordion-header" onClick={() => toggle(index)}>
              <div className="acc-title">
                <span className="acc-icon">
                  {index === 0 && "🛒"}
                  {index === 1 && "👤"}
                  {index === 2 && "💳"}
                </span>
                {item.title}
              </div>

              <span className={`arrow ${open === index ? "rotate" : ""}`}>⌃</span>
            </div>

            {open === index && (
              <div className="accordion-body">
                {item.content}
              </div>
            )}

          </div>
        ))}
      </div>

    </div>


    {/* FULL WIDTH CAKES */}
    <div className="inline-cake-grid"style={{backgroundImage:`url(${named})`}}>
      {[vegan, lemon, wedding, bun].map((img, i) => {
        const titles = ["Vegan Pie","Lemon Cake","Wedding Cake","Fruit Cake"];

        return (
          <div className="inline-cake-card" key={i}>
            <img src={img} alt="" />
            <div className="inline-overlay">
              <h2>{titles[i]}</h2>
            </div>
          </div>
        );
      })}
    </div>

  </section>


  {/* ⭐ STATS (FIXED — properly closed) */}
  <section
    className="stats-section"
    style={{ backgroundImage:`url(${named})` }}
  >
    <div className="stats-container">

      <img src={sec} alt="" className="stats-cake"/>

      <h2 className="stats-title">
        We Are Professional at Our Skills
      </h2>

      <p className="stats-sub">
        More than 2000+ customers trusted us
      </p>

      <div className="stats-grid">
        <div className="stat">
          <h1>53+</h1>
          <span>Years of Experience</span>
        </div>

        <div className="stat">
          <h1>102</h1>
          <span>Awards Wins</span>
        </div>

        <div className="stat">
          <h1>36k</h1>
          <span>Happy Clients</span>
        </div>

        <div className="stat">
          <h1>99</h1>
          <span>Perfect Products</span>
        </div>
      </div>

    </div>
  </section>


  {/* OFFER BANNER */}
  <section className="offer-banner-wrapper" style={{backgroundImage:`url(${named})`}}>

    <div className="offer-banner">            
      <div className="offer-left">
        <img src={limit} alt="Limited Offer"/>
      </div>

      <div className="offer-right">
        <h2>Limited Time Offer</h2>
        <h4>Wedding Cake Sale !</h4>
        <div className="offer-cookie">🍪</div>

        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          sed do eiusmod tempor incididunt ut labore et dolore
        </p>

        <button>GET NOW</button>
      </div>
    </div>


    <div className="brand-grid">
      {[b1,b2,b3,b4,b5,b6].map((item,i)=>(
        <div className="brand-card" key={i}>
          <img src={item} alt="brand"/>
          <div className="brand-overlay">
            <button>View More</button>
          </div>
        </div>
      ))}
    </div>

  </section>


  {/* BLOG */}
  <section
    className="blog-section"
    style={{ backgroundImage:`url(${named})` }}
  >

    <div className="blog-container">

      <img src={sec} alt="cupcake" className="blog-icon"/>

      <h2 className="blog-title">From The Blog</h2>
      <p className="blog-sub">Latest news and updates</p>

      <div className="blog-grid">

        {[
          { img:c1, title:"Understand The Background Of Bakery Now." },
          { img:c2, title:"Seven Reliable Sources To Learn About Bakery." },
          { img:c3, title:"Ten Places That You Can Find Bakery." }
        ].map((item,i)=>(
          <div className="blog-card" key={i}>
            <img src={item.img} alt="blog"/>

            <div className="blog-content">
              <h3>{item.title}</h3>
              <span className="blog-category">
                📁 Cake, Biscuits
              </span>
            </div>
          </div>
        ))}

      </div>

    </div>

  </section>

</>
);
}
