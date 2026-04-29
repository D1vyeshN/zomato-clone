import React from "react";

const tabs = [
  {
    id: 1,
    name: "Delivery",
    backdrop: "#fceec0",
    active_tab:
      "https://b.zmtcdn.com/data/o2_assets/c0bb85d3a6347b2ec070a8db694588261616149578.png",
    inactive_tab:
      "https://b.zmtcdn.com/data/o2_assets/246bbd71fbba420d5996452be3024d351616150055.png?",
  },
  {
    id: 2,
    name: "Dining Out",
    backdrop: "#E5F3F3",
    active_tab:
      "https://b.zmtcdn.com/data/o2_assets/30fa0a844f3ba82073e5f78c65c18b371616149662.png",
    inactive_tab:
      "https://b.zmtcdn.com/data/o2_assets/78d25215ff4c1299578ed36eefd5f39d1616149985.png",
  },
  {
    id: 3,
    name: "Nightlife",
    backdrop: "#edf4ff",
    active_tab:
      "https://b.zmtcdn.com/data/o2_assets/855687dc64a5e06d737dae45b7f6a13b1616149818.png",
    inactive_tab:
      "https://b.zmtcdn.com/data/o2_assets/01040767e4943c398e38e3592bb1ba8a1616150142.png",
  },
];

const TabOption = ({ activeTab, setActiveTab }) => {
  return (
    <div className="flex box-border justify-start items-center w-full h-20 border-b border-b-slate-200">
      {tabs.map((tab) => (
        <div
        key={tab.id}
          onClick={() => setActiveTab(tab.name)}
          className={`flex h-20 my-auto mr-2 w-44 p-3 justify-center items-center cursor-pointer ${
            activeTab === tab.name
              ? "border-b-2 border-b-pink-600"
              : "border-none"
          }`}
        >
          <div className="flex items-center ">
            <div
              className="p-3 rounded-full"
              style={{
                backgroundColor: `${
                  activeTab == tab.name ? tab.backdrop : "white"
                }`,
              }}
            >
              <img
                src={activeTab === tab.name ? tab.active_tab : tab.inactive_tab}
                alt={tab.name}
                className="h-8 w-8 "
              />
            </div>
            <div className={`p-2 text-base font-semibold ${
            activeTab === tab.name
              ? "text-pink-600"
              : "text-gray-500"
          }`}>{tab.name}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TabOption;
