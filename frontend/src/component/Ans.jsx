import { LuMonitorPlay } from "react-icons/lu";
import { FaCloudDownloadAlt } from "react-icons/fa";
import { GiWatchtower } from "react-icons/gi";
import { RiStarSmileLine } from "react-icons/ri";

function Ans() {
  const ans = [
    {
      title: "Enjoy on your TV",
      detail:
        "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
      icon: <LuMonitorPlay />,
    },
    {
      title: "Download your series to watch offline",
      detail: "Download your favorite shows to watch anytime without internet.",
      icon: <FaCloudDownloadAlt />,
    },
    {
      title: "Watch everywhere",
      detail: "Stream on your phone, tablet, laptop, and TV without limits.",
      icon: <GiWatchtower />,
    },
    {
      title: "Personalized recommendations",
      detail:
        "Get suggestions just for you based on your viewing habits.",
      icon: <RiStarSmileLine />,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 p-10 md:p-16 lg:p-20">
      {ans.map((item, index) => (
        <div
          key={index}
          className="flex flex-col items-center text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-gray-700 hover:border-gray-500 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          {/* Icon */}
          <div className="text-6xl mb-4 text-red-500 drop-shadow-md hover:scale-110 transition-transform duration-300">
            {item.icon}
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-white mb-3">
            {item.title}
          </h3>

          {/* Details */}
          <p className="text-gray-300 leading-relaxed">
            {item.detail}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Ans;

