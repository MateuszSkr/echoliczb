const Switch = ({ isOn, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className={`w-14 h-8 hover:cursor-pointer flex items-center bg-gray-300 rounded-full p-1 transition-colors ${
        isOn ? "bg-green-500" : "bg-gray-400"
      }`}
    >
      <div
        className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${
          isOn ? "translate-x-6" : "translate-x-0"
        }`}
      />
    </button>
  );
};

export default Switch;
