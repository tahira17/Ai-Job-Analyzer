import Navbar from "./Navbar";

function AppLayout({ children }) {
  return (
    <div className="app">
      <Navbar />

      <main className="main-content">{children}</main>
    </div>
  );
}

export default AppLayout;
