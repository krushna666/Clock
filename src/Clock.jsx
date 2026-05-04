import { useEffect, useState } from "react";

const Click = ({color}) => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div>
      <div style={{backgroundColor:"black",color:color}}>{time}</div>
    </div>
  );
};

export default Click;