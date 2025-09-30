// const [isSidebarOpen, setIsSidebarOpen] = useState(false);
// import React, { useState } from "react";
// import { Button } from "./components/ui/button";
// import { Card, CardContent } from "./components/ui/card";
// import './index.css'

// export default function LearnPage() {
//     const levels = ["Incomplete", "Debug", "Problem Statement"];
//     const [currentLevel, setCurrentLevel] = useState(0);
//     const [progress, setProgress] = useState([0, 0, 0]); // each level progress (0 to 3)
//     const [selectedQuestion, setSelectedQuestion] = useState(0);

//     const questions = ["Question 1", "Question 2", "Question 3"];

//     const handleComplete = () => {
//         let newProgress = [...progress];
//         if (newProgress[currentLevel] < 3) {
//             newProgress[currentLevel] += 1;
//             setProgress(newProgress);
//         }
//         if (newProgress[currentLevel] === 3 && currentLevel < 2) {
//             setCurrentLevel(currentLevel + 1);
//             setSelectedQuestion(0);
//         }
//     };

//     return (
//         <div className="p-6 space-y-6 bg-gray-900 text-gray-100 min-h-screen">
//             {/* Progress Bar Section */}
//             <div className="flex space-x-6">
//                 {levels.map((level, index) => {
//                     const percent = (progress[index] / 3) * 100;
//                     const isCompleted = progress[index] === 3;
//                     return (
//                         <div key={index} className="flex-1">
//                             <p
//                                 className={`text-center font-semibold mb-1 ${isCompleted ? "text-green-600" : index === currentLevel ? "text-blue-600" : "text-gray-700"
//                                     }`}
//                             >
//                                 {level}
//                             </p>
//                             <div className="w-full h-4 bg-gray-200 rounded-xl overflow-hidden">
//                                 <div
//                                     className={`h-full transition-all duration-500 ${isCompleted ? "bg-green-600" : "bg-blue-600"
//                                         }`}
//                                     style={{ width: `${percent}%` }}
//                                 />
//                             </div>
//                         </div>
//                     );
//                 })}
//             </div>

//             {/* Main Body */}
//             <div className="grid grid-cols-12 gap-4 h-[70vh]">
//                 {/* Left Panel */}

//                 <button
//   onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//   className="p-2 mb-4 bg-blue-600 text-white rounded-md"
// >
//   {isSidebarOpen ? "Close Questions" : "Open Questions"}
// </button>


//                 <Card className="col-span-2 bg-gray-800 border-gray-700">
//                     <CardContent className="p-4 space-y-2">
//                         <h2 className="font-bold text-lg mb-2 text-blue-700">Questions</h2>
//                         {questions.map((q, index) => (
//                             <Button
//                                 key={index}
//                                 onClick={() => setSelectedQuestion(index)}
//                                 className={`w-full justify-start rounded-md font-medium
//       ${selectedQuestion === index
//                                         ? "bg-blue-600 text-white border-blue-600"   // Selected: solid blue
//                                         : "bg-transparent text-blue-600 border border-blue-600 hover:bg-blue-100" // Non-selected
//                                     }`}
//                             >
//                                 {q}
//                             </Button>
//                         ))}
//                     </CardContent>
//                 </Card>

//                 {/* Center Panel */}
//                 <Card className="col-span-5 bg-gray-800 border-gray-700">
//                     <CardContent className="p-4">
//                         <h2 className="font-bold text-xl mb-2 text-blue-700">{questions[selectedQuestion]}</h2>
//                         <p className="text-white-700">Here will be the question details and instructions for the student.</p>
//                     </CardContent>
//                 </Card>

//                 {/* Right Panel */}
//                 <Card className="col-span-5 bg-gray-800 border-gray-700 shadow-md">
//                     <CardContent className="p-4 h-full flex flex-col">
//                         <h2 className="font-bold text-lg mb-2 text-blue-700">Coding Area</h2>
//                         <textarea
//                             className="flex-grow w-full p-3 rounded-lg border border-blue-300 font-mono resize-none focus:ring-2 focus:ring-blue-400 bg-gray-900 border-gray-700"
//                             placeholder="Write your code here..."
//                         />

//                         {/* Buttons */}
//                         <div className="flex justify-between mt-4 space-x-2">
//                             <Button variant="outline" className="bg-blue-500 text-black-600 hover:bg-blue-600">Run</Button>
//                             <Button onClick={handleComplete} className="bg-green-500 text-black-600 hover:bg-green-600">Submit</Button>
//                             {/* <Button variant="destructive" className="bg-red-500 text-black-600 hover:bg-red-600">Reset</Button> */}
//                             <Button variant="secondary" className="bg-gray-500 text-black-600 hover:bg-gray-600">Visualize</Button>
//                         </div>
//                     </CardContent>
//                 </Card>
//             </div>
//         </div>
//     );
// }
















