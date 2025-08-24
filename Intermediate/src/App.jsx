import React from "react";
import University from "./components/University";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import "./App.css";
import PageNotFount from "./components/PageNotFount";
import College from "./components/CollegeA";
import StudentA from "./components/StudentA";
import DepartementA from "./components/DepartementA";
import DetailsA from "./components/DetailsA";
import ApiComp from "./components/ApiComp";
import APIIntegrate from "./components/APIIntegrate";
import UserAdd from "./components/UserAdd";
import UserEdit from "./components/UserEdit";
import FormValid from "./components/FormValid";
import UseReducer from "./components/UseReducer";
import LazyLoading from "./components/LazyLoading";
import UseAPI from "./components/UseAPI";
import ColorMixture from "./components/ColorMixture";

const App = () => {
  return (
    <BrowserRouter>
      {/* <Navbar/> */}
      <Routes>
        <Route element={<Navbar />}>
          <Route path="/" element={<ColorMixture/>} />
          <Route path="/form" element={<FormValid/>} />
          <Route path="/usereducer" element={<UseReducer/>} />
          <Route path="/lazyloading" element={<LazyLoading/>} />
          <Route path="/contextapi" element={<University />} />
        </Route>
          <Route path="/api" element={<ApiComp />}>
            <Route path="" element={<APIIntegrate/>} />
            <Route path="add" element={<UserAdd/>} />
            <Route path="edit/:id" element={<UserEdit/>} />
            <Route path="use-api" element={<UseAPI/>} />
          </Route>

        <Route path="/college" element={<College />}>
          <Route index element={<StudentA />} />
          <Route path="departement" element={<DepartementA />} />
          <Route path="details" element={<DetailsA />} />
        </Route>

        {/* <Route path="/*" element={<PageNotFount />} /> */}
        <Route path="/*" element={<Navigate to='/' />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
