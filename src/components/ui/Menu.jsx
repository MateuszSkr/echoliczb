import { useEffect, useState, memo } from "react";
import { inflate } from "pako";
import {
  RegionCategories,
  RegionSet,
  getCategoriesURL,
} from "../../constants/constantData";
import {
  MdKeyboardArrowRight,
  MdOutlineKeyboardArrowDown,
} from "react-icons/md";

const DropdownMenu = ({
  handleSetPath,
  regionType,
  regionLevel,
  description,
  errorMessage,
  topicID,
  callError,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [openCategories, setOpenCategories] = useState({});
  const [categories, setCategories] = useState(RegionCategories[regionType]);

  const topCategory = RegionCategories[regionType]?.find(
    (cat) => cat.categoryType === topicID
  )?.name;

  const toggleCategory = async (category) => {
    if (openCategories[category.name]) {
      setOpenCategories((prev) => ({ ...prev, [category.name]: false }));
      return;
    }

    if (category.subcategories.length === 0) {
      try {
        const response = await fetch(
          getCategoriesURL({
            regionLevel: regionLevel,
            regionType: regionType,
            categoryType: category.categoryType,
            topicId: category.name.toLowerCase(),
          })
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const compressedData = await response.arrayBuffer();
        const decompressedData = inflate(new Uint8Array(compressedData), {
          to: "string",
        });
        const jsonData = JSON.parse(decompressedData);

        setCategories((prev) =>
          prev.map((cat) =>
            cat.name === category.name
              ? { ...cat, subcategories: jsonData[0].subcategories }
              : cat
          )
        );

        setOpenCategories((prev) => ({ ...prev, [category.name]: true }));
      } catch {
        callError();
      }
    } else {
      setOpenCategories((prev) => ({ ...prev, [category.name]: true }));
    }
  };

  const handleNavigation = (category) => {
    if (category.url) {
      handleSetPath(category.url);
      setIsDropdownOpen(false);
    } else {
      toggleCategory(category);
    }
  };

  const getFirstCategory = () => {
    return RegionCategories[regionType][0].name;
  };

  //renderuje menu na wszystkich poziomach
  const renderCategory = (category) => {
    const isOpen = openCategories[category.name];

    return (
      <div key={category.name}>
        <button
          onClick={() => handleNavigation(category)}
          className={`border-t-[#D32F2F] block w-full text-left py-2 px-4
            flex justify-between hover:bg-gray-400 hover:cursor-pointer transition-colors duration-300
              ${category.name === getFirstCategory() ? "" : "border-t-2"}`}
        >
          <span>{category.name}</span>
          {category.subcategories?.length > 0 ||
          RegionSet.has(category.name) ? (
            <span>
              {isOpen ? (
                <MdOutlineKeyboardArrowDown size={30} />
              ) : (
                <MdKeyboardArrowRight size={30} />
              )}
            </span>
          ) : null}
        </button>

        {isOpen && category.subcategories?.length > 0 && (
          <div className="flex">
            <div
              id="menu_bg_margin"
              className={`w-[15px] border-t-[#d32f2f] border-t-2`}
            ></div>
            <div className="border-l border-l-[#D32F2F] flex-1">
              {category.subcategories.map((sub) => renderCategory(sub))}
            </div>
          </div>
        )}
      </div>
    );
  };

  useEffect(() => {
    setCategories(RegionCategories[regionType]);
    setOpenCategories({});
  }, [regionType]);

  return (
    <div className="flex items-center justify-center">
      <div
        className={`inline-block h-auto w-[90%] border-2 rounded-xl sticky z-10 sm:w-[70%] lg:w-[60%] transform-colors duration-500 ${
          errorMessage ? "border-[#d32f2f]" : ""
        }`}
      >
        <div
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="w-[95%] mt-[2.5%] ml-[2.5%] bg-gray-400 hover:bg-gray-500 hover:cursor-pointer transition-colors duration-300 text-[#121826] font-bold py-2 px-4 rounded-xl flex justify-between items-center"
        >
          <span>Wybierz kategorię</span>
          <span>
            {isDropdownOpen ? (
              <MdOutlineKeyboardArrowDown size={30} />
            ) : (
              <MdKeyboardArrowRight size={30} />
            )}
          </span>
        </div>

        {isDropdownOpen && (
          <div
            id="menu_bg"
            className="scrollable h-[50vh] overflow-y-auto absolute w-[95%] outline-2 outline-[#D32F2F] rounded-xl shadow-lg ml-[2.5%] mt-[2px]"
          >
            {categories.map((category) => renderCategory(category))}
          </div>
        )}

        {description.length > 0 && (
          <div className="mb-[2.5%] mt-[2.5%] ml-[2.5%] w-[95%] h-auto p-2 bg-gray-400 text-[#121826] rounded-xl">
            <strong>Wybrany temat: </strong>
            {`${topCategory} > ${description.join(" > ")}`}
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(DropdownMenu);
