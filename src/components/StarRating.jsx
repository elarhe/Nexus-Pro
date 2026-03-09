import { IconStar } from '../utils/Icons';

const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <IconStar key={star} filled={star <= Math.round(rating)} />
      ))}
      <span className="text-[10px] font-bold text-gray-400 ml-1">{rating}</span>
    </div>
  );
};

export default StarRating;