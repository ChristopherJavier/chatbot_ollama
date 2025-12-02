import { Box, Center, Text } from "@chakra-ui/react";

export default function LoadingBox() {
  return (
    <Box
      w='30%'
      bg='rgb(30 30 35)'
      minH='fit-content'
      alignSelf='flex-start'
      p='0.5em'
      my='5pt'
      rounded='xl'>
      <Center>
        <div className="loader">
        </div>
      </Center>
    </Box>
  )
}