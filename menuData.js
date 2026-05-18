import React from "react";
import "./MenuCard.css";
import MenuSection from "../MenuSection/MenuSection";

const MenuCard = ({ title, caption, price, sections }) => {
  return (
    <div className="menu-card">
      <h2>{title}</h2>
      <p className="caption">{caption}</p>

      <h3 className="price">{price}</h3>

      <p className="items-title">Items Includes:</p>

      {sections.map((section, index) => (
        <MenuSection
          key={index}
          title={section.title}
          items={section.items}
        />
        
      ))}
      <div className="menu-buttons">
  <button 
    className="choose-btn"
    onClick={() => alert(title)}
  >
    Choose Package
  </button>

  <button
   className="customize-btn"
    onClick={() => alert(title)}
    >
    Customize Package
  </button>
</div>
    </div>
    
  );
};

export default MenuCard;