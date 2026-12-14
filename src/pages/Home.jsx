import Footer from "../components/layout/Footer";
import { useNavigate } from "react-router-dom";
import { homeStats } from "../constants/constantData";
import Header from "../components/layout/Header";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="h-full w-full pb-[5%]">
      <Header />
      <main className="w-full h-auto">
        <div className="flex flex-col items-center text-center w-full">
          {/* Opis strony */}
          <div className="mt-[5%] h-[10%] pr-[5%] pl-[5%] w-[90%] sm:w-[70%] lg:w-[50%]">
            <p className="font-bold pb-[5%] text-lg">Witam na Echo Liczb</p>
            <p>
              Źródle statystyk o Polsce! Na tej stronie znajdziesz aktualne i
              przejrzyste dane dotyczące różnych aspektów życia w Polsce.
              Odkrywaj statystyki regionalne i lokalne Dzięki tej stronie szybko
              znajdziesz potrzebne informacje w przystępnej formie. Zapraszam do
              eksplorowania!
            </p>
          </div>

          {/* Karty statystyk */}
          <div className="mt-[5%] w-full grid grid-cols-1 gap-2 h-[10%] pr-[5%] pl-[5%] w-[90%] sm:w-[70%] lg:w-[50%]">
            {homeStats.map((stat, index) => (
              <div
                key={index}
                className="p-4 rounded-2xl shadow-md flex justify-between"
              >
                <span className="font-medium">{stat.label}</span>
                <span className="font-semibold">{stat.value}</span>
              </div>
            ))}
          </div>

          {/* Przyciski wyboru jednostki terytorialnej */}
          <div className="mt-[5%] flex flex-col gap-3 w-full h-[10%] pr-[5%] pl-[5%] w-[90%] sm:w-[70%] lg:w-[50%]">
            <p className="text-lg pb-[3%]">
              Wybierz poziom jednostki terytorialnej:
            </p>
            <button
              className="bg-[#D32F2F] text-white py-2 rounded-xl shadow-md hover:cursor-pointer hover:bg-[#972f2f] transition-colors duration-300"
              onClick={() => navigate("/polska")}
            >
              Polska
            </button>
            <button
              className="bg-[#E53935] text-white py-2 rounded-xl shadow-md hover:cursor-pointer hover:bg-[#972f2f] transition-colors duration-300"
              onClick={() => navigate("/wojewodztwa")}
            >
              Województwa
            </button>
            <button
              className="bg-[#EF5350] text-white py-2 rounded-xl shadow-md hover:cursor-pointer hover:bg-[#972f2f] transition-colors duration-300"
              onClick={() => navigate("/powiaty")}
            >
              Powiaty
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default Home;
