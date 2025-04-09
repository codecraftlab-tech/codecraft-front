import { Route, Routes } from "react-router-dom";
import { Landing } from "./pages/Landing";
import { Header } from "./components/common/Header";
import { Footer } from "./components/common/Footer";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Landing />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
