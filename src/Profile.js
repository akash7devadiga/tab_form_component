const Profile = ({ name, age, email, setData, errors }) => {
  const handleChange = (event, item) => {
    setData((prevState) => ({
      ...prevState,
      [item]: event.target.value,
    }));
  };
  return (
    <div>
      <div>
        <label>Enter your name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => handleChange(e, "name")}
        />
      </div>
      {errors.name && <div className="err">{errors.name}</div>}
      <div>
        <label>Enter your age:</label>
        <input
          type="number"
          value={age}
          onChange={(e) => handleChange(e, "age")}
        />
      </div>
      {errors.age && <div className="err">{errors.age}</div>}
      <div>
        <label>Enter your email:</label>
        <input
          type="text"
          value={email}
          onChange={(e) => handleChange(e, "email")}
        />
      </div>
      {errors.email && <div className="err">{errors.email}</div>}
    </div>
  );
};

export default Profile;
