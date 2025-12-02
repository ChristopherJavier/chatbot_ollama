import { Box, Center, Container, VStack } from '@chakra-ui/react'
import MessageBox from './messageBox'
import ResponseBox from './responseBox'
import LoadingBox from './loadingBox'
import { useConversation } from '../../../context/conversationContext'
import { useLoading } from '../../../context/loadingContext'

export default function ConversationBox() {
  const { messages } = useConversation();
  const { isLoading } = useLoading();
  console.log(messages);

  return (
    <Center w='full'>
      <Box minH='100%' h='100%' w='100%' px='0.5em'>
          <VStack align='stretch' w='100%'>
            {messages.map((i) => {
              return i.role === 'user'
                ? <MessageBox content={i.content}/>
                : <ResponseBox content={i.content}/>
            })}
            {isLoading ? <LoadingBox /> : <></>}
          </VStack>
      </Box>
    </Center>
  )
}
