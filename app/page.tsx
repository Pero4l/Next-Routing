import Image from "next/image";
import MockPage from "./mock-data/mockPage";
import GetAllPostPage from "./posts/page";
import dynamic from "next/dynamic";

// const MockPage = dynamic(()=> import('./mock-data/mockPage'), {
//   loading: () => <div>Loading.....</div>,
//   ssr: false
// })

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
