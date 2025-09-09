'use client'
import { cafe } from "../data/Produto";
import useAlert from "../hooks/useAlerts";
import "./Cards.css";
import HeartLike from "./HeartLike";

export default function Cards() {
  const{ConfirmAlert, doubleAlert} = useAlert();
  return (
    <section className="cards-section">
      <h1 className="cards-title">CARDÁPIO </h1>
      <main className="cards-container">
        {cafe.map((product, index) => (
          <div key={index} className="card">
            <div className="card-image-wrapper">
              <img
                className="card-image"
                src={product.image}
                alt={product.title}
              />
            </div>
            <div className="card-content">
              <div>
              <div className="texto-btn">
                    <h3 className="card-title">{product.title}</h3>
                     <HeartLike initialCount={product.like} />
                     </div>
                     <p>{product.description}</p>

              </div>
              <button className="card-button">
                 <button className="card-button" onClick={()=> doubleAlert()}>comprar : {product.price}</button>
              </button>
            </div>
          </div>
        ))}
      </main>
    </section>
  );
}
