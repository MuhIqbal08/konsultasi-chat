import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux'
import { LoginDokter, LoginUser, reset } from '../../features/authSlice';
import { FaEye, FaEyeSlash } from 'react-icons/fa6';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye } from '@fortawesome/free-solid-svg-icons';

const logo = require('../../assets/MiLogo.png');

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const {user, isLoading, isSuccess, isError, message } = useSelector(
    (state) => state.auth
  )

  useEffect(() => {
    if(user || isSuccess ){
      if (user.role === 'admin' || user.role === 'Admin') {
        navigate('/dashboard')
      }
      else if (user.role === 'user' || user.role === 'User') {
        navigate('/menu-utama')
      }
      else if (user.role === 'dokter' || user.role === 'Dokter') {
        navigate('/dokter/chat')
      }
    }
    // dispatch(reset())
  }, [user, isSuccess, dispatch, navigate])
  
  const toggleEyePassword = () => {
    setIsVisible((prevState) => !prevState);
  }


  const handleUsername = (e) => {
    setUsername(e.target.value)
  }

  const handlePassword = (e) => {
    setPassword(e.target.value)
  }

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(LoginUser({ username, password }));
  };
  return (
    <div className="min-h-screen bg-primary flex content-center items-center justify-center">
      <div className="flex flex-col bg-white md:w-1/4 w-fit h-auto p-6 border-b rounded-xl text-center shadow-md md:mx-auto mx-4">
        {isError && <p className="bg-red-300 w-full mb-6 rounded has-text-centered">{message}</p>}
        <span className="font-bold text-2xl mb-4 pt-3 text-primary">Login</span>
        <form action="#" onSubmit={handleLogin} className="mb-4">
          <input type="text" placeholder="username" className="mb-4 border-0 border-b-2 p-3 w-full" value={username} onChange={handleUsername} />
          <input type={isVisible ? 'text' : 'password'} placeholder="password" className="mb-4 border-0 border-b-2 p-3 w-full" value={password} onChange={handlePassword} />
          {isVisible ? <FaEyeSlash onClick={toggleEyePassword} className='relative left-64 bottom-12'/> : <FaEye onClick={toggleEyePassword} className='relative left-64 bottom-12'/>}
          {/* {isVisible ? <FaEyeSlash onClick={toggleEyePassword} className='relative left-64 bottom-12'/> : <FaEye onClick={toggleEyePassword} className='relative left-64 bottom-12'/>} */}
          {/* <FontAwesomeIcon  */}
          {/* <FontAwesomeIcon icon={faEye} className='relative left-64 bottom-12'/> */}
        </form>
        <button type="submit" className="bg-primary hover:bg-green-800 p-3 rounded-md text-white font-bold mb-4 transition-all" onClick={handleLogin}>
          {isLoading ? 'Loading...' : 'Login'}
        </button>
        <h5 className="font-semibold">
          Dont have account?
          <Link className="text-primary font-bold pl-2 hover:text-green-800 transition-all" to={'/register'}>Register</Link>
        </h5>
      </div>
    </div>
  );
};

export default Login;