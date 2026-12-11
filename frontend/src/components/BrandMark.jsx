const BrandMark = ({ className = '' }) => (
  <img
    src="/favicon.svg"
    alt=""
    aria-hidden="true"
    className={`block shrink-0 object-contain ${className}`}
  />
);

export default BrandMark;
