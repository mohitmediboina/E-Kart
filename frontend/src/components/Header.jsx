import SearchBar from "./SearchBar";
import ekart from "../../public/image.png";
import { CiShoppingCart } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";
import { VscThreeBars } from "react-icons/vsc";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="flex w-full  flex-col sticky top-0 left-0 z-100 inset-shadow-stone-300 inset-0.5 bg-white w-100px shadow-lg sm:shadow-none  ">
      <div className="flex justify-between border-b-[1px] sm:border-0  border-stone-300 sm:shadow-md shadow-xs">
        <div className="ml-4 flex items-center justify-center gap-1">
          <VscThreeBars className="size-6 w-6 cursor-pointer " />
          <img
            onClick={() => {
              navigate(`/`);
            }}
            className="w-[60px] cursor-pointer"
            src={ekart}
          />
        </div>
        <div className="hidden sm:block sm:flex sm:items-center sm:justify-center">
          <SearchBar />
        </div>
        <div className="flex gap-2 items-center justify-center mr-6">
          <CiShoppingCart className="size-8 cursor-pointer" />
          <CgProfile className="size-7 cursor-pointer" />
        </div>
      </div>
      <div className="sm:hidden flex items-center h-[50px]   p-2 mx-3 my-3 justify-center">
        <SearchBar />
      </div>
    </header>
  );
}
