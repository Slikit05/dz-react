import "./App.css";
import Title from "./components/Title/Title";
import Paragraph from "./components/Paragraph/Paragraph";
import Button from "./components/Button/Button";

function App() {
  return (
    <>
      <section className="section-head">
        <div className="container">
          <Title>
            Поиск
          </Title>
          <Paragraph size={18}>
            Введите название фильма, сериала или мультфильма для поиска и
            добавления в избранное.
          </Paragraph>
          <Button>
            Искать
          </Button>
        </div>
      </section>
    </>
  );
}

export default App;
