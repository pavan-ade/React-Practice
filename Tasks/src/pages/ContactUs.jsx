import React, { useEffect, useState } from "react";
import "../style/contactUs.css";
import DropDown from "../components/DropDown";
import { useLocation, useNavigate } from "react-router-dom";

const ContactUs = () => {
  const initialData = {
    name: "",
    email: "",
    phone: "",
    dob: "",
    genderOption: "",
    city: "HYD",
    otherCity: "",
  };
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }
    if (!formData.dob) {
      newErrors.dob = "Date of Birth is required";
    }
    if (!formData.genderOption) {
      newErrors.genderOption = "Please select gender";
    }
    if (!formData.city) {
      newErrors.city = "Please select City";
    }
    if (!formData.otherCity.trim()) {
      newErrors.otherCity = "Please Enter other City";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleForm = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Form Data Submitted:", formData);
      setFormData(initialData);
      setErrors({});
    }
  };

  const handleChange = (e) => {
    console.log(e.target.value);
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleDropDrown = (e) => {
    const { name, value } = e.target;
    console.log(name, "name", value, "Value");
    setFormData({ ...formData, [name]: value });
  };

  let location = useLocation();
  const navigate = useNavigate();

  console.log(location.pathname);
  useEffect(() => {
    if (location.pathname == "/task4") {
      console.log(location.pathname + "/#dropdown");
      navigate(location.pathname + "/#dropdown");
    }
  }, [location]);

  
  return (
    <div>
      <h2>Task 3 & 4</h2>
      <form onSubmit={handleForm} className="form-container">
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your Email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && (
            <span className="error-message">{errors.email}</span>
          )}
        </div>

        <div>
          <label>Phone Number</label>
          <input
            type="number"
            name="phone"
            placeholder="Enter your Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && (
            <span className="error-message">{errors.phone}</span>
          )}
        </div>

        <div>
          <label>Date Of Birth</label>
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
          />
          {errors.dob && <span className="error-message">{errors.dob}</span>}
        </div>

        <div className="form-gender">
          <div>
            <label>Male</label>
            <input
              type="radio"
              name="genderOption"
              value="Male"
              checked={formData.genderOption === "Male"}
              onChange={handleChange}
            />
          </div>
          <div>
            <label>Female</label>
            <input
              type="radio"
              name="genderOption"
              value="Female"
              checked={formData.genderOption === "Female"}
              onChange={handleChange}
            />
          </div>
          {errors.genderOption && (
            <span className="error-message">{errors.genderOption}</span>
          )}
        </div>
        <DropDown
          formData={formData}
          sendDataParent={handleDropDrown}
          errors={errors}
        />

        {/* DropDown Validation*/}

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default ContactUs;
