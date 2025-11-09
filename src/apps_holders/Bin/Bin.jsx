import { useState } from 'react';
import './Bin.css'
import Register from '../Register/Register';

function Bin({ onClose, baseDIR }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [register, setRegister] = useState(false);

  const handleSubmit = async () => {
    try {
      const response = await fetch(`${baseDIR}api/token/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Ошибка при авторизации");
      }

      const data = await response.json();
      console.log("Токены:", data);

      localStorage.setItem('access', data.access);
      localStorage.setItem('refresh', data.refresh);

      alert("Вы успешно вошли!");
      onClose();
    } catch (error) {
      console.error("Ошибка:", error);
      alert("Не удалось войти. Проверьте email или пароль");
    }
  };

  const handleRegisterClick = () => setRegister(true);

  return (
    <>
      <div className='bin'>
        <h1 className='basket'>Sign In</h1>
        <button onClick={onClose} className='close'>
          <i className="fa-solid fa-xmark"></i>
        </button>            

        <div className="order_bin1">
          <p className="order_text">
            Email<span className="required">*</span>
          </p>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <p className="order_text">
            Password<span className="required">*</span>
          </p>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button id='order-ordernow' className="btn2" onClick={handleSubmit}>
          Sign In
        </button>

        <p className='no'>
          Нет аккаунта? <span className="register-link" onClick={handleRegisterClick}>Зарегистрироваться</span>
        </p>
      </div>

      {register && <Register 
      onClose = {onClose}
      baseDIR={baseDIR} />}
    </>
  )
}

export default Bin;
