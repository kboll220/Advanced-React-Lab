import { Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  // Implement the UI for the Card component according to the instructions.
  // You should be able to implement the component with the elements imported above.
  // Feel free to import other UI components from Chakra UI if you wish to.

  return (
      <VStack
        alignItems="flex-start"
        color="black"
        backgroundColor="white"
        borderRadius="20px"
      >
        <Image borderRadius="20px" objectFit="cover" src={imageSrc} alt="title"/>
        <Heading as="h1" paddingX="10px" paddingY="10px">
        {title}
        </Heading>
        <Text padding="10px">
        {description}
        </Text>
        <HStack paddingX="10px" paddingY="10px">
          <Text>See More</Text>
          <FontAwesomeIcon icon={faArrowRight} size="1x"/>
        </HStack>
      </VStack>
  );
};

export default Card;
