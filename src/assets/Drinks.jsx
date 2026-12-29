import { useNavigate } from 'react-router-dom';
import './Drinks.css';
import cocaCola from "./coca cola.jpg";
import thumsUp from "./thumbs up.webp";
import choclateMilkshake from "./chocolate milkshake.jpg";
import fanta from "./fanta.jpg";
function Drinks() {
    return (
        <div className="Drinks">
            <h2 className="drink"> 🥤 Drinks</h2>
            <div className="page">

        <div className="card">
                <img src={cocaCola} alt="Coca Cola" className="food-image" />
          <h3> Coca-Cola</h3>
          <p>₹40</p>
          <button>Order Now</button>
        </div>

        <div className="card">
                <img src={thumsUp} alt="Thums Up" className="food-image" />
          <h3> Thums Up</h3>
          <p>₹40</p>
          <button>Order Now</button>
        </div>

        <div className="card">
                <img src={choclateMilkshake} alt="Choclate Milkshake" className="food-image" />
          <h3> Choclate milkshake</h3>
          <p>₹80</p>
          <button>Order Now</button>
        </div>

        <div className="card">
                <img src={fanta} alt="Fanta" className="food-image" />
          <h3> Fanta</h3>
          <p>₹40</p>
          <button>Order Now</button>
        </div>

      </div>
    </div>
    );
}
export default Drinks;
         
