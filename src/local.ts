import { handler } from './handler';
import { APIGatewayProxyEvent } from 'aws-lambda';

const createMockEvent = (body: any): APIGatewayProxyEvent => ({
  body: JSON.stringify(body),
  headers: {},
  multiValueHeaders: {},
  httpMethod: 'POST',
  isBase64Encoded: false,
  path: '/process',
  pathParameters: null,
  queryStringParameters: null,
  multiValueQueryStringParameters: null,
  stageVariables: null,
  requestContext: {
    accountId: 'local',
    apiId: 'local',
    authorizer: {},
    httpMethod: 'POST',
    identity: {
      accessKey: null,
      accountId: null,
      apiKey: null,
      apiKeyId: null,
      caller: null,
      clientCert: null,
      cognitoAuthenticationProvider: null,
      cognitoAuthenticationType: null,
      cognitoIdentityId: null,
      cognitoIdentityPoolId: null,
      principalOrgId: null,
      sourceIp: '127.0.0.1',
      user: null,
      userAgent: 'local',
      userArn: null,
    },
    path: '/process',
    protocol: 'HTTP/1.1',
    requestId: 'local-request-id',
    requestTime: '01/Jan/2024:00:00:00 +0000',
    requestTimeEpoch: 1704067200,
    resourceId: 'local',
    resourcePath: '/process',
    stage: 'local',
  },
  resource: '/process',
});

async function runLocalTest() {
  console.log('🚀 Starting local lambda test...\n');

  try {
    // Test 1: Message with name
    console.log('📋 Test 1: Message with name');
    const namedMessageEvent = createMockEvent({
      message: 'Hello! I hope you are having a wonderful day.',
      name: 'Alice'
    });

    const result1 = await handler(namedMessageEvent);
    console.log('Response:', JSON.parse(result1.body));
    console.log('');

    // Test 2: Anonymous message
    console.log('📋 Test 2: Anonymous message');
    const anonymousEvent = createMockEvent({
      message: 'Good morning! Looking forward to a productive day ahead.'
    });

    const result2 = await handler(anonymousEvent);
    console.log('Response:', JSON.parse(result2.body));
    console.log('');

    // Test 3: Error handling - missing message
    console.log('📋 Test 3: Error handling - missing message');
    const errorEvent = createMockEvent({
      name: 'Bob'
    });

    const result3 = await handler(errorEvent);
    console.log('Response:', JSON.parse(result3.body));
    console.log('');

    console.log('✅ All tests completed successfully!');

  } catch (error) {
    console.error('❌ Error running local test:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  runLocalTest();
}