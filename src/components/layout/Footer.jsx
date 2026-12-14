const Footer = () => {
  return (
    <footer className="py-4 text-center text-sm min-h-[80px] mt-4">
      <div>
        Źródło danych:{" "}
        <a
          href="https://bdl.stat.gov.pl/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          Główny Urząd Statystyczny (Bank Danych Lokalnych)
        </a>
      </div>

      <p className="text-xs text-gray-500 mt-1">
        Dane przetworzone na podstawie licencji{" "}
        <a
          href="https://creativecommons.org/licenses/by/4.0/deed.pl"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          CC BY 4.0
        </a>
        . Opracowanie własne: Echo Liczb.
      </p>

      <p className="mt-1">Ostatnia aktualizacja danych: Kwiecień 2025</p>

      <p className="mt-2 font-medium">&copy; 2025 Echo Liczb</p>

      <p className="mt-2 text-xs text-gray-500 max-w-2xl mx-auto leading-relaxed">
        Przy publikacji wykresów prosimy o podanie źródła danych (GUS BDL) oraz źródła wizualizacji:{" "}
        <a
          href="https://www.echoliczb.pl"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          www.echoliczb.pl
        </a>.
      </p>

      <p className="mt-4 text-[10px] text-gray-400 max-w-lg mx-auto leading-relaxed">
        Ikony:{" "}
        <a href="https://lucide.dev/" target="_blank" rel="noopener noreferrer" className="hover:underline">Lucide</a> 
        {" "}(<a href="https://opensource.org/license/isc-license-txt" target="_blank" rel="noopener noreferrer" className="hover:underline">ISC</a>),{" "}
        <a href="http://google.github.io/material-design-icons/" target="_blank" rel="noopener noreferrer" className="hover:underline">Material Design</a> 
        {" "}(<a href="https://www.apache.org/licenses/LICENSE-2.0" target="_blank" rel="noopener noreferrer" className="hover:underline">Apache 2.0</a>),{" "}
        <a href="https://primer.style/octicons/" target="_blank" rel="noopener noreferrer" className="hover:underline">Octicons</a> 
        {" "}(<a href="https://opensource.org/license/mit" target="_blank" rel="noopener noreferrer" className="hover:underline">MIT</a>), oraz{" "}
        <a href="https://www.s-ings.com/typicons/" target="_blank" rel="noopener noreferrer" className="hover:underline">Typicons</a> 
        {" "}(<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer" className="hover:underline">CC BY-SA 3.0</a>).
      </p>

      <p className="mt-2 text-xs text-gray-500">
        Kontakt:{" "}
        <a href="mailto:echoliczb@gmail.com" className="hover:underline">
          echoliczb@gmail.com
        </a>
      </p>
    </footer>
  );
};

export default Footer;
