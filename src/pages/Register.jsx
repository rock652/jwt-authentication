import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Select,
  VStack,
  Text,
  FormErrorMessage,
} from "@chakra-ui/react";
import React from "react";
import { Link as ChakraLink } from "@chakra-ui/react";

import { useForm } from "react-hook-form";

import { Link as RouterLink } from "react-router";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      username: "",
      role: "USER",
    },
  });

  const onSubmit = (formData) => {
    console.log("formData:", formData);
  };

  return (
    <Box
      w={{ base: "90%", md: "400px" }}
      mt={10}
      p={8}
      borderRadius="lg"
      boxShadow="5px 10px 50px 2px #0003"
      color="white"
      border={"1px"}
      borderColor={"gray.800"}
    >
      <Heading mb={6} size={"lg"} textAlign={"center"}>
        Register
      </Heading>

      <form onSubmit={handleSubmit(onSubmit)}>
        <VStack spacing={4}>
          <FormControl isInvalid={errors.username}>
            <FormLabel>Username</FormLabel>
            <Input
              borderColor={"gray.300"}
              type="text"
              placeholder="Enter user name"
              {...register("username", { required: "User is required" })}
            />
            <FormErrorMessage>{errors?.username?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors.email}>
            <FormLabel>Email</FormLabel>
            <Input
              borderColor={"gray.300"}
              type="email"
              placeholder="Enter Email"
              {...register("email", { required: "Email is required" })}
            />
            <FormErrorMessage>{errors?.email?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors.password}>
            <FormLabel>Password</FormLabel>
            <Input
              borderColor={"gray.300"}
              type="password"
              placeholder="Enter Password"
              {...register("password", { required: "password is required" })}
            />
            <FormErrorMessage>{errors?.password?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={errors.role}>
            <FormLabel>Role</FormLabel>
            <Select
              color={"gray.400"}
              {...register("role", { required: "Role is required" })}
            >
              <option value={"user"}>User</option>
              <option value={"admin"}>Admin</option>
            </Select>
            <FormErrorMessage>{errors?.role?.message}</FormErrorMessage>
          </FormControl>

          <Button
            colorScheme="cyan"
            color={"black"}
            type="submit"
            width={"full"}
          >
            Register
          </Button>

          <Text fontSize={"sm"} color={"gray.600"}>
            Already have an Account?
            <ChakraLink
              as={RouterLink}
              to={"/login"}
              color={"cyan.400"}
              fontWeight={"bold"}
              ml={2}
            >
              Login
            </ChakraLink>
          </Text>
        </VStack>
      </form>
    </Box>
  );
};

export default Register;
