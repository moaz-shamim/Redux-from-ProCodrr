import Counter from "./Counter";

const App = () => {
  return (
    <div style={{ padding: "20px" }}>
      <Counter title="Inventory Counter" step={5} />
    </div>
  );
};

export default App;