import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { FiPlus } from "react-icons/fi";

function Questions() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  const questionAns = [
    {
      question: "What is Netflix?",
      answer:
        "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more on thousands of internet-connected devices.",
    },
    {
      question: "Why is Netflix important?",
      answer:
        "Netflix provides unlimited entertainment at a low cost, allowing users to watch anytime, anywhere without ads, with the ability to download titles as well.",
    },
    {
      question: "Where can I find Netflix subscriptions?",
      answer:
        "You can subscribe directly from the Netflix website or mobile app. Simply choose a plan and start streaming instantly.",
    },
    {
      question: "Can I watch Netflix offline?",
      answer:
        "Yes! Many series and movies are available to download and watch offline on supported devices.",
    },
    {
      question: "Is Netflix suitable for kids?",
      answer:
        "Netflix offers a Kids experience with parental controls, allowing safe and age-appropriate content for children.",
    },
  ];

  return (
    <div className="py-16">
      <h2 className="text-4xl font-bold mb-6">Frequently Asked Questions</h2>

      <div className="space-y-4">
        {questionAns.map((item, index) => (
          <div key={index}>
            {/* Question Box */}
            <div
              className="cursor-pointer text-2xl bg-gray-800 p-6 flex items-center justify-between rounded-md"
              onClick={() => handleToggle(index)}
            >
              <div>{item.question}</div>
              <div className="text-4xl text-white transition-transform duration-300">
                {activeIndex === index ? <RxCross2 /> : <FiPlus />}
              </div>
            </div>

            {/* Answer Box */}
            <div
              className={`bg-gray-800 text-xl overflow-hidden transition-all duration-500 rounded-b-md ${
                activeIndex === index ? "max-h-[400px] p-6" : "max-h-0 p-0"
              }`}
            >
              {item.answer}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Questions;

