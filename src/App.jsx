import styles from "./App.module.css";
import Title from "./components/Title/Title";
import Paragraph from "./components/Paragraph/Paragraph";
import Button from "./components/Button/Button";
import Input from "./components/Input/Input";
import Header from "./components/Header/Header";
import CatalogGrid from "./components/CatalogGrid/CatalogGrid";
import { useState } from "react";

function App() {
  const [valueName, setValueName] = useState("");
  const [userLogin, setUserLogin] = useState(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    return users.find((user) => user.isLogined)?.name || "";
  });

  const catalog = [
    {
      id: 1,
      img: "src/assets/img/movie-1.jpg",
      name: "Black Widow",
      rating: 423,
    },
    {
      id: 2,
      img: "src/assets/img/movie-2.jpg",
      name: "Shang Chi",
      rating: 246,
    },
    {
      id: 3,
      img: "src/assets/img/movie-3.jpg",
      name: "Loki",
      rating: 235,
    },
    {
      id: 4,
      img: "src/assets/img/movie-4.jpg",
      name: "How I Met Your Mother",
      rating: 657,
    },
    {
      id: 5,
      img: "src/assets/img/movie-5.jpg",
      name: "Money Heist",
      rating: 345,
    },
    {
      id: 6,
      img: "src/assets/img/movie-6.jpg",
      name: "Friends",
      rating: 123,
    },
    {
      id: 7,
      img: "src/assets/img/movie-7.jpg",
      name: "The Big Bang Theory",
      rating: 347,
    },
    {
      id: 8,
      img: "src/assets/img/movie-8.jpg",
      name: "Two And a Half Men",
      rating: 213,
    },
  ];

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

  const handleClick = () => {
    if (valueName) {
      const users = JSON.parse(localStorage.getItem("users")) || [];

      const existingUser = users.find(
        (user) => user.name.toLowerCase() === valueName.trim().toLowerCase(),
      );

      if (!existingUser) {
        const newUser = {
          name: valueName.trim(),
          isLogined: true,
        };

        users.push(newUser);

        setUserLogin(newUser.name);

        localStorage.setItem("users", JSON.stringify(users));
      } else {
        existingUser.isLogined = true;

        setUserLogin(existingUser.name);

        localStorage.setItem("users", JSON.stringify(users));
      }
    }
  };

  const exitUser = () => {
    const updatedUsers = JSON.parse(localStorage.getItem("users")).map(
      (user) =>
        user.name === userLogin ? { ...user, isLogined: false } : user,
    );

    setUserLogin("");

    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  return (
    <>
      <Header userLogin={userLogin} exitUser={exitUser} />
      <section className={styles["section-head"]}>
        <div className="container">
          <div className={styles["section-head__wrapper"]}>
            <div className={styles["grid-column"]}>
              <Title>Вход</Title>
              <Input
                placeholder="Ваше имя"
                value={valueName}
                onChange={(event) => setValueName(event.target.value)}
              />
              <Button onClick={handleClick}>Войти в профиль</Button>
            </div>
          </div>
        </div>
      </section>
      <section className={styles["section-head"]}>
        <div className="container">
          <div className={styles["section-head__wrapper"]}>
            <Title>Поиск</Title>
            <Paragraph size={18}>
              Введите название фильма, сериала или мультфильма для поиска и
              добавления в избранное.
            </Paragraph>
            <div className={styles["grid-row"]}>
              <Input icon={iconSearch} placeholder="Введите название" />
              <Button onClick={testFunction}>Искать</Button>
            </div>
          </div>
        </div>
      </section>
      <CatalogGrid catalog={catalog} />
    </>
  );
}

export default App;
