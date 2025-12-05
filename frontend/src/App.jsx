import Footer from "./component/Footer";
import Header from "./component/Header";
import Query from "./component/Query";
import Ans from "./component/Ans";
import Subscription from "./component/Subscription";
import Latest from "./component/Latest";


const App = () => {
  return (
    <div className="bg-black px-30 text-white">
      <Header />
      <Latest/>
      <Ans />
      <Query />
      <Subscription/>
      <Footer />
    </div>
  );
};

export default App;
