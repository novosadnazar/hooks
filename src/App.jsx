import { useState, useEffect } from "react";

export default function App() {
  const [emailValue, setEmailValue] = useState(() => localStorage.getItem("email") || "");
  const [passwordValue, setPasswordValue] = useState( () => localStorage.getItem("password") || "");//пароль не зберігається в localStorage тут це використано тільки для практики

  // const handleEmail = (evt) => {
  //   return setEmailValue(evt.target.value)
  // }

  // const hendlePassword = () => {
  //   return setPasswordValue(evt.target.value);
  // }
  useEffect(() => {
    console.log("працює коли вводиться еmail ");
    localStorage.setItem("email", JSON.stringify(emailValue));
  }, [emailValue]);

  useEffect(() => {
    localStorage.setItem("password", JSON.stringify(passwordValue));
    console.log("працює коли вводиться пароль");
  }, [passwordValue]); 

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    switch (name) {
      case "email":
        setEmailValue(value);
        break;
      case "password":
        setPasswordValue(value);
        break;
      default:
        break;
    }
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <label>
        Ввeдіть e-mail
        <input
          type="email"
          name="email"
          value={emailValue}
          onChange={handleChange}
        />
      </label>
      <label>
        {" "}
        Введіть пароль
        <input
          type="password"
          name="password"
          value={passwordValue}
          onChange={handleChange}
        />
      </label>
      <button type="submit">Надіслати</button>
    </form>
  );
}
