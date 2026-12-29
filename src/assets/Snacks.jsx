import { useNavigate } from 'react-router-dom';
import './Snacks.css';
import sandwich from "./sandwhich.jpg";
import pizza from "./pizza.webp";
import burger from "./burger.webp";
import puff from "./puff.webp";

function Snacks() {
    return (
        <div className="Snacks">
            <h2 className="Snack"> 🍜Snacks</h2>
           
      <div className="page">

        <div className="card">
             <img src={sandwich} alt="Sandwich" className="food-image" />
          <h3> Sandwich</h3>
          <p>₹120</p>
          <button>Order Now</button>
        </div>

        <div className="card">
             <img src={pizza} alt="Pizza" className="food-image" />
          <h3>Pizza</h3>
          <p>₹200</p>
          <button>Order Now</button>
        </div>

        <div className="card">
             <img src={burger} alt="Burger" className="food-image" />
          <h3> Burger</h3>
          <p>₹180</p>
          <button>Order Now</button>
        </div>

        <div className="card">
             <img src={puff} alt="Puff" className="food-image" />
          <h3> Puff</h3>
          <p>₹60</p>
          <button>Order Now</button>
        </div>

      </div>
    </div>
        
    );

}
export default Snacks;