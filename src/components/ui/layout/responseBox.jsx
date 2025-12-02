import { Box, Text } from '@chakra-ui/react'
import React from 'react'

export default function ResponseBox({ content }) {
  return (
    <Box 
      w='full'
      minH='fit-content'
      alignSelf='flex-start'
      p='0.5em'
      my='5pt'>
      <Text m='0.5em'>
        {content}
      </Text>
    </Box>
  )
}
