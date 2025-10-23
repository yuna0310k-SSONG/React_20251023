import Alert from "./alert";

function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <Alert photoKey="man" name="yuna" buttonKey="message" />
      <Alert photoKey="boy" name="ssong" buttonKey="message" />
      <Alert photoKey="dog" name="kong" buttonKey="follow" />
    </div>
  );
}

export default App;
