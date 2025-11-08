import { Box } from "@chakra-ui/react";
import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <Box
      w={"100vw"}
      h="100vh"
      bgGradient={"linear(to-r, #10263b, #0a111b)"}
      p={4}
      display={"flex"}
      flexDirection={"column"}
      justifyContent={"center"}
      alignItems={"center"}
    >
      {/* navabar */}
      <Box pos={"fixed"} top={0} left={0} w={"100vw"}>
        <Navbar />
      </Box>
      <Outlet />
    </Box>
  );
};

export default MainLayout;
