import React from 'react'

const Collections = (props) => {
  const {
    title,
    image1, image2, image3, image4, image5, image6,
    price1, price2, price3, price4, price5, price6
  } = props.gentsFashion

  const products = [
    { image: image1, price: price1 },
    { image: image2, price: price2 },
    { image: image3, price: price3 },
    { image: image4, price: price4 },
    { image: image5, price: price5 },
    { image: image6, price: price6 }
  ]

  return (
    <section className="collectionsection">
      <div className="collection-header">
        <h2 className="men-title">{title}</h2><br />
        <p className="collection-subtitle">Curated picks for every occasion</p>
      </div>

      <div className="menImages">
        {products.map((item, index) => (
          <article key={index} className="productCard">
            <div className="productCard-imageWrap">
              <img src={item.image} alt={`${title} item ${index + 1}`} />
            </div>
            <p className="price">₹ {item.price}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Collections
