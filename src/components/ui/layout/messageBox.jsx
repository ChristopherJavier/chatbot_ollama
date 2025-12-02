import { Box, Text } from '@chakra-ui/react'
import React from 'react'

export default function MessageBox({ content }) {
  return (
    <Box 
      w='50%'
      bg='rgb(30 30 35)'
      minH='fit-content'
      alignSelf='flex-end'
      p='0.5em'
      my='5pt'
      rounded='xl'>
      <Text m='0.5em'>
        {content}
      </Text>
    </Box>
  )
}
