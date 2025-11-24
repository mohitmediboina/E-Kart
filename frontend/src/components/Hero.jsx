import header2 from "../../public/header2.png";
import header1 from "../../public/header1.png";

export default function Hero() {
  return (
    <div className="w-full h-[200px] sm:h-[340px] category pt-2  flex cursor-pointer hover:shadow-lg hover:shadow-sky-50">
      <div className="w-full m-2 sm:m-2 sm:mx-4 flex shadow-2xl rounded-xl overflow-hidden shadow-amber-100">
        <img className=" w-full sm:w-[50%]" src={header1} />
        <img className="hidden sm:block w-[50%]" src={header2} />
      </div>
    </div>
  );
}
