import {FaSearch} from "react-icons/fa";
import {useDispatch, useSelector} from "react-redux";
import {useState} from "react";
import {changeCity} from "../actions/cityAction.js";

const Info = () => {
    const [inputCity, setInputCity] = useState("");
    const dispatch = useDispatch();
    const city =useSelector(state => state.city)


    return (
        <div className="weather">
            <h1> Weather application</h1>
            <p>Your city weather</p>
            <div className="search"
                 style={{display: 'flex', gap: '20px', alignItems: "center", justifyContent: "center"}}>
                <input style={{color: "white"}} type="text" placeholder="Search"
                       value={inputCity}
                       onChange={(e) => setInputCity(e.target.value)}/>
                <FaSearch onClick={() => dispatch(changeCity())}
                          style={{
                    color: "white",
                    fontSize: "25px",
                    padding: "5px",
                    cursor: "pointer",
                }}/>
            </div>
        </div>
    );
};

export default Info;