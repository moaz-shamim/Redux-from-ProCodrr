const ProductSummary = ({ name, finalPrice }) => {
  return (
    <div>
      <h3>{name}</h3>
      <p>Final Price: {finalPrice}</p>
    </div>
  );
};
