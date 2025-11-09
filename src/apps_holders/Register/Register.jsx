import { useState } from 'react';
import '../Bin/Bin.css';
function Register({ baseDIR, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullname, setFullName] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${baseDIR}users/register/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            email, 
            password,
            full_name: fullname,
        })
      });

      if (!response.ok) throw new Error('Ошибка при регистрации');

      alert('Регистрация успешна!');
    } catch (err) {
      console.error(err);
      alert('Не удалось зарегистрироваться');
    }
  };

  return (
    <div className='bin'>
        
        <h1 className='basket'>Sign Up</h1>
        <button onClick={onClose} className='close'>
          <i className="fa-solid fa-xmark"></i>
        </button>            

        <div className="order_bin1">

            <p className="order_text">
                Full Name<span className="required">*</span>
            </p>
            <input
            type="text"
            required value={fullname}
            onChange={(e) => setFullName(e.target.value)}
            />

            <p className="order_text">
                Email<span className="required">*</span>
            </p>
            <input
            type="email"
            required value={email}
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

        <button id='order-ordernow' className="btn2" onClick={handleRegister}>
          Register
        </button>
      </div>
  );
}

export default Register;
