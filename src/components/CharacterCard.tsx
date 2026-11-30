import cardStyles from "./CharacterCard.module.css";

interface CharacterCardProps {
  name: string;
  description: string;
  image: string;
}

export const CharacterCard = ({
  name,
  description,
  image,
}: CharacterCardProps) => {
  return (
    <li className={cardStyles.card}>
      <h2 className={cardStyles.name}>{name}</h2>
      <p className={cardStyles.description}>{description}</p>
      <img src={image} alt={name} className={cardStyles.image} />
    </li>
  );
};
