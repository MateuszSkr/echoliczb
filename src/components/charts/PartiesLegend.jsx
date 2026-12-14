import { partiesLegend } from "../../constants/constantData";

const PartiesLegend = ({ minYear, maxYear }) => {
  const filteredParties = partiesLegend.filter(({ years }) => {
    const [start, end] = years;
    if (maxYear == start || minYear == end) {
      return false;
    }
    // Sprawdzamy, czy istnieje jakiekolwiek nakładanie się przedziałów
    if (end === undefined) {
      return start <= maxYear;
    }
    return start <= maxYear && minYear <= end;
  });

  return (
    <div className="mt-4 border-2 border-[#D32F2F] rounded-xl p-2 w-[90%] sm:w-[70%] lg:w-[60%] ml-[5%] sm:ml-[15%] lg:ml-[20%]">
      <ul className="space-y-2">
        {filteredParties.map(({ color, description }, index) => (
          <li key={index} className="flex items-center space-x-2">
            <span
              className="w-4 h-4 rounded-full inline-block"
              style={{ backgroundColor: color }}
            ></span>
            <span className="text-sm">{description}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PartiesLegend;
