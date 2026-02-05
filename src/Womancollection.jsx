import React from 'react'

const Womancollection = (props) => {

  const {
    title,
    image1, image2, image3, image4, image5, image6,
    price1, price2, price3, price4, price5, price6
  } = props.ladiesFashion;

  return (
    <div className="collectionsection">
        <img src="assests/LadiesBanner.gif" alt="" />
      <h2 className='women-title'>{title}</h2>
      

      <div className="menImages">

        <div className="productCard">
          <img src={image1} />
          <p className="price">₹ {price1}</p>
        </div>

        <div className="productCard">
          <img src={image2} />
          <p className="price">₹ {price2}</p>
        </div>

        <div className="productCard">
          <img src={image3} />
          <p className="price">₹ {price3}</p>
        </div>

        <div className="productCard">
          <img src={image4} />
          <p className="price">₹ {price4}</p>
        </div>

        <div className="productCard">
          <img src={image5} />
          <p className="price">₹ {price5}</p>
        </div>

        <div className="productCard">
          <img src={image6} />
          <p className="price">₹ {price6}</p>
        </div>

      </div>
    </div>
  );
};

export default Womancollection;