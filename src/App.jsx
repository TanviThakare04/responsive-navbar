import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <section id="home" className="section home">
        <h1>Welcome to MyWebsite</h1>
        <p>This is the Home section.</p>
      </section>

      <section id="about" className="section">
        <h1>About Us</h1>
        <p>Learn more about our website and team.</p>
      </section>

      <section id="web" className="section">
        <h1>Web Development</h1>
        <p>We build modern websites.</p>
      </section>

      <section id="app" className="section">
        <h1>App Development</h1>
        <p>We develop mobile applications.</p>
      </section>

      <section id="design" className="section">
        <h1>UI/UX Design</h1>
        <p>We design user-friendly interfaces.</p>
      </section>

      <section id="product1" className="section">
        <h1>Product One</h1>
      </section>

      <section id="product2" className="section">
        <h1>Product Two</h1>
      </section>

      <section id="product3" className="section">
        <h1>Product Three</h1>
      </section>

      <section id="contact" className="section">
        <h1>Contact Us</h1>
        <p>Contact us for more information.</p>
      </section>
    </>
  );
}

export default App;
