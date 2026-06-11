import { Footer } from "./components/Footer/Footer";
import { Header } from "./components/Header";
import { Informational } from "./components/Informational/Informational";
import { WhyRead } from "./components/WhyRead/WhyRead";
import HomePage from "./pages/HomePage";
import SingleBookPage from "./pages/SingeBookPage";

function App() {
  return (
    <div className="App">
      <Header />
      <HomePage />
      {/* <SingleBookPage /> */}
      <WhyRead />
      <Informational />
      <Footer />
    </div>
  );
}

export default App;
