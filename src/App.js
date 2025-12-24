import PuppyGallery from "./components/PuppyGallery";

function App() {
  const puppies = [
    {
      id: 1,
      name: "Buddy",
      image: "https://placedog.net/400/300?id=1",
    },
    {
      id: 2,
      name: "Charlie",
      image: "https://placedog.net/400/300?id=2",
    },
    {
      id: 3,
      name: "Max",
      image: "https://placedog.net/400/300?id=3",
    },
    {
      id: 4,
      name: "Rocky",
      image: "https://placedog.net/400/300?id=4",
    },
    {
      id: 5,
      name: "Bella",
      image: "https://placedog.net/400/300?id=5",
    },
    {
      id: 6,
      name: "Lucy",
      image: "https://placedog.net/400/300?id=6",
    },
    {
      id: 7,
      name: "Daisy",
      image: "https://placedog.net/400/300?id=7",
    },
    {
      id: 8,
      name: "Luna",
      image: "https://placedog.net/400/300?id=8",
    },
  ];

  return <PuppyGallery puppies={puppies} />;
}

export default App;
