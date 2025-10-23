const Instagram = (props) => {
  const num = {
    posts: 54,
    followers: 834,
    following: 162,
    fontWatight: "bold",
  };
  const text = {
    posts: "posts",
    followers: "followers",
    following: "following",
  };
  const divStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };
  return (
    <div style={divStyle}>
      <span>{num[props.num]}</span>
      <span>{text[props.text]}</span>
    </div>
  );
};

export default Instagram;
