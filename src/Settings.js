const Settings = ({ theme, setData }) => {
  const handleDataChange = (event) => {
    setData((prevState) => ({
      ...prevState,
      theme: event.target.value,
    }));
  };
  return (
    <div>
      <div>
        <label>
          <input
            type="radio"
            name="theme"
            value="dark"
            checked={theme === "dark"}
            onChange={handleDataChange}
          />
          Dark
        </label>
      </div>
      <div>
        <label>
          <input
            type="radio"
            name="theme"
            value="light"
            checked={theme === "light"}
            onChange={handleDataChange}
          />
          Light
        </label>
      </div>
    </div>
  );
};

export default Settings;