import React, { useState } from "react";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";
import './index.css'

export default function LearnPage() {
    const levels = ["Incomplete", "Debug", "Problem Statement"];
    const questions = ["Question 1", "Question 2", "Question 3"];

    const [currentLevel, setCurrentLevel] = useState(0);
    const [progress, setProgress] = useState([0, 0, 0]);
    const [selectedQuestion, setSelectedQuestion] = useState(0);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false); // sidebar state

    const handleComplete = () => {
        let newProgress = [...progress];
        if (newProgress[currentLevel] < 3) newProgress[currentLevel] += 1;
        setProgress(newProgress);
        if (newProgress[currentLevel] === 3 && currentLevel < 2) {
            setCurrentLevel(currentLevel + 1);
            setSelectedQuestion(0);
        }
    };

    return (
        <div className="p-6 bg-gray-900 text-gray-100 min-h-screen">

            {/* Progress Bar */}
            <div className="flex space-x-6 mb-6">
                {levels.map((level, index) => {
                    const percent = (progress[index] / 3) * 100;
                    const isCompleted = progress[index] === 3;
                    return (
                        <div key={index} className="flex-1">
                            <p className={`text-center font-semibold mb-1 ${isCompleted ? "text-green-600" : index === currentLevel ? "text-blue-600" : "text-gray-400"}`}>
                                {level}
                            </p>
                            <div className="w-full h-4 bg-gray-700 rounded-xl overflow-hidden">
                                <div
                                    className={`h-full transition-all duration-500 ${isCompleted ? "bg-green-600" : "bg-blue-600"}`}
                                    style={{ width: `${percent}%` }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-12 gap-4 h-[70vh]">
                {/* Sidebar / Left Panel */}
                {/* <Card
          className={`bg-gray-800 border-gray-700 transition-all duration-300 overflow-hidden
            ${isSidebarOpen ? "col-span-2 w-64" : "w-16 col-span-1"}`}
        >
          <CardContent className="p-4 space-y-2">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 mb-4 bg-blue-600 text-white rounded-md w-full"
            >
              {isSidebarOpen ? "Close Questions" : "☰"}
            </button>

            {isSidebarOpen &&
              questions.map((q, index) => (
                <Button
                  key={index}
                  onClick={() => setSelectedQuestion(index)}
                  className={`w-full justify-start font-medium rounded-md
                    ${selectedQuestion === index
                      ? "bg-blue-600 text-white border border-blue-600"
                      : "bg-transparent text-blue-600 border border-blue-600 hover:bg-blue-100"
                    }`}
                >
                  {q}
                </Button>
              ))
            }
          </CardContent>
        </Card> */}

                <Card className="col-span-2 bg-gray-800 border-gray-700">
                    <CardContent className="p-4 space-y-2">
                        <h2 className="font-bold text-lg mb-2 text-blue-700">Questions</h2>
                        {questions.map((q, index) => (
                            <Button
                                key={index}
                                variant={selectedQuestion === index ? "default" : "outline"}
                                onClick={() => setSelectedQuestion(index)}
                                className={`w-full justify-start ${selectedQuestion === index
                                        ? "bg-blue-600 text-white border border-blue-600"
                                        : "bg-gray-800 text-blue-600 border border-blue-400 hover:bg-blue-600 hover:text-white"
                                    }`}
                            >
                                {q}
                            </Button>
                        ))}
                    </CardContent>
                </Card>


                {/* Center Panel */}
                <Card className="col-span-5 bg-gray-800 border-gray-700">
                    <CardContent className="p-4">
                        <h2 className="font-bold text-xl mb-2 text-blue-700">{questions[selectedQuestion]}</h2>
                        <p className="text-gray-200">Here will be the question details and instructions for the student.</p>
                    </CardContent>
                </Card>

                {/* Right Panel / Coding Area */}
                <Card className="col-span-5 bg-gray-800 border-gray-700 shadow-md">
                    <CardContent className="p-4 h-full flex flex-col">
                        <h2 className="font-bold text-lg mb-2 text-blue-700">Coding Area</h2>
                        <textarea
                            className="flex-grow w-full p-3 rounded-lg border border-gray-700 font-mono resize-none focus:ring-2 focus:ring-blue-400 bg-gray-900 text-white"
                            placeholder="Write your code here..."
                        />

                        {/* Buttons */}
                        <div className="flex justify-between mt-4 space-x-2">
                            <Button className="bg-blue-500 text-white hover:bg-blue-600">Run</Button>
                            <Button onClick={handleComplete} className="bg-green-500 text-white hover:bg-green-600">Submit</Button>
                            <Button className="bg-red-500 text-white hover:bg-red-600">Reset</Button>
                            <Button className="bg-gray-500 text-white hover:bg-gray-600">Visualize</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div >
    );
}
