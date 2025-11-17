import { Button, Flex, Heading, Text } from '@chakra-ui/react';
import { isRouteErrorResponse, useNavigate, useRouteError } from 'react-router';

export default function ErrorPage() {
  const navigate = useNavigate();
  const error = useRouteError();
  return (
    <Flex
      flexDirection={'column'}
      gap={4}
      alignItems={'center'}
      justifyContent={'center'}
      height={'100vh'}
    >
      <Heading as='h1'>404</Heading>
      <Text fontSize='xl' fontWeight={'semibold'}>
        {isRouteErrorResponse(error)
          ? 'This page does not exist'
          : 'Something went wrong: ' + error}
      </Text>
      <Button onClick={() => navigate('/', { replace: true })}>Go Home</Button>
    </Flex>
  );
}
