export default function StarRating({ value, onChange }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={star <= value ? "star on" : "star"}
          onClick={() => onChange(star)}
          aria-label={`${star} stars`}
        >
          ⭐
        </button>
      ))}
    </div>
  );
}
