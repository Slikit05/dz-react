import "./App.css";
import Title from "./components/Title/Title";
import Paragraph from "./components/Paragraph/Paragraph";
import Button from "./components/Button/Button";
import SearchInput from "./components/SearchInput/SearchInput";
import Header from "./components/Header/Header";

function App() {
  const testFunction = () => {
    console.log("Найдено");
  };

  const iconSearch = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
        stroke="#475069"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M22 22L20 20"
        stroke="#475069"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );

  return (
    <>
      <Header />
      <section className="section-head">
        <div className="container">
          <div className="section-head__wrapper">
            <Title>Поиск</Title>
            <Paragraph size={18}>
              Введите название фильма, сериала или мультфильма для поиска и
              добавления в избранное.
            </Paragraph>
            <div className="flex-row">
              <SearchInput icon={iconSearch} placeholder="Введите название" />
              <Button click={testFunction}>Искать</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
