//item box will hold single items
import React from "react";
import {
  Box,
  Heading,
  Link,
  Image,
} from "@chakra-ui/react";
export const ItemBox = ({content}) => {
    const image = (
      <Image
        borderRadius="lg"
        src={content.imgUrl}
        alt={content.header}
        objectFit="contain"
      />
    );
    return (
        <Box
        marginTop={{ base: "1", sm: "5" }}
        display="flex"
        flexDirection={{ base: "column", sm: "row-reverse" }}
        justifyContent="space-between"
        className="word-break-normal"
      >
        <Box
          display="flex"
          flex="1"
          marginEnd="3"
          position="relative"
          alignItems="center"
        >
          <Box
            width={{ base: "100%", sm: "85%" }}
            zIndex="2"
            marginStart={{ base: "0", sm: "5%" }}
            marginTop="5%"
          >
            {content.linkUrl ? (
              <Link href={content.linkUrl} target="_blank" rel="noreferrer">
                {image}
              </Link>
            ) : (
              image
            )}
          </Box>
          <Box
            zIndex="1"
            width="100%"
            position="absolute"
            height="100%"
          >
            <Box
              backgroundSize="20px 20px"
              opacity="0.4"
              height="100%"
            />
          </Box>
        </Box>
        <Box
          display="flex"
          flex="1"
          flexDirection="column"
          justifyContent="center"
          marginTop={{ base: "3", sm: "0" }}
        >
          <Heading as="h2" size="md" m={0} fontFamily={'Helvetica'}>
            {(!content.linkUrl) ? (content.header) : (
            <Link
              textDecoration="none"
              _hover={{ textDecoration: "none" }}
              href={content.linkUrl}
              target="_blank"
              rel="noreferrer"
            >
              {content.header}
            </Link>
            )}
          </Heading>
        </Box>
      </Box>
    )
}