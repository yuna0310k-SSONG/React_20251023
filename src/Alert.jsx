const Alert = ({ photoKey, name, buttonKey }) => {
  const photos = {
    man: "man.jpg",
    boy: "boy.jpg",
    dog: "dog.jpg",
  };

  const buttonStyles = {
    message: {
      backgroundColor: "white",
      color: "black",
      width: "40px",
      fontSize: "6px",
      border: "1px solid grey",
      borderRadius: "10px",
      padding: "2px 5px",
    },
    follow: {
      backgroundColor: "blue",
      color: "white",
      width: "40px",
      fontSize: "6px",
      border: "none",
      borderRadius: "10px",
      padding: "2px 5px",
    },
  };

  const buttonText = {
    message: "Message",
    follow: "Follow",
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <img
        style={{
          width: "20px",
          height: "20px",
          borderRadius: "999px",
          objectFit: "cover",
        }}
        src={photos[photoKey]}
        alt={photoKey}
      />
      <span style={{ fontSize: "8px" }}>{name} started following you.</span>
      <button style={buttonStyles[buttonKey]}>{buttonText[buttonKey]}</button>
    </div>
  );
};

export default Alert;
