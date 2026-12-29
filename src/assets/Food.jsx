import { useNavigate } from 'react-router-dom';
import './Food.css';
import biryani from "./biryani.webp";
import pulao from "./pulao.jpg";
import friedRice from "./veg-fried-rice.jpg";
import fullMeals from "./full meals.avif";   
function Food() {
    return (
        <div className="Food">
            <h2 className="food"> 🍽️ Food</h2>
            <div className="page">

        <div className="card">
          <h3> Biryani</h3>
          <img src={biryani} alt="Biryani" className="food-image" />
          <p>₹250</p>
          <button>Order Now</button>
        </div>

        <div className="card">
          <h3>pulao</h3>
          <img src={pulao} alt="Pulao" className="food-image" />
          <p>₹200</p>
          <button>Order Now</button>
        </div>

        <div className="card">
          <h3> fried rice</h3>
          <img src={friedRice} alt="Fried Rice" className="food-image" />
          <p>₹180</p>
          <button>Order Now</button>
        </div>

        <div className="card">
          <h3> Full Meals</h3>
          <img src={fullMeals} alt="Full Meals" className="food-image" />
          <p>₹300</p>
          <button>Order Now</button>
        </div>

      </div>
    </div>
       
    );
}
export default Food;