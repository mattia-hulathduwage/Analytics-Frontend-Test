import React from "react";
import { Box, Heading } from "@chakra-ui/react";

interface CardProps {
  title: string;
  bgColor?: string;
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({
  title,
  bgColor = "#21222D",
  children,
}) => {
  return (
    <Box
      bg={bgColor}
      borderRadius="md"
      p={4}
      h="100%"
      color="white"
    >
      <Heading size="sm" mb={4} color={'#FFFFFF'}>
        {title}
      </Heading>

      <Box h="calc(100% - 32px)">
        {children}
      </Box>
    </Box>
  );
};

export default Card;
