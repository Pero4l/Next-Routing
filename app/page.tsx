import Image from "next/image";
import MockPage from "./mock-data/mockPage";
import GetAllPostPage from "./get-all-post/page";

export default function Home() {
  return (
   <>
   <div className="">
    <MockPage/>
    <GetAllPostPage/>
   </div>
   </>
  );
}
