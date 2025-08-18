import React, { useState } from "react";

const DropDown = ({ formData, sendDataParent, errors }) => {
  const [otherValue, setOtherValue] = useState("");
  const handleDropDown = (e) => {
    sendDataParent(e);
    console.log(formData, "dropDown Component");
  };
  return (
    <div id="dropdown">
      <h3>Task 3 : DropDown</h3>
      <div>
        <label htmlFor="city">Select your City</label>
        <select
          name="city"
          value={formData.city}
          id="city"
          onChange={handleDropDown}
          className="city"
        >
          <option value="HYD">Hyderabad</option>
          <option value="CHEN">Chennai</option>
          <option value="BENG">Bengulure</option>
          <option value="OTHER">Other</option>
        </select>
        {formData.city == "OTHER" && (
          <div>
            <input
              className="other-city"
              type="text"
              value={FormData.otherCity}
              name="otherCity"
              placeholder="Please Enter Other City"
              onChange={handleDropDown}
            />
            {errors.otherCity && (
              <span className="error-message">{errors.otherCity}</span>
            )}
          </div>
        )}
        {errors.city && <span className="error-message">{errors.city}</span>}
      </div>
    </div>
  );
};

export default DropDown;
