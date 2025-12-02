import WeatherWidget from '../components/WeatherWidget';

export default function Home() {
  return (
    <div className="container">
      <div className="text-center mt-4 mb-4">
        <h1>Manika Gupta</h1>
        <h3>Technology Consultant</h3>
        <p className="lead">
          I am a third-year Bachelor of Applied Computer Science student at Dalhousie University,
          with a keen interest in technology. I possess a strong proficiency in Python, Java,
          CSS, HTML, JavaScript, and database SQL.
        </p>
        <a href="https://www.linkedin.com/in/manika1b0a6a247/" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg mt-3">
          Visit My LinkedIn
        </a>
      </div>
      <div className="mt-5">
        <h4 className="text-center">Current Weather</h4>
      
      </div>
    </div>
  );
}