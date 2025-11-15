const Interest = ({ interests }) => {
  return (
    <div>
      <div>
        <label>
          <input
            type="checkbox"
            name="coding"
            checked={interests.includes("Coding")}
          />
          Coding
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            name="music"
            checked={interests.includes("Music")}
          />
          Music
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            name="gaming"
            checked={interests.includes("Gaming")}
          />
          Gaming
        </label>
      </div>
    </div>
  );
};
export default Interest;
