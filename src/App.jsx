import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import Forms from "./components/Forms";
import Post from "./components/Post";
import { useState } from "react";

function App() {
  const [selectedTab, setSelectedTab] = useState("Create Post");
  return (
    <>
      <div className="appcontainer">
        <Sidebar selectedTab={selectedTab} setSelectedTab={setSelectedTab}></Sidebar>
        <div className="content">
          <Header></Header>
          {selectedTab === "Home" ? (
            <div className="posts">
              <Post></Post>
              <Post></Post>
              <Post></Post>
              <Post></Post>
            </div>
          ) : (
            <Forms></Forms>
          )}

          <Footer></Footer>
        </div>
      </div>
    </>
  );
}

export default App;
