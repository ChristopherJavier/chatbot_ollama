import { Box, Center } from '@chakra-ui/react';
import ConversationBox from './conversationBox';
import { useConversation } from '../../../context/conversationContext';


export default function ChatBox() {
  const { isStarted } = useConversation();

  return (
    <>
      {isStarted
        ? (
          <Center
            minH='80%'
            h='90%'
            w='100%'>
            <Box
              w='full'
              minW='full'
              h='100%'
              overflowY='auto'>
              <ConversationBox />
            </Box>
          </Center>
        )
        : (
          <Center h="300pt">
            ¿En que puedo ayudarte?
          </Center>
        )}
    </>
  )
}
