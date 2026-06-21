import Header from "./Compnents/Header/Header";
import Footer from "./Compnents/Footer/Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
   <Header/>
   <Outlet/>
   <Footer/>
    </>
  )
} 