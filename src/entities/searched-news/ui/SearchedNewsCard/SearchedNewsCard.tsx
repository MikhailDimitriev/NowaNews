import {useState} from "react";
import {checkIfImageLoaded} from "~/shared/lib/utils/checkIfImageLoaded";

const SearchedNewsCard = ({src, title, imageUrl}: {src: string, title: string, imageUrl: string}) => {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <a href={src} target="_blank" rel="noopener noreferrer" className="block">
      <img
        className="aspect-2/1 rounded-xl"
        onLoad={() => setImageLoaded(true)}
        onError={() => setImageLoaded(false)}
        src={checkIfImageLoaded(imageLoaded, imageUrl)}
        alt={title}
        width="200"
        height="100"
        loading="lazy"
      />
      <p className="font-bold text-overflow-3 text-balance">{title}</p>
    </a>
  );
};

export default SearchedNewsCard;
