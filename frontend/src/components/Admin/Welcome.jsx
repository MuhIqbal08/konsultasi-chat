import {
  faStethoscope,
  faUserMd,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Welcome = () => {
  const [totalUsers, setTotalPasien] = useState(0);
  const [totalDoctors, setTotalDoctors] = useState(0);
  const [totalSpecialists, setTotalSpecialists] = useState(0);
  const { user } = useSelector((state) => state.auth);
  console.log("user: ", user);


  useEffect(() => {
    const fetchData = async () => {
      try {
        const pasienResponse = await axios.get('http://localhost:3500/users'); 
        const doctorsResponse = await axios.get('http://localhost:3500/dokter'); 
        const specialistsResponse = await axios.get('http://localhost:3500/spesialist'); 

        setTotalPasien(pasienResponse.data.length);
        setTotalDoctors(doctorsResponse.data.length);
        setTotalSpecialists(specialistsResponse.data.length);
      } catch (error) {
        console.error('Error fetching data', error);
      }
    };

    fetchData();
  }, []);


  return (
    <>
      <div className="min-h-screen bg-green-50 m:ml-64 font-sans text-dark">
        <div className="p-4 border border-gray-200 border-dashed rounded-lg dark:border-gray-700 pt-16 min-h-screen">
          <h1 className="text-3xl font-bold ml-64 mb-4">
            Dashboard
          </h1>
          <div className="grid grid-cols-4 sm:grid-cols-3 w-fit ml-64 gap-4">
              <Link to={'/pasien'} className="bg-white hover:bg-green-100 p-6 hover:rounded-3xl transition-all shadow-md flex items-center justify-center">
              <div className="text-center">
                <FontAwesomeIcon
                  icon={faUsers}
                  className="text-4xl text-primary mb-2"
                />
                <h2 className="text-xl font-semibold">
                  Total Pasien
                </h2>
                <p className="mt-2 text-3xl font-bold">{totalUsers}</p>
              </div>
            </Link>
            <Link to={'/dokter'} className="bg-white hover:bg-green-100 transition-all p-6 hover:rounded-3xl shadow-md flex items-center justify-center">
              <div className="text-center">
                <FontAwesomeIcon
                  icon={faUserMd}
                  className="text-4xl text-primary mb-2"
                />
                <h2 className="text-xl font-semibold">
                  Total Doctors
                </h2>
                <p className="mt-2 text-3xl font-bold">{totalDoctors}</p>
              </div>
            </Link>
            <Link to={'/spesialist'} className="bg-white hover:bg-green-100 transition-all p-6 hover:rounded-3xl shadow-md flex items-center justify-center">
              <div className="text-center">
                <FontAwesomeIcon
                  icon={faStethoscope}
                  className="text-4xl text-primary mb-2"
                />
                <h2 className="text-xl font-semibold">
                  Total Specialists
                </h2>
                <p className="mt-2 text-3xl font-bold">{totalSpecialists}</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Welcome;
