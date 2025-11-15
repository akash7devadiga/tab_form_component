import Profile from "./Profile.js";
import Interest from "./Interest.js";
import Settings from "./Settings.js";
import { useState } from "react";
export default function TabForm() {
  const [activeTab, setActiveTab] = useState(0);
  const [data, setData] = useState({
    name: "Akash Devadiga",
    age: "26",
    email: "devadigaakash303@gmail.com",
    interests: ["Coding", "Gaming"],
    theme: "dark",
  });
  const [errors, setErrors] = useState({});
  const tabs = [
    {
      name: "Profile",
      component: Profile,
      validate: () => {
        const err = {};
        if (!data.name || data.name.length < 2) {
          err.name = "Name is invalid";
        }
        if (!data.age || data.age < 0) {
          err.age = "Age is invalid";
        }
        if (!data.email || data.email.length < 2) {
          err.email = "Email is invalid";
        }
        setErrors(err);
        return Object.keys(err).length === 0;
      },
    },
    {
      name: "Interest",
      component: Interest,
    },
    {
      name: "Settings",
      component: Settings,
    },
  ];
  const handleNextClick = () => {
    if (tabs[activeTab].validate) {
      const isValid = tabs[activeTab].validate();
      if (isValid) {
        setActiveTab((prev) => prev + 1);
      }
    } else {
      setActiveTab((prev) => prev + 1);
    }
  };
  const handlePrevClick = () => {
    setActiveTab((prev) => prev - 1);
  };
  const handleTabClick = (targetIndex) => {
    // If clicking on the same tab, allow it
    if (targetIndex === activeTab) {
      return;
    }
    
    // If current tab has validation, check it before allowing navigation
    if (tabs[activeTab].validate) {
      const isValid = tabs[activeTab].validate();
      if (!isValid) {
        // Validation failed, prevent navigation
        return;
      }
    }
    
    // Validation passed or no validation needed, allow navigation
    setActiveTab(targetIndex);
  };
  const handleSubmit = () => {
    //Make API call
    alert("Form is successfully submitted");
  };
  const ActiveTabComponent = tabs[activeTab].component;
  return (
    <div>
      <div className="heading-container">
        {tabs.map((tab, index) => (
          <div
            className="heading"
            key={index}
            onClick={() => handleTabClick(index)}
          >
            {tab.name}
          </div>
        ))}
      </div>
      <div className="tab-body">
        <ActiveTabComponent {...data} setData={setData} errors={errors} />
      </div>
      <div>
        {activeTab > 0 && <button onClick={handlePrevClick}>Previous</button>}
        {activeTab < tabs.length - 1 && (
          <button onClick={handleNextClick}>Next</button>
        )}
        {activeTab === tabs.length - 1 && (
          <button onClick={handleSubmit}>Submit</button>
        )}
      </div>
    </div>
  );
}
