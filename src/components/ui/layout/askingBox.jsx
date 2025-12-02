import { Box, Center, Flex, IconButton, Textarea } from '@chakra-ui/react'
import { useState } from 'react';
import { LuSend } from 'react-icons/lu'
import { useLoading } from '../../../context/loadingContext';
import chatService from '../../../api/chatService';
import { useConversation } from '../../../context/conversationContext';

export default function AskingBox() {
  const [message, setMessage] = useState('');
  const { isLoading, withLoading } = useLoading();
  const { addMessage } = useConversation();

  const handleSendAsking = async () => {
    if (!message.trim()) return;

    const currentMessage = message;
    addMessage('user', currentMessage);
    setMessage('');
    console.log("A")
    const response = await withLoading(chatService.generate(currentMessage));
    addMessage('agent', response.response);
  }

  return (
    <Center w='100%' h='10%'>
      <Box w='100%' minW='100%' maxW='100%' rounded='xl'>
        <Flex bg='rgb(30 30 30)' padding='2pt' gap='1' rounded='xl'>
          <Textarea variant='subtle' bg='rgb(30 30 30)' rounded='xl' placeholder='Pregunta cualquier cosa' autoresize
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <IconButton variant='solid' spinner colorPalette='white' h='40pt' width='40pt' rounded='full'
            isDisabled={!message.trim()}
            isLoading={isLoading}
            onClick={handleSendAsking}>
            <LuSend />
          </IconButton>
        </Flex>
      </Box>
    </Center>
  )
}
