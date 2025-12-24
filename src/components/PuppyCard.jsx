const PuppyCard = ({ puppy }) => {
  return (
    <div className="puppy-card">
      <img src={puppy.image} alt={puppy.name} />
      <h3>{puppy.name}</h3>
    </div>
  );
};

export default PuppyCard;