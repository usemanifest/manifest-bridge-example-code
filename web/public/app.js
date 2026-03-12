let userTransferIntentId = '';
document.getElementById('launch-btn').addEventListener('click', async () => {
  if (!userTransferIntentId) {
    // get new transfer id
    const transferIntentRes = await fetch(
      'http://localhost:3000/createTransferIntent',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
    );
    const transferIntentData = await transferIntentRes.json();
    userTransferIntentId = transferIntentData.transferIntentId;
  }
  // create launch token
  const launchTokenRes = await fetch(
    'http://localhost:3000/createLaunchToken',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ transferIntentId: userTransferIntentId }),
    },
  );

  const launchTokenData = await launchTokenRes.json();
  const { clientId, launchToken } = launchTokenData;

  // Launch Bridge
  const manifest = window.Manifest.create({
    clientId,
    launchToken,
    environment: 'production', // development
    onSuccess: (e) => console.log('on success callback, ', e),
    onClose: (e) => console.log('on close callback, ', e),
    onError: (e) => console.log('on error callback, ', e),
  });
  manifest.open();
});
