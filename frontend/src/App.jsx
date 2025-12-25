import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import JobList from "./components/JobList.jsx";
import { useState } from "react";
import PostJobForm from "./components/PostJobForm.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const [refresh, setRefresh] = useState(false);
  const handleJobAdded = () => setRefresh(prev => !prev);

  return (
    <div>
      <Header />
      <Hero />
      <PostJobForm onJobAdded={handleJobAdded} />
      <JobList refresh = {refresh}/>
      <Footer/>
    </div>
  );
}

export default App;
