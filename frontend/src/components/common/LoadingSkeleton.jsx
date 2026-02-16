export const LoadingSkeleton = ({ count = 4 }) => (
  <div className="product-grid">
    {Array.from({ length: count }).map((_, index) => (
      <div key={index} className="skeleton-card" />
    ))}
  </div>
);
