import AppLayout from "./components/layout/AppLayout";
import JobAnalyzerPage from "./features/jobAnalyzer/JobAnalyzerPage";
import "./App.css";
function App() {
  return (
    <AppLayout>
      <JobAnalyzerPage />
    </AppLayout>
  );
}

export default App;
