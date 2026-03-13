import {
  ManifestBridgeOnCloseData,
  useManifestBridge,
} from 'react-manifest-bridge';
import './App.css';
import { useState } from 'react';
import axios from 'axios'

const StartTransfer = ({
  launchToken,
  onClose,
}: {
  launchToken: string;
  onClose: (e: ManifestBridgeOnCloseData) => void;
}) => {
  const { open } = useManifestBridge({
    clientId: import.meta.env.VITE_CLIENT_ID || '',
    launchToken,
    environment: 'development',
    onClose,
    onSuccess: (e)=> console.log('On success, ', e),
    onError: (e)=> console.log('On error, ', e)
  });
  return <>{open()}</>;
};

function App() {
  const [launchToken, setLaunchToken] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const onExitApp = (e: ManifestBridgeOnCloseData) => {
    setIsLoading(false);
    setLaunchToken('');
    console.log({ e });
    // do something
  };

  const onClickTransferButton = async () => {
    setIsLoading(true);
    const transferIntendIdRes = await axios.post(`http://localhost:3000/createTransferIntent`)
    const {transferIntentId} = transferIntendIdRes.data
    const tokenRes = await axios.post(`http://localhost:3000/createLaunchToken`,{
      data:{
        transferIntentId
      }
    })
    setLaunchToken(tokenRes.data.launchToken)
  };

  return (
    <>
      <h1>InvestCo</h1>
      {!launchToken ? (
        <button onClick={onClickTransferButton} disabled={isLoading}>
          Start transfer with Manifest
        </button>
      ) : (
        <StartTransfer launchToken={launchToken} onClose={onExitApp} />
      )}
    </>
  );
}

export default App;
