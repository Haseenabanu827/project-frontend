import React from "react";

function Message(props) {

  if (!props.text) return null;

  const style = {
    color: props.type === "error" ? "red" : "orange",
    fontWeight: "bold"
  };

  return <p style={style}>{props.text}</p>;
}

export default Message;
