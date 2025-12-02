import React from 'react'
import { AbsoluteCenter, Box, Center, Container, VStack } from '@chakra-ui/react'
import AskingBox from './layout/askingBox'
import ChatBox from './layout/chatBox'

export default function Layout() {
  return (
    <Center height='100vh'>
      <Container
        display='flex'
        flexDirection='column'
        alignItems='center'
        justifyContent='center'
        w='90vw'
        h='90vh'>
        <ChatBox />
        <AskingBox />
      </Container>
    </Center>
  )
}
