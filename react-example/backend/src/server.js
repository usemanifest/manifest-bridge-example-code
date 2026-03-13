require('dotenv').config(); // load .env variables
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

const baseUrl = process.env.BASE_URL;

const createTransferIntentId = async () => {
  accessToken = await authenticate();
  const sampleTransferIntent = {
    mode: 'TRANSFER_IN',
    sourceAccounts: [
      {
        accountType: '401k',
        planName: 'ABC Company 401k plan',
        planNumber: '001',
        hasRothFunds: 'YES',
        created: '2019-08-24T14:15:22Z',
        providerName: 'Fidelity',
        planSponsor: 'ABC Company',
      },
      {
        accountType: '403b',
        created: '2020-08-24T14:15:22Z',
        planSponsor: 'XYZ Company',
      },
    ],
    transferAccount: {
      accountType: 'IRA',
      created: '2025-08-24T14:15:22Z',
      acceptsRothFunds: 'NO',
      providerName: 'Fidelity',
    },
    accounts: [],
    user: {
      clientUserId: 'clientUserId',
      email: 'example@example.com',
      phoneNumber: '+12136132200',
      firstName: 'Test',
      lastName: 'User',
      suffix: 'Mr.',
      citizenship: 'US',
      dateOfBirth: '1990-08-24',
      married: 'YES',
      spouseEmail: 'test@test.com',
      spouseName: 'The Spouse',
      spousePhoneNumber: '+11234567890',
      spouseDateOfBirth: '1991-01-01',
      address: {
        addressLine1: '960 E 3rd St',
        addressLine2: null,
        city: 'Los Angeles',
        state: 'US-CA',
        zipCode: '90013',
        country: 'US',
      },
    },
  };
  try {
    const response = await fetch(`${baseUrl}/transferIntents`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(sampleTransferIntent),
    });
    const data = await response.json();
    console.log(
      'Successfully created transfer intent:',
      data.transferIntentResponse.transferIntentId,
    );
    return data.transferIntentResponse.transferIntentId;
  } catch (err) {
    console.error(err);
    return err;
  }
};

const authenticate = async () => {
  console.log('authenticating...');
  const { CLIENT_ID: clientId, CLIENT_SECRET: clientSecret } = process.env;
  try {
    const payload = {
      clientId,
      clientSecret,
    };

    const response = await fetch(`${baseUrl}/authentication`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    console.log('Successfully authenticated');
    return data.accessToken;
  } catch (err) {
    console.error(err);
    return err;
  }
};

// 2️⃣ Create transfer intent
app.post('/createTransferIntent', async (req, res) => {
  console.log('Creating transfer intent....');

  const transferIntentId = await createTransferIntentId();
  res.json({ transferIntentId });
});

// Create launch token
app.post('/createLaunchToken', async (req, res) => {
  const clientId = process.env.CLIENT_ID;
  const accessToken = await authenticate();
  console.log('Creating launch token....');
  let { transferIntentId } = req.body;
  if (!transferIntentId) {
    transferIntentId = await createTransferIntentId();
  }
  const response = await fetch(
    `${baseUrl}/transferIntent/${transferIntentId}/generateToken`,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
        'X-Auth-Dispatch': 'EXTERNAL',
        clientId,
      },
    },
  );
  const data = await response.json();
  const launchToken = data.data.token;
  console.log('Successfully get launch token, ', launchToken);
  res.json({ clientId, launchToken });
});

app.listen(port, () => {
  console.log(`Sample API running at http://localhost:${port}`);
});
