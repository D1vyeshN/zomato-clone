import React, { useState } from "react";
import Nav1 from "./Components/Nav1";
import TabOption from "./Components/TabOption";
import Footer from "../Home/Components/Footer";
import Delivery from "./Components/Delivery";
import Dining from "./Components/Dining";
import Nightlife from "./Components/Nightlife";


const Dash = () => {
  const [activeTab, setActiveTab] = useState("Delivery");
  return (
    <div className="box-border mx-auto flex flex-col justify-center items-center lg:w-[75%] lg:mx-auto ">
      <Nav1 />
      <TabOption activeTab={activeTab} setActiveTab={setActiveTab} />
      {getCorrectScreen(activeTab)}
      <Footer />
    </div>
  );
};
const getCorrectScreen = (tab) => {
  switch (tab) {
    case "Delivery":
      return <Delivery/>;
    case "Dining Out":
      return <Dining/>;
    case "Nightlife":
      return <Nightlife/>;
    default:
      break;
  }
};
export default Dash;
