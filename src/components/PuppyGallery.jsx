import PuppyCard from "./PuppyCard";
import "./PuppyGallery.css";

const PuppyGallery = ({ puppies }) => {
  return (
    <div className="gallery-container">
      <h1 className="title">🐾 Puppy Gallery</h1>

      <div className="puppy-grid">
        {puppies.map((puppy) => (
          <PuppyCard key={puppy.id} puppy={puppy} />
        ))}
      </div>
    </div>
  );
};

export default PuppyGallery;